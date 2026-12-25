import type { CatalogueRecord } from "../lib/catalogue.ts";

const sourcePending = {
	document: "UK brochure or price list required",
	url: null,
	archiveId: null,
	captureDate: null,
	page: null,
	rightsStatus: "not-assessed" as const,
};

function createDraftRecord(
	modelYear: number,
	faceliftStatus: "pre-facelift" | "facelift",
): CatalogueRecord {
	return {
		id: `uk-civic-${modelYear}`,
		market: "UK",
		model: "Honda Civic",
		generation: "Sixth generation (EK/EM)",
		modelYear,
		faceliftStatus,
		bodyStyles: [],
		trimCandidates: [],
		engines: [],
		gearboxes: [],
		source: { ...sourcePending },
		verificationStatus: "needs-review",
		imageStatus: "missing",
		notes: [
			"Draft timeline record only.",
			"UK brochure, trim, body-style, engine, and image evidence are pending.",
		],
	};
}

export const civic1995To2000: CatalogueRecord[] = [
	createDraftRecord(1995, "pre-facelift"),
	createDraftRecord(1996, "pre-facelift"),
	createDraftRecord(1997, "pre-facelift"),
	createDraftRecord(1998, "pre-facelift"),
	createDraftRecord(1999, "facelift"),
	createDraftRecord(2000, "facelift"),
];
