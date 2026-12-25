import assert from "node:assert/strict";
import test from "node:test";

import { civic1995To2000 } from "../src/data/civic-1995-2000.ts";
import { validateCatalogue } from "../src/lib/catalogue.ts";

test("the 1995-2000 draft catalogue validates", () => {
	assert.deepEqual(validateCatalogue(civic1995To2000), []);
	assert.equal(civic1995To2000.length, 6);
	assert.equal(civic1995To2000[0].modelYear, 1995);
	assert.equal(civic1995To2000.at(-1).modelYear, 2000);
});

test("verified records require source and rights evidence", () => {
	const record = structuredClone(civic1995To2000[0]);
	record.verificationStatus = "verified";

	const issues = validateCatalogue([record]);

	assert.equal(issues.length, 2);
	assert.match(issues[0].message, /source URL or archive id/);
	assert.match(issues[1].message, /rights status/);
});
