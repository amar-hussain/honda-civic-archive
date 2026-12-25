from __future__ import annotations

import json
import re
from pathlib import Path

import pymupdf


ROOT = Path(__file__).resolve().parents[1]
PRIVATE_DIRECTORY = ROOT / "private-sources"
MANIFEST_PATH = PRIVATE_DIRECTORY / "source-manifest.json"
FACTS_PATH = ROOT / "site" / "src" / "data" / "uk-civic-facts.json"

ENGINE_PATTERN = re.compile(
    r"(?i)(?<![A-Za-z0-9])"
    r"(?:1\.0|1\.2|1\.4|1\.5|1\.6|1\.7|1\.8|2\.0|2\.2|2\.4)"
    r"(?:i| i-VTEC| i-CTDi| i-DTEC| i-DSI| IMA| VTEC)?"
)

TRIM_PATTERN = re.compile(
    r"(?i)(?<![A-Za-z0-9])"
    r"(?P<engine>(?:1\.0|1\.2|1\.4|1\.5|1\.6|1\.7|1\.8|2\.0|2\.2|2\.4)"
    r"(?:i| i-VTEC| i-CTDi| i-DTEC| i-DSI| IMA| VTEC)?)"
    r"(?:\s+(?P<variant>i-VTEC|i-CTDi|i-DTEC|i-DSI|VTEC|IMA))?"
    r"\s+(?P<trim>S|SE|Sport|Executive|Type-S|Type-R|VTi|ES|LS|SR|TD|EX|GT|"
    r"Si|Lux|Premium|Touring)"
    r"(?![A-Za-z0-9])"
)

BODY_STYLE_PATTERNS = {
    "3-door hatchback": re.compile(r"(?i)\b3[- ]door\b"),
    "4-door sedan": re.compile(r"(?i)\b(?:4[- ]door|sedan)\b"),
    "5-door hatchback": re.compile(r"(?i)\b5[- ]door\b"),
    "estate": re.compile(r"(?i)\b(?:tourer|estate|aero deck)\b"),
}

GEARBOX_PATTERNS = {
    "5-speed manual": re.compile(r"(?i)\b5[- ]speed(?: manual)? gearbox\b"),
    "6-speed manual": re.compile(r"(?i)\b6[- ]speed(?: manual)? gearbox\b"),
    "CVT": re.compile(r"(?i)\b(?:CVT|continuously variable transmission)\b"),
    "automatic": re.compile(r"(?i)\b(?:automatic gearbox|automatic transmission)\b"),
    "manual": re.compile(r"(?i)\b(?:manual gearbox|manual transmission)\b"),
}


def clean_candidates(values: list[str]) -> list[str]:
    cleaned = []
    seen = set()
    for value in values:
        value = re.sub(r"\s+", " ", value).strip()
        value = re.sub(r"(?i)\s+(?:grade|model)$", "", value)
        key = value.lower()
        if value and key not in seen:
            cleaned.append(value)
            seen.add(key)
    return cleaned


def extract_body_styles(text: str) -> list[str]:
    return [
        label
        for label, pattern in BODY_STYLE_PATTERNS.items()
        if pattern.search(text)
    ]


def infer_body_styles(variant: str, model_year: int, text: str) -> list[str]:
    variant_lower = variant.lower()

    if "5 door" in variant_lower:
        return ["5-door hatchback"]
    if "tourer" in variant_lower or "aero deck" in variant_lower:
        return ["estate"]
    if "sedan" in variant_lower:
        return ["4-door sedan"]
    if "type s" in variant_lower:
        return ["3-door hatchback"]
    if "type r" in variant_lower:
        return [
            "5-door hatchback"
            if model_year >= 2015
            else "3-door hatchback"
        ]
    if "hybrid" in variant_lower:
        return ["5-door hatchback"]

    if model_year == 2005:
        return [
            "3-door hatchback",
            "4-door sedan",
            "5-door hatchback",
        ]
    if model_year == 2007:
        return ["3-door hatchback", "5-door hatchback"]
    if model_year >= 2020 and variant_lower == "civic":
        return ["5-door hatchback"]

    return extract_body_styles(text)


def extract_engines(text: str) -> list[str]:
    candidates = ENGINE_PATTERN.findall(text)
    return clean_candidates(candidates)


def extract_trim_candidates(text: str) -> list[str]:
    candidates = []
    for match in TRIM_PATTERN.finditer(text):
        candidate = match.group("engine")
        variant = match.group("variant")
        trim = match.group("trim")
        if variant:
            candidate += f" {variant}"
        candidate += f" {trim}"
        candidates.append(candidate)
    return clean_candidates(candidates)


def add_variant_trim_candidate(
    variant: str,
    candidates: list[str],
) -> list[str]:
    variant_lower = variant.lower()
    if "type r" in variant_lower:
        return clean_candidates([*candidates, "Type R"])
    if "type s" in variant_lower:
        return clean_candidates([*candidates, "Type S"])
    return candidates


def extract_gearboxes(text: str) -> list[str]:
    return [
        label
        for label, pattern in GEARBOX_PATTERNS.items()
        if pattern.search(text)
    ]


def main() -> None:
    manifest = json.loads(MANIFEST_PATH.read_text(encoding="utf-8-sig"))
    facts = []

    for source in manifest:
        pdf_path = PRIVATE_DIRECTORY / source["fileName"]
        document = pymupdf.open(pdf_path)
        text = "\n".join(page.get_text() for page in document)
        document.close()

        usable_text = len(text.strip()) > 1000
        body_styles = infer_body_styles(
            source["variant"],
            source["modelYear"],
            text,
        )
        engines = extract_engines(text) if usable_text else []
        trims = extract_trim_candidates(text) if usable_text else []
        trims = add_variant_trim_candidate(source["variant"], trims)
        gearboxes = extract_gearboxes(text) if usable_text else []

        market = source.get("market", "unknown")
        extraction_status = (
            "market-mismatch"
            if market != "UK"
            else (
                "archive-listing-and-pdf-text"
                if usable_text
                else "archive-listing-only"
            )
        )

        facts.append(
            {
                "id": f"{source['id']}-facts",
                "sourceId": source["id"],
                "modelYear": source["modelYear"],
                "variant": source["variant"],
                "market": market,
                "bodyStyles": body_styles,
                "bodyStyle": body_styles[0] if len(body_styles) == 1 else "unknown",
                "trimCandidates": trims,
                "engines": engines,
                "gearboxes": gearboxes,
                "textExtractionStatus": "found" if usable_text else "none",
                "textCharacterCount": len(text),
                "extractionStatus": extraction_status,
                "notes": [
                    "Variant and model year extracted from the archive listing.",
                    "Text facts are extracted from the private PDF only.",
                    "Candidates remain unverified until checked against the source page.",
                ],
            }
        )

    FACTS_PATH.write_text(
        json.dumps(facts, indent=2, ensure_ascii=False),
        encoding="utf-8",
    )
    print(f"Extracted factual candidates from {len(facts)} source records.")


if __name__ == "__main__":
    main()
