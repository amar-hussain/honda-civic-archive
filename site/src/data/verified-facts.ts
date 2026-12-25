import type {
	CatalogueSource,
	VerificationStatus,
} from "../lib/catalogue.ts";

export interface VerifiedFact {
	id: string;
	sourceId: string;
	modelYear: number;
	bodyStyles: string[];
	trims: string[];
	engines: string[];
	gearboxes: string[];
	sourcePages: number[];
	verificationStatus: VerificationStatus;
	notes: string[];
}

export const verifiedFacts: VerifiedFact[] = [
	{
		id: "uk-civic-2005-civic-3-door",
		sourceId: "uk-civic-2005-civic",
		modelYear: 2005,
		bodyStyles: ["3-door hatchback"],
		trims: [
			"1.4i S",
			"1.4i SE",
			"1.6i SE",
			"1.7i SE",
			"1.6i VTEC Sport",
			"2.0 i-VTEC Type-R",
		],
		engines: [
			"1.4i",
			"1.6i VTEC",
			"1.7i CTDi",
			"2.0 i-VTEC",
		],
		gearboxes: ["5-speed manual", "6-speed manual", "4-speed automatic"],
		sourcePages: [17, 21],
		verificationStatus: "verified",
		notes: [
			"Model line-up verified on brochure page 18.",
			"Engine and gearbox combinations verified on brochure page 22.",
		],
	},
	{
		id: "uk-civic-2005-civic-5-door",
		sourceId: "uk-civic-2005-civic",
		modelYear: 2005,
		bodyStyles: ["5-door hatchback"],
		trims: [
			"1.4i S",
			"1.4i SE",
			"1.6i SE",
			"1.7i SE",
			"1.6i VTEC Executive",
			"2.0 i-VTEC Type-S (VSA)",
		],
		engines: [
			"1.4i",
			"1.6i VTEC",
			"1.7i CTDi",
			"2.0 i-VTEC",
		],
		gearboxes: ["5-speed manual", "4-speed automatic"],
		sourcePages: [28, 32],
		verificationStatus: "verified",
		notes: [
			"Model line-up verified on brochure page 29.",
			"Engine and gearbox combinations verified on brochure page 33.",
		],
	},
	{
		id: "uk-civic-2005-civic-4-door-ima",
		sourceId: "uk-civic-2005-civic",
		modelYear: 2005,
		bodyStyles: ["4-door sedan"],
		trims: ["1.4 IMA Executive"],
		engines: ["1.4 IMA"],
		gearboxes: ["5-speed manual"],
		sourcePages: [34, 40],
		verificationStatus: "verified",
		notes: [
			"Model line-up verified on brochure page 39.",
			"Engine and gearbox verified on brochure page 41.",
		],
	},
];

export function validateVerifiedFacts(
	facts: VerifiedFact[],
	sources: CatalogueSource[],
): string[] {
	const sourceIds = new Set(sources.map((source) => source.id));
	const issues: string[] = [];

	for (const fact of facts) {
		if (!sourceIds.has(fact.sourceId)) {
			issues.push(`${fact.id}: unknown source id`);
		}
		if (fact.sourcePages.length === 0) {
			issues.push(`${fact.id}: source pages are required`);
		}
		if (fact.verificationStatus !== "verified") {
			issues.push(`${fact.id}: fact is not verified`);
		}
	}

	return issues;
}
