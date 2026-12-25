$ErrorActionPreference = "Stop"

$privateDirectory = Join-Path $PSScriptRoot "..\private-sources"
$manifestPath = Join-Path $privateDirectory "source-manifest.json"

if (-not (Test-Path $manifestPath)) {
	throw "Run scripts/build-source-manifest.ps1 first."
}

New-Item -ItemType Directory -Force -Path $privateDirectory | Out-Null
$manifest = Get-Content -Raw $manifestPath | ConvertFrom-Json

foreach ($source in $manifest) {
	$fileName = "$($source.id).pdf"
	$outputPath = Join-Path $privateDirectory $fileName

	if (-not (Test-Path $outputPath)) {
		Write-Output "Downloading $($source.document)"
		Invoke-WebRequest -Uri $source.url -OutFile $outputPath
	}

	$hash = (Get-FileHash -Algorithm SHA256 $outputPath).Hash.ToLowerInvariant()
	$source | Add-Member -NotePropertyName "fileName" -NotePropertyValue $fileName -Force
	$source | Add-Member -NotePropertyName "sha256" -NotePropertyValue $hash -Force
}

$manifest | ConvertTo-Json -Depth 8 |
	Set-Content -Encoding utf8 $manifestPath

Write-Output "Downloaded and hashed $($manifest.Count) private source PDFs."
