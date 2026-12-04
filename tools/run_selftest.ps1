<#
  tools/run_selftest.ps1 —— 一键跑完《灰与旗》的自动化验收

  做了什么：
    1) 用 python -m http.server 在本机起一个静态服务器（每次新起，绝不复用旧的）
    2) 用 Edge 的无头模式打开 tools/selftest.html，把整局游戏自动点完
    3) 从导出的 DOM 里抓取 RESULT {json}，逐条比对期望结局 / 报错

  用法：
    powershell -ExecutionPolicy Bypass -File tools\run_selftest.ps1

  退出码：0 = 全部通过，1 = 有失败项
#>

$ErrorActionPreference = 'Stop'
$root = Split-Path -Parent $PSScriptRoot
Push-Location $root

$port = 8137
$edge = @(
  'C:\Program Files (x86)\Microsoft\Edge\Application\msedge.exe',
  'C:\Program Files\Microsoft\Edge\Application\msedge.exe',
  'C:\Program Files\Google\Chrome\Application\chrome.exe',
  'C:\Program Files (x86)\Google\Chrome\Application\chrome.exe'
) | Where-Object { Test-Path $_ } | Select-Object -First 1

if (-not $edge) { Write-Host '找不到 Edge / Chrome，无法运行无头验收。' -ForegroundColor Red; Pop-Location; exit 1 }

# ---- 1) 静态服务器 ----
# 上一次残留的静态服务器会让浏览器的请求悬停（它的 stdout 管道早已断开），
# 上一次残留的无头浏览器也会占住配置目录；先清掉自己留下的东西，再起一个干净的。
$srvOut = Join-Path $root 'selftest_server.log'
$srvErr = Join-Path $root 'selftest_server.err.txt'
# 同时跑两份会互相抢 8137 端口和 tmp_selftest_* 配置目录，先清掉上一次没退干净的自己
Get-CimInstance Win32_Process -Filter "Name='powershell.exe'" -ErrorAction SilentlyContinue |
  Where-Object { $_.CommandLine -like '*run_selftest.ps1*' -and $_.ProcessId -ne $PID } |
  ForEach-Object { Stop-Process -Id $_.ProcessId -Force -ErrorAction SilentlyContinue }
Get-CimInstance Win32_Process -Filter "Name='python.exe'" -ErrorAction SilentlyContinue |
  Where-Object { $_.CommandLine -like '*http.server*' } |
  ForEach-Object { Stop-Process -Id $_.ProcessId -Force -ErrorAction SilentlyContinue }
Get-CimInstance Win32_Process -Filter "Name='msedge.exe'" -ErrorAction SilentlyContinue |
  Where-Object { $_.CommandLine -like '*tmp_selftest_*' } |
  ForEach-Object { Stop-Process -Id $_.ProcessId -Force -ErrorAction SilentlyContinue }
