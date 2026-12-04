<#
  tools/deploy.ps1 —— 把本仓库推送到 GitHub Pages

  用法（在哪个目录执行都行）：
    powershell -ExecutionPolicy Bypass -File tools\deploy.ps1
    powershell -ExecutionPolicy Bypass -File tools\deploy.ps1 -Owner guozichang2007 -Repo Jeanne-dArc

  它做六件事：
    1) 找到 git（PATH / 常见安装路径 / GitHub Desktop 自带的那一份）
    2) git init -b main（已经是仓库就跳过）
    3) 本仓库没有 user.name / user.email 时补上（不动全局配置）
    4) 设置 remote origin
    5) 本地还是空仓、而远端已有提交时，先接到 origin/<branch> 的历史上
       （网页上传 / push_api.py 发过的版本都有提交，否则会被 non-fast-forward 拒收）
    6) git add -A 并提交（没有改动就跳过），然后 push -u origin main

  首次 push 需要登录：Windows 会弹出 Git Credential Manager 窗口，
  在浏览器里授权 GitHub 即可，不用手动生成 token。

  不想装 git：见 README 的「部署到 GitHub Pages」，可以纯网页上传。
#>

param(
  [string]$Owner   = 'guozichang2007',
  [string]$Repo    = 'Jeanne-dArc',
  [string]$Branch  = 'main',
  [string]$Message = 'Publish Cendre et etendard'
)

# 原生命令（git）会把进度、提示、报错都写到 stderr。PowerShell 5.1 在
# $ErrorActionPreference='Stop' 下会把这类 stderr 当成终止性错误，连 `2>$null`
# 都挡不住——脚本会在「git remote get-url」这种正常失败上直接静默退出。
# 所以这里用 Continue，每一步自己看 $LASTEXITCODE 决定要不要 exit 1。
$ErrorActionPreference = 'Continue'
$root = Split-Path -Parent $PSScriptRoot
Push-Location $root

function Find-Git {
  $cmd = Get-Command git -ErrorAction SilentlyContinue
  if ($cmd) { return $cmd.Source }
  $cands = @(
    'C:\Program Files\Git\cmd\git.exe',
    'C:\Program Files (x86)\Git\cmd\git.exe',
    (Join-Path $env:LOCALAPPDATA 'Programs\Git\cmd\git.exe')
  )
  $desktop = Join-Path $env:LOCALAPPDATA 'GitHubDesktop'
  if (Test-Path $desktop) {
    $cands += (Get-ChildItem -Path $desktop -Recurse -Filter 'git.exe' -ErrorAction SilentlyContinue |
               ForEach-Object { $_.FullName })
  }
  foreach ($p in $cands) { if ($p -and (Test-Path $p)) { return $p } }
  return $null
}

$git = Find-Git
if (-not $git) {
  Write-Host '没有找到 git，先装一个再来：' -ForegroundColor Yellow
  Write-Host '  winget install --id Git.Git -e --source winget'
  Write-Host '  （或者安装 GitHub Desktop，它自带 git）'
  Write-Host ''
  Write-Host '完全不想装：按 README「部署到 GitHub Pages」一节，用浏览器上传。'
  Pop-Location
  exit 1
}
Write-Host ('git : ' + $git)

# ---- 2) 初始化仓库 ----
if (-not (Test-Path (Join-Path $root '.git'))) {
  & $git init -b $Branch 2>$null | Out-Null
  if ($LASTEXITCODE -ne 0) {
    & $git init 2>$null | Out-Null
    & $git symbolic-ref HEAD ('refs/heads/' + $Branch)
  }
  Write-Host ('已初始化仓库，分支 ' + $Branch)
}

# ---- 3) 本仓库的提交身份 ----
$name = & $git config user.name 2>$null
if (-not $name) {
  & $git config user.name $Owner
  Write-Host ('本仓库 user.name = ' + $Owner)
}
$mail = & $git config user.email 2>$null
if (-not $mail) {
  & $git config user.email ($Owner + '@users.noreply.github.com')
  Write-Host ('本仓库 user.email = ' + $Owner + '@users.noreply.github.com')
}

# ---- 4) 远端 ----
# 注意：$ErrorActionPreference='Stop' 时，`2>&1 | Out-Null` 会把本地命令写到 stderr 的
# 内容变成终止性错误（git remote get-url 在没有 origin 时必然写 stderr），
# 整个脚本会在这一行静默退出——所以这里一律用 2>$null，再自己看 $LASTEXITCODE。
$url = 'https://github.com/' + $Owner + '/' + $Repo + '.git'
$existing = & $git remote get-url origin 2>$null
if ($LASTEXITCODE -eq 0 -and $existing) { & $git remote set-url origin $url } else { & $git remote add origin $url }
Write-Host ('remote origin = ' + $url)

# ---- 5) 接上远端已有的历史 ----
# 远端可能已经有提交（网页上传或 push_api.py 发过版）。若本地还是空仓，
# 先把 HEAD 与索引对齐到 origin/<branch>；否则两段互不相干的历史会被拒收
# （! [rejected] main -> main (non-fast-forward)）。
$localCommits = 0
$count = & $git rev-list --all --count 2>$null
if ($LASTEXITCODE -eq 0 -and $count) { $localCommits = [int]$count }
if ($localCommits -eq 0) {
  & $git fetch origin $Branch 2>$null | Out-Null
  if ($LASTEXITCODE -eq 0) {
    & $git rev-parse --verify --quiet ('refs/remotes/origin/' + $Branch) 2>$null | Out-Null
    if ($LASTEXITCODE -eq 0) {
      & $git reset --mixed ('origin/' + $Branch) 2>$null | Out-Null
      Write-Host ('已接到远端 origin/' + $Branch + ' 的历史上，本次提交作为它的子提交')
    }
  }
}

# ---- 6) 提交 ----
& $git add -A
& $git commit -m $Message 2>$null | Out-Null
if ($LASTEXITCODE -ne 0) { Write-Host '没有新改动，跳过提交' } else { Write-Host '已提交' }

# ---- 7) 推送 ----
& $git branch -M $Branch 2>$null | Out-Null
& $git push -u origin $Branch
if ($LASTEXITCODE -ne 0) {
  Write-Host ''
  Write-Host '推送失败，常见原因：' -ForegroundColor Yellow
  Write-Host ('  1) 仓库还不存在：浏览器打开 https://github.com/new ，建一个 Public 仓库，名字 ' + $Repo)
  Write-Host '  2) 还没登录：重跑一次本脚本，在弹出的窗口里用浏览器授权 GitHub'
  Pop-Location
  exit 1
}

$site = 'https://' + $Owner + '.github.io/' + $Repo + '/'
Write-Host ''
Write-Host '推送完成。下面两步只有第一次需要：' -ForegroundColor Green
Write-Host ('  1) 仓库 Settings -> Pages：Source 选 Deploy from a branch，Branch = ' + $Branch + '，Folder = / (root)')
Write-Host ('  2) 等 1-2 分钟，打开 ' + $site)
Pop-Location
exit 0