# scripts/build_single.ps1
# 零第三方依赖单文件打包与静态校验脚本（Windows PowerShell 5.1 原生执行）
# 同步输出至根目录 index.html（GitHub Pages 直接部署）与 dist/index.html。

$ErrorActionPreference = 'Stop'
$utf8NoBom = New-Object System.Text.UTF8Encoding($false)

$Root = Split-Path -Parent (Split-Path -Parent $MyInvocation.MyCommand.Path)
$SrcHtml = Join-Path $Root "src\index.html"
$RootHtml = Join-Path $Root "index.html"
$DistHtml = Join-Path $Root "dist\index.html"

$CssOrder = @(
  "src\styles\base.css",
  "src\styles\gate.css",
  "src\styles\dossier.css",
  "src\styles\trpg.css",
  "src\styles\kp.css",
  "src\styles\larp.css",
  "src\styles\map.css",
  "src\styles\mobile.css"
)

$DataOrder = @(
  "data\world.js",
  "data\characters.js",
  "data\relationships.js",
  "data\incidents.js",
  "data\city_map.js",
  "data\glossary.js"
)

$ModDir = Join-Path $Root "modules"
$ModuleOrder = @()
if (Test-Path $ModDir) {
  $ModuleOrder = @(Get-ChildItem -Path $ModDir -Filter "*.js" | Sort-Object Name | ForEach-Object { "modules\$($_.Name)" })
}

$AppOrder = @(
  "src\app\main.js",
  "src\app\gate.js",
  "src\app\dossier.js",
  "src\app\relations.js",
  "src\app\org.js",
  "src\app\ledger.js",
  "src\app\handbook.js",
  "src\app\glossary.js",
  "src\app\larp_stage.js",
  "src\app\city_map.js"
)

$RequiredDomIds = @(
  "gate", "gateTitle", "gateBtn", "app", "brandTitle", "modeSwitch",
  "archiveNavBtn", "mapNavBtn", "larpNavBtn", "clearanceSwitch",
  "handbookBtn", "backGateBtn", "rosterList", "searchInput", "dept",
  "dossier", "orgMap", "relations", "timeline", "outing",
  "cityMap", "larpStage", "handbook", "hbBody", "glossaryBtn", "glossary", "glBody"
)

function Read-Utf8($path) {
  return [System.IO.File]::ReadAllText($path, [System.Text.Encoding]::UTF8)
}

$template = Read-Utf8 $SrcHtml

$cssChunks = foreach ($p in $CssOrder) { (Read-Utf8 (Join-Path $Root $p)).TrimEnd("`r", "`n") }
$combinedCss = "  <style>`n" + ($cssChunks -join "`n`n") + "`n  </style>"

$scriptBlocks = New-Object System.Collections.Generic.List[string]
foreach ($p in ($DataOrder + $ModuleOrder)) {
  $c = (Read-Utf8 (Join-Path $Root $p)).TrimEnd("`r", "`n")
  $scriptBlocks.Add("  <script>`n" + $c + "`n  </script>")
}
$appChunks = foreach ($p in $AppOrder) { (Read-Utf8 (Join-Path $Root $p)).TrimEnd("`r", "`n") }
$scriptBlocks.Add("  <script>`n" + ($appChunks -join "`n`n") + "`n  </script>")
$combinedScripts = $scriptBlocks -join "`n"

$linkRegex = [regex]'(?:[ \t]*<link\s+rel="stylesheet"\s+href="[^"]+">\s*\r?\n?)+'
if (-not $linkRegex.IsMatch($template)) { throw "未在 src/index.html 中找到 stylesheet 占位块" }
$out = $linkRegex.Replace($template, { param($m) $combinedCss + "`n" }, 1)

$scriptRegex = [regex]'(?:[ \t]*<script\s+src="[^"]+"></script>\s*\r?\n?)+'
if (-not $scriptRegex.IsMatch($out)) { throw "未在 src/index.html 中找到 script 占位块" }
$out = $scriptRegex.Replace($out, { param($m) $combinedScripts + "`n" }, 1)

[System.IO.File]::WriteAllText($RootHtml, $out, $utf8NoBom)
$distDir = Split-Path -Parent $DistHtml
if (-not (Test-Path $distDir)) { New-Item -ItemType Directory -Force -Path $distDir | Out-Null }
[System.IO.File]::WriteAllText($DistHtml, $out, $utf8NoBom)

$errors = New-Object System.Collections.Generic.List[string]
if ($out -match '<link\s+rel="stylesheet"') { $errors.Add("残留外部 stylesheet") }
if ($out -match '<script\s+src=') { $errors.Add("残留外部 script src") }
$extUrls = @([regex]::Matches($out, 'https?://[^\s''"<>)]+') | ForEach-Object { $_.Value } | Where-Object { $_ -ne 'http://www.w3.org/2000/svg' })
if ($extUrls.Count -gt 0) { $errors.Add("检测到外部链接: $($extUrls[0])") }

foreach ($lit in @("安序综合托管服务有限公司", "AXCS", "AnXu Custody & Services", "沉余处理处", "SY-04", "俞sir")) {
  if (-not $out.Contains($lit)) { $errors.Add("缺少关键文案: $lit") }
}
foreach ($domId in $RequiredDomIds) {
  if ($out -notmatch "id=[`"']$domId[`"']") { $errors.Add("缺少 DOM ID: #$domId") }
}


foreach ($rel in ($DataOrder + $ModuleOrder + $AppOrder)) {
  $jsTxt = Read-Utf8 (Join-Path $Root $rel)
  $inStr = $null; $inLC = $false; $inBC = $false; $lnNo = 1
  for ($i = 0; $i -lt $jsTxt.Length; $i++) {
    $c = $jsTxt[$i]
    $nx = if ($i + 1 -lt $jsTxt.Length) { $jsTxt[$i + 1] } else { [char]0 }
    if ($inLC) { if ($c -eq "`n") { $inLC = $false; $lnNo++ }; continue }
    if ($inBC) {
      if ($c -eq '*' -and $nx -eq '/') { $inBC = $false; $i++; continue }
      if ($c -eq "`n") { $lnNo++ }; continue
    }
    if ($null -ne $inStr) {
      if ($c -eq '\') { $i++; continue }
      if ($c -eq "`n") { $errors.Add("字符串语法错误 ($rel`:$lnNo): 字符串内出现未转义换行符"); $inStr = $null; $lnNo++; continue }
      if ($c -eq $inStr) { $inStr = $null }
      continue
    }
    if ($c -eq '/' -and $nx -eq '/') { $inLC = $true; $i++; continue }
    if ($c -eq '/' -and $nx -eq '*') { $inBC = $true; $i++; continue }
    if ($c -eq '"' -or $c -eq "'") { $inStr = $c; continue }
    if ($c -eq "`n") { $lnNo++ }
  }
}

if ($errors.Count -gt 0) {
  Write-Host "[FAIL] 校验未通过:" -ForegroundColor Red
  foreach ($e in $errors) { Write-Host "  - $e" -ForegroundColor Red }
  exit 1
}

$sizeKb = [Math]::Round((Get-Item $RootHtml).Length / 1024.0, 1)
Write-Host "[PASS] 已生成根目录 index.html 与 dist/index.html ($sizeKb KB)"
Write-Host "[PASS] 已内联模组: $($ModuleOrder -join ', ')"
exit 0
