# Recreate directory junctions from manifest.json origins -> links/
$ErrorActionPreference = 'Stop'
$root = Split-Path -Parent $MyInvocation.MyCommand.Path
$repo = Split-Path -Parent $root
$manifest = Get-Content (Join-Path $root 'manifest.json') -Raw | ConvertFrom-Json
$links = Join-Path $root 'links'
New-Item -ItemType Directory -Force -Path $links | Out-Null

foreach ($p in $manifest.projects) {
  $origin = $p.origin
  $linkPath = Join-Path $repo ($p.link -replace '/', '\')
  if (-not (Test-Path -LiteralPath $origin)) {
    Write-Warning "Missing origin: $origin"
    continue
  }
  if (Test-Path -LiteralPath $linkPath) {
    cmd /c "rmdir `"$linkPath`"" | Out-Null
  }
  $parent = Split-Path -Parent $linkPath
  New-Item -ItemType Directory -Force -Path $parent | Out-Null
  cmd /c "mklink /J `"$linkPath`" `"$origin`""
  if ($LASTEXITCODE -eq 0) { Write-Host "OK  $($p.id) -> $origin" }
  else { Write-Warning "Failed $($p.id)" }
}
