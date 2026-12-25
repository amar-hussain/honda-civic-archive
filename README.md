# Honda Civic Archive

A UK-focused historical Honda Civic catalogue covering 1995 onwards.

The project aims to show exactly which UK-market Civic variants existed in
each model year, including the main trims, body styles, engines, facelifts,
and source evidence.

## Current status

The repository contains a static Astro site for the 1995-2000 UK Civic
timeline. The first milestone is a source-aware draft: it shows the timeline
structure while clearly marking all unverified records and pending evidence.

The project now also records 35 UK-marked Civic PDF source entries from
Auto Catalog Archive. Private PDFs are downloaded to the ignored
`private-sources/` directory, while public source URLs and factual metadata
are stored in the Astro site.

## Planned stack

- Astro
- TypeScript
- JSON or TypeScript catalogue records
- GitHub
- Cloudflare Pages

## Project rules

Read [AGENTS.md](AGENTS.md) before making changes. It contains the project
scope, data model, evidence requirements, rights rules, and first milestone.

## Development

Run commands from `site/`:

```powershell
npm install
npm run dev
npm run test
npm run check
npm run build
```

## Source workflow

Run from the repository root:

```powershell
PowerShell -ExecutionPolicy Bypass -File .\scripts\build-source-manifest.ps1
PowerShell -ExecutionPolicy Bypass -File .\scripts\download-private-sources.ps1
python -m pip install -r scripts\requirements.txt
python scripts/extract-source-metadata.py
python scripts/extract-source-facts.py
```

The private source directory is ignored by Git. The public source manifest
and facts are generated for the static site. Brochure artwork is not
published from these private PDFs.
