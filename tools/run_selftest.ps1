<#
  tools/run_selftest.ps1 —— 一键跑完《灰与旗》的自动化验收

  做了什么：
    1) 用 python -m http.server 在本机起一个静态服务器（已在跑就复用）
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
$server = $null
$alive = $false
try {
  $c = New-Object Net.Sockets.TcpClient
  $c.Connect('127.0.0.1', $port); $alive = $c.Connected; $c.Close()
} catch { $alive = $false }
if (-not $alive) {
  $server = Start-Process -FilePath 'python' -ArgumentList '-m', 'http.server', "$port" -PassThru -WindowStyle Hidden
  Start-Sleep -Milliseconds 1200
  Write-Host "已启动静态服务器 http://127.0.0.1:$port/（pid $($server.Id)）"
} else {
  Write-Host "复用已在运行的 http://127.0.0.1:$port/"
}

# ---- 2) 逐条跑 ----
# 策略 => 期望结局；ui 策略只做界面/存档检查
$cases = [ordered]@{
  'first'      = 'end_vindicated'
  'last'       = 'end_bluebeard'
  'confession' = 'end_confession'
  'ash'        = 'end_ash'
  'ui'         = 'UI_OK'
}

$fail = 0
$rows = @()
foreach ($pol in $cases.Keys) {
  $expect = $cases[$pol]
  $stamp  = (Get-Date).ToString('HHmmssfff')
  $profile = Join-Path $root ("tmp_selftest_" + $pol)
  $dump    = Join-Path $root ("selftest_" + $pol + ".html")
  $errf    = Join-Path $root ("selftest_" + $pol + ".err.txt")
  $url     = "http://127.0.0.1:$port/tools/selftest.html?v=$stamp#$pol"
  $args = @(
    '--headless=new', '--disable-gpu', '--no-sandbox', '--hide-scrollbars',
    '--disk-cache-size=1', ('--user-data-dir="' + $profile + '"'),
    '--virtual-time-budget=120000', '--dump-dom', $url
  )
  Start-Process -FilePath $edge -ArgumentList $args -RedirectStandardOutput $dump `
    -RedirectStandardError $errf -NoNewWindow -Wait

  $line = (Select-String -Path $dump -Pattern 'RESULT \{' -Encoding utf8 | Select-Object -First 1).Line
  if (-not $line) {
    $rows += [pscustomobject]@{ 策略 = $pol; 结果 = 'NO_RESULT'; 结局 = '-'; 分数 = '-'; 报错 = '见 ' + (Split-Path $errf -Leaf) }
    $fail++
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
  $ok = ($r.status -eq 'OK' -or $r.status -eq 'UI_OK') -and $errs.Count -eq 0
  if ($expect -ne 'UI_OK') {
    if ($r.ending -ne $expect) { $ok = $false }
  } else {
    $badNotes = @($r.notes | Where-Object { $_ -like 'FAIL*' })
    if ($badNotes.Count -gt 0) { $ok = $false }
  }
  if (-not $ok) { $fail++ }
  $rows += [pscustomobject]@{
    策略 = $pol
    结果 = $(if ($ok) { 'PASS' } else { 'FAIL' }) + ' ' + $r.status
    结局 = $(if ($r.ending) { $r.ending } else { '-' })
    分数 = $(if ($null -ne $r.score) { $r.score } else { '-' })
    报错 = $(if ($errs.Count) { $errs -join ' | ' } else { '无' })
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