Start-Sleep -Milliseconds 300
$server = Start-Process -FilePath 'python' -ArgumentList '-m', 'http.server', "$port" -PassThru `
  -WindowStyle Hidden -RedirectStandardOutput $srvOut -RedirectStandardError $srvErr
Start-Sleep -Milliseconds 1200
Write-Host "已启动静态服务器 http://127.0.0.1:$port/（pid $($server.Id)）"

# ---- 2) 逐条跑 ----
# 策略 => 期望结局；ui 策略只做界面/存档检查
$cases = [ordered]@{
  'first'      = 'end_vindicated'
  'last'       = 'end_bluebeard'
  'confession' = 'end_confession'
  'ash'        = 'end_ash'
  'battle'     = 'BATTLE_UI_OK'
  'ui'         = 'UI_OK'
}

$fail = 0
$rows = @()
$log = Join-Path $root 'selftest_report.txt'
(Get-Date -Format 'HH:mm:ss') + ' start; edge=' + (Split-Path $edge -Leaf) | Set-Content -LiteralPath $log -Encoding UTF8
foreach ($pol in $cases.Keys) {
  $expect = $cases[$pol]
  $stamp  = (Get-Date).ToString('HHmmssfff')
  # 配置目录放在 %TEMP%：浏览器一落地就是上千个小文件，放在仓库里（常常还在 OneDrive 同步的
  # 桌面上）会让每次启动都卡在杀毒扫描 / 同步上。名字仍带 tmp_selftest_ 前缀，好认好清。
  $profile = Join-Path $env:TEMP ("tmp_selftest_" + $pol)
  $dump    = Join-Path $root ("selftest_" + $pol + ".html")
  $errf    = Join-Path $root ("selftest_" + $pol + ".err.txt")
  $url     = "http://127.0.0.1:$port/tools/selftest.html?v=$stamp#$pol"
  $edgeArgs = @(
    '--headless=new', '--disable-gpu', '--no-sandbox', '--hide-scrollbars', '--mute-audio',
    # 全新配置目录的无头实例会顺手做第一次运行的杂事（组件更新、变体种子、同步、拼写服务…），
    # 网络慢或不通时这些任务会把启动挂住，--dump-dom 于是永远不返回。下面这一串是 Puppeteer
    # 用的标准关法：不碰后台网络，也不弹首启向导。
    '--no-first-run', '--no-default-browser-check', '--disable-background-networking',
    '--disable-component-update', '--disable-default-apps', '--disable-extensions',
    '--disable-sync', '--disable-breakpad', '--metrics-recording-only',
    '--safebrowsing-disable-auto-update', '--disable-features=Translate,OptimizationHints,MediaRouter',
    '--run-all-compositor-stages-before-draw', '--disk-cache-size=1',
    ('--user-data-dir="' + $profile + '"'),
    '--virtual-time-budget=120000', '--dump-dom', $url
  )
  # 全新配置目录的第一次无头启动偶尔不产出 DOM（--dump-dom 输出为空），最多试三次；
  # 卡住的进程用 WaitForExit(毫秒) 兜底杀掉，免得整轮验收悬挂
  $line = $null
  for ($attempt = 1; $attempt -le 3; $attempt++) {
    # 每次都用全新的配置目录：上一次被强杀留下的脏配置会让无头 Edge 卡在启动阶段。
    # 只杀本脚本自己起的无头实例，不动用户正开着的浏览器。
    Get-CimInstance Win32_Process -Filter "Name='msedge.exe'" -ErrorAction SilentlyContinue |
      Where-Object { $_.CommandLine -like '*tmp_selftest_*' } |
      ForEach-Object { Stop-Process -Id $_.ProcessId -Force -ErrorAction SilentlyContinue }
    Remove-Item -LiteralPath $profile -Recurse -Force -ErrorAction SilentlyContinue
    try {
      $proc = Start-Process -FilePath $edge -ArgumentList $edgeArgs -RedirectStandardOutput $dump `
        -RedirectStandardError $errf -NoNewWindow -PassThru
    } catch {
      ((Get-Date -Format 'HH:mm:ss') + ' ' + $pol + ' 启动失败: ' + $_.Exception.Message) |
        Add-Content -LiteralPath $log -Encoding UTF8
      continue
    }
    if (-not $proc.WaitForExit(150000)) {
      try { $proc.Kill() } catch { }
      ((Get-Date -Format 'HH:mm:ss') + ' ' + $pol + ' watchdog: 150s 未退出，已杀掉重试') |
        Add-Content -LiteralPath $log -Encoding UTF8
      continue
    }
    $line = (Select-String -Path $dump -Pattern 'RESULT \{' -Encoding utf8 | Select-Object -First 1).Line
    if ($line) { break }
    Start-Sleep -Milliseconds 500
  }
  if (-not $line) {
    $rows += [pscustomobject]@{ 策略 = $pol; 结果 = 'NO_RESULT'; 结局 = '-'; 分数 = '-'; 报错 = '见 ' + (Split-Path $errf -Leaf) }
    $fail++
    # 无头 Edge 有可能连 dump 文件都没写出来，这里不能直接 Get-Item（会把整轮验收打断）
    $size = if (Test-Path -LiteralPath $dump) { (Get-Item -LiteralPath $dump).Length } else { -1 }
    ((Get-Date -Format 'HH:mm:ss') + ' ' + $pol + ' NO_RESULT dump=' + (Split-Path $dump -Leaf) + ' size=' + $size) |
      Add-Content -LiteralPath $log -Encoding UTF8
    continue
  }
  $json = $line.Substring($line.IndexOf('RESULT ') + 7)
  $json = $json.Substring(0, $json.LastIndexOf('}') + 1)
  try { $r = $json | ConvertFrom-Json } catch {
    $rows += [pscustomobject]@{ 策略 = $pol; 结果 = 'BAD_JSON'; 结局 = '-'; 分数 = '-'; 报错 = $json.Substring(0, 60) }
    $fail++
    continue
  }
  $errs = @($r.errors)
  $noteFail = @($r.notes | Where-Object { $_ -like 'FAIL*' })
  if ($expect -eq 'UI_OK' -or $expect -eq 'BATTLE_UI_OK') {
    # 界面类策略：只看状态与注记，不看结局
    $ok = ($r.status -eq $expect) -and $errs.Count -eq 0 -and $noteFail.Count -eq 0
  } else {
    $ok = ($r.status -eq 'OK') -and $errs.Count -eq 0 -and $r.ending -eq $expect
  }
  if (-not $ok) { $fail++ }
  $rows += [pscustomobject]@{
    策略 = $pol
    结果 = $(if ($ok) { 'PASS' } else { 'FAIL' }) + ' ' + $r.status
    结局 = $(if ($r.ending) { $r.ending } else { '-' })
    分数 = $(if ($null -ne $r.score) { $r.score } else { '-' })
    报错 = $(if ($errs.Count) { $errs -join ' | ' } else { '无' })
  }
  ((Get-Date -Format 'HH:mm:ss') + ' ' + $pol + ' ' + $(if ($ok) { 'PASS' } else { 'FAIL' }) +
    ' status=' + $r.status + ' ending=' + $r.ending + ' score=' + $r.score +
    ' errors=' + $errs.Count + ' noteFails=' + $noteFail.Count +
    ' scenes=' + @($r.scenesVisited).Count) | Add-Content -LiteralPath $log -Encoding UTF8
  if (-not $ok) {
    ((Get-Date -Format 'HH:mm:ss') + '   errors: ' + ($errs -join ' | ')) | Add-Content -LiteralPath $log -Encoding UTF8
    ((Get-Date -Format 'HH:mm:ss') + '   notes: ' + (@($r.notes | Where-Object { $_ -like 'FAIL*' }) -join ' | ')) | Add-Content -LiteralPath $log -Encoding UTF8
  }


  Remove-Item -LiteralPath $profile -Recurse -Force -ErrorAction SilentlyContinue
}

# ---- 3) 汇总 ----
Write-Host ''
$rows | Format-Table -AutoSize | Out-String -Width 140 | Write-Host

if ($server) { Stop-Process -Id $server.Id -Force -ErrorAction SilentlyContinue }
Pop-Location
if ($fail -gt 0) { Write-Host "验收失败：$fail 项" -ForegroundColor Red; exit 1 }
Write-Host '全部通过。' -ForegroundColor Green
exit 0
