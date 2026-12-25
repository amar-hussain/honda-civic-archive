import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import test from "node:test";

import { civic1995To2000 } from "../src/data/civic-1995-2000.ts";
import {
	catalogueSources,
	sourceIds,
} from "../src/data/sources.ts";
import {
	validateVerifiedFacts,
	verifiedFacts,
} from "../src/data/verified-facts.ts";
const sourceManifest = JSON.parse(
	readFileSync(
		new URL("../src/data/uk-civic-source-manifest.json", import.meta.url),
		"utf8",
	),
);
const sourceFacts = JSON.parse(
	readFileSync(
		new URL("../src/data/uk-civic-facts.json", import.meta.url),
		"utf8",
	),
);
import { validateCatalogue } from "../src/lib/catalogue.ts";

test("the 1995-2000 draft catalogue validates", () => {
	assert.deepEqual(validateCatalogue(civic1995To2000, catalogueSources), []);
	assert.equal(civic1995To2000.length, 6);
	assert.equal(civic1995To2000[0].modelYear, 1995);
	assert.equal(civic1995To2000.at(-1).modelYear, 2000);
});

test("verified records require source and rights evidence", () => {
	const record = structuredClone(civic1995To2000[0]);
	record.verificationStatus = "verified";
	record.sourceIds = [];

	const issues = validateCatalogue([record]);

	assert.equal(issues.length, 3);
	assert.match(issues[0].message, /source id/);
	assert.match(issues[1].message, /source URL or archive id/);
	assert.match(issues[2].message, /rights status/);
});

test("the 2001 UK Type R PDF is recorded as a found document", () => {
	const source = catalogueSources.find(
		(candidate) => candidate.id === sourceIds.typeR2001,
	);

	assert.ok(source);
	assert.equal(source.status, "document-found");
	assert.match(source.url, /Honda-Civic-Type-R-2001-UK\.pdf$/);
	assert.equal(source.rightsStatus, "permission-required");
});

test("the public UK source manifest and facts stay aligned", () => {
	assert.equal(sourceManifest.length, 35);
	assert.equal(sourceFacts.length, 35);

	const sourceIdsInManifest = new Set(
		sourceManifest.map((source) => source.id),
	);

	for (const fact of sourceFacts) {
		assert.ok(sourceIdsInManifest.has(fact.sourceId));
		assert.ok(
			[
				"archive-listing-and-pdf-text",
				"archive-listing-only",
				"market-mismatch",
			].includes(fact.extractionStatus),
		);
	}

	const irelandSource = sourceManifest.find(
		(source) => source.id === "uk-civic-2006-civic-sedan",
	);
	assert.equal(irelandSource.market, "IE");
	assert.equal(irelandSource.status, "market-mismatch");
});

test("verified 2005 facts have sources and page evidence", () => {
	assert.deepEqual(
		validateVerifiedFacts(verifiedFacts, catalogueSources),
		[],
	);
	assert.equal(verifiedFacts.length, 3);
});
