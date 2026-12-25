# Honda Civic Archive - AI Handoff

## Project goal

Build a UK-focused historical Honda Civic catalogue covering 1995 onwards.

The site should answer:

> "What did this UK-market Honda Civic look like in this model year, in this trim?"

This is not a general car-photo gallery. Accuracy, provenance, and UK-market
detail are more important than catalogue size.

## Initial scope

- Market: United Kingdom
- Period: 1995 to present
- First milestone: 1995-2000
- First generation in the milestone: sixth-generation Civic
- Include the main UK trims, body styles, engines, and major facelifts
- Start with front, side, and rear exterior views
- Add interiors and equipment only after the core catalogue works

Do not attempt to catalogue every trim or limited edition during the first
build. Prefer a complete, verified set of main variants.

## Technology

- Astro for the static site
- TypeScript for data and build-time logic
- JSON or TypeScript data files for catalogue records
- GitHub for source control
- Cloudflare Pages for free hosting

Use a static architecture. Do not introduce a database or server-side
application unless the project explicitly requires one.

## Data model

Each published vehicle record should include:

- manufacturer
- model
- generation
- UK launch or model-year range
- body style
- trim
- engine
- gearbox
- facelift status
- source document
- source URL or Internet Archive identifier
- source capture date
- rights or licence status
- image status
- verification status

Keep source evidence separate from derived or generated data.
- Keep downloaded brochure PDFs in the ignored `private-sources/` directory.
- Publish source URLs and factual metadata, not brochure artwork, unless
  explicit reuse permission is obtained.

## Evidence and rights rules

- A trim or model-year claim must be supported by a UK brochure, price list,
  specification sheet, press pack, or other reliable source.
- Preserve the original source URL, archive identifier, capture date, and
  relevant page number.
- Never present an unverified detail as fact.
- Never describe a dealer, manufacturer, or brochure image as freely
  reusable without checking its licence or obtaining permission.
- Store original source files separately from processed website images.
- Clearly label AI-generated or reconstructed views as
  "Illustrative reconstruction."
- Do not use generated images to infer badges, wheels, lights, trim details,
  or other historically important features.

## Verification

Before publishing a record, confirm:

- UK-market status
- model year
- generation and facelift status
- body style
- trim name
- engine and gearbox where displayed
- whether the image depicts the stated configuration
- the source and rights status

Use a status such as `unverified`, `source-found`, `verified`, or
`needs-review`. Never silently upgrade an uncertain record.

## Repository workflow

- Keep catalogue data in a dedicated data directory.
- Keep source metadata in a dedicated sources directory.
- Keep original source documents outside the public website output.
- Run `scripts/build-source-manifest.ps1`,
  `scripts/download-private-sources.ps1`, and
  `scripts/extract-source-metadata.py` and
  `scripts/extract-source-facts.py` when refreshing source records.
- Keep processed website images in the public asset directory.
- Add tests for data validation and source completeness.
- Run the smallest relevant validation command before committing.
- Do not commit secrets, private keys, credentials, or unpublished source
  documents without permission.

## Current milestone

Create a minimal Astro project and a working 1995-2000 Civic timeline.

The first milestone should:

1. Define the catalogue schema.
2. Add a small, validated 1995-2000 Civic dataset.
3. Create a model-year timeline.
4. Display each record with its source and verification status.
5. Add a trim comparison view.
6. Add a source/reference page.
7. Build and deploy a static site.

Do not begin broader manufacturer coverage until this milestone works.

## Starting instructions for a new AI session

1. Read this file and `README.md`.
2. Inspect the existing repository before making changes.
3. Preserve the project's static architecture and evidence rules.
4. Use the smallest focused change that advances the current milestone.
5. Validate the build and data before finishing.
6. Report any unresolved rights, source, or historical uncertainty explicitly.
