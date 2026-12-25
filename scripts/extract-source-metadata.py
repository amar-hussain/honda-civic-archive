from __future__ import annotations

import json
from pathlib import Path

import pymupdf


ROOT = Path(__file__).resolve().parents[1]
PRIVATE_DIRECTORY = ROOT / "private-sources"
MANIFEST_PATH = PRIVATE_DIRECTORY / "source-manifest.json"
OUTPUT_PATH = PRIVATE_DIRECTORY / "extracted.json"
PUBLIC_MANIFEST_PATH = (
    ROOT / "site" / "src" / "data" / "uk-civic-source-manifest.json"
)
PUBLIC_FACTS_PATH = ROOT / "site" / "src" / "data" / "uk-civic-facts.json"


def main() -> None:
    manifest = json.loads(MANIFEST_PATH.read_text(encoding="utf-8-sig"))
    extracted = []
    public_manifest = json.loads(
        PUBLIC_MANIFEST_PATH.read_text(encoding="utf-8-sig")
    )
    public_facts = json.loads(PUBLIC_FACTS_PATH.read_text(encoding="utf-8-sig"))
    public_sources_by_id = {source["id"]: source for source in public_manifest}
    public_facts_by_source_id = {
        fact["sourceId"]: fact for fact in public_facts
    }

    for source in manifest:
        pdf_path = PRIVATE_DIRECTORY / source["fileName"]
        document = pymupdf.open(pdf_path)
        text = "\n".join(page.get_text() for page in document)

        metadata = {
            "id": source["id"],
            "fileName": source["fileName"],
            "sha256": source["sha256"],
            "pageCount": len(document),
            "textCharacterCount": len(text),
            "textExtraction": "found" if text.strip() else "none",
            "firstTextPreview": text.strip()[:500],
        }
        extracted.append(metadata)

        public_sources_by_id[source["id"]]["pageCount"] = metadata["pageCount"]
        fact = public_facts_by_source_id[source["id"]]
        fact["textExtractionStatus"] = metadata["textExtraction"]
        fact["textCharacterCount"] = metadata["textCharacterCount"]
        fact["extractionStatus"] = "archive-listing-and-pdf-metadata"
        document.close()

    OUTPUT_PATH.write_text(
        json.dumps(extracted, indent=2, ensure_ascii=False),
        encoding="utf-8",
    )
    PUBLIC_MANIFEST_PATH.write_text(
        json.dumps(public_manifest, indent=2, ensure_ascii=False),
        encoding="utf-8",
    )
    PUBLIC_FACTS_PATH.write_text(
        json.dumps(public_facts, indent=2, ensure_ascii=False),
        encoding="utf-8",
    )
    print(f"Extracted metadata from {len(extracted)} private source PDFs.")


if __name__ == "__main__":
    main()
