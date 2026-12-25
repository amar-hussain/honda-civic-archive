$ErrorActionPreference = "Stop"

$siteDataDirectory = Join-Path $PSScriptRoot "..\site\src\data"
$privateDirectory = Join-Path $PSScriptRoot "..\private-sources"
$archiveUrl = "https://autocatalogarchive.com/lancia/"
$overridesPath = Join-Path $PSScriptRoot "source-overrides.json"

New-Item -ItemType Directory -Force -Path $siteDataDirectory | Out-Null
New-Item -ItemType Directory -Force -Path $privateDirectory | Out-Null

$html = (Invoke-WebRequest -Uri $archiveUrl -UseBasicParsing).Content
$overrides = Get-Content -Raw $overridesPath | ConvertFrom-Json
$pattern =
	'(?s)onclick="location\.href=''([^'']+)'';".*?<p>(.*?)</p>'

$matches = [regex]::Matches($html, $pattern)
$seenIds = @{}
$sourceRecords = foreach ($match in $matches) {
	$url = $match.Groups[1].Value
	$label = [System.Net.WebUtility]::HtmlDecode(
		($match.Groups[2].Value -replace "<[^>]+>", "")
	).Trim()

	if ($url -notmatch "/Honda-Civic-" -or $label -notmatch "\(UK\)") {
		continue
	}

	$yearMatch = [regex]::Match($label, "^(?<year>\d{4})")
	if (-not $yearMatch.Success) {
		continue
	}

	$year = [int]$yearMatch.Groups["year"].Value
	$variant = ($label -replace "^\d{4}\s*[^a-zA-Z0-9]+\s*", "") -replace "\s*\(UK\)\s*$", ""
	$slug = ($variant.ToLowerInvariant() -replace "[^a-z0-9]+", "-").Trim("-")
	$id = "uk-civic-$year-$slug"
	if ($seenIds.ContainsKey($id)) {
		$id = "$id-alternate"
	}
	$seenIds[$id] = $true
	$override = $overrides.$id
	$market = "UK"
	$status = "document-found"
	$sourceNotes = @(
		"Direct UK brochure PDF found on Auto Catalog Archive."
		"Source metadata extracted from the archive listing."
		"Rights and licence remain to be assessed before publication."
	)

	if ($override) {
		$market = $override.market
		$status = $override.status
		$sourceNotes = @($override.notes)
	}

	[PSCustomObject]@{
		id = $id
		kind = "brochure"
		status = $status
		market = $market
		document = $label
		url = $url
		archiveId = $null
		captureDate = $null
		page = $null
		pageCount = $null
		rightsStatus = "permission-required"
		notes = $sourceNotes
		modelYear = $year
		variant = $variant
	}
}

$sourceRecords = @($sourceRecords)
$sourceRecords = $sourceRecords | Sort-Object modelYear, document

if ($sourceRecords.Count -eq 0) {
	throw "No UK Civic source records were found."
}

$publicManifest = $sourceRecords | ForEach-Object {
	[PSCustomObject]@{
		id = $_.id
		kind = $_.kind
		status = $_.status
		market = $_.market
		document = $_.document
		url = $_.url
		archiveId = $_.archiveId
		captureDate = $_.captureDate
		page = $_.page
		pageCount = $_.pageCount
		rightsStatus = $_.rightsStatus
		notes = $_.notes
	}
}

$facts = $sourceRecords | ForEach-Object {
	$bodyStyle = "unknown"
	if ($_.variant -match "5 Door") {
		$bodyStyle = "5-door hatchback"
	} elseif ($_.variant -match "Tourer") {
		$bodyStyle = "estate"
	} elseif ($_.variant -match "Sedan") {
		$bodyStyle = "4-door sedan"
	} elseif ($_.variant -match "Type S") {
		$bodyStyle = "3-door hatchback"
	} elseif ($_.variant -match "Type R") {
		$bodyStyle = if ($_.modelYear -le 2007) {
			"3-door hatchback"
		} else {
			"5-door hatchback"
		}
	} elseif ($_.variant -match "Hybrid") {
		$bodyStyle = "5-door hatchback"
	} elseif ($_.modelYear -ge 2005 -and $_.variant -eq "Civic") {
		$bodyStyle = "5-door hatchback"
	}

	[PSCustomObject]@{
		id = "$($_.id)-facts"
		sourceId = $_.id
		modelYear = $_.modelYear
		variant = $_.variant
		bodyStyle = $bodyStyle
		extractionStatus = "archive-listing"
		notes = @(
			"Variant and model year extracted from the archive listing."
			"Body style is derived only when explicit or reliably implied."
		)
	}
}

$publicManifestPath = Join-Path $siteDataDirectory "uk-civic-source-manifest.json"
$factsPath = Join-Path $siteDataDirectory "uk-civic-facts.json"
$privateManifestPath = Join-Path $privateDirectory "source-manifest.json"

$publicManifest | ConvertTo-Json -Depth 8 |
	Set-Content -Encoding utf8 $publicManifestPath
$facts | ConvertTo-Json -Depth 8 |
	Set-Content -Encoding utf8 $factsPath
$sourceRecords | ConvertTo-Json -Depth 8 |
	Set-Content -Encoding utf8 $privateManifestPath

Write-Output "Generated $($sourceRecords.Count) UK Civic source records."
