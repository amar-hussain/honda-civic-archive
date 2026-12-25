export type VerificationStatus =
	| "unverified"
	| "source-found"
	| "verified"
	| "needs-review";

export type RightsStatus =
	| "unknown"
	| "public-domain"
	| "licensed"
	| "permission-required"
	| "not-assessed";

export type SourceKind = "brochure" | "price-list" | "press-pack";

export type SourceStatus =
	| "listing-lead"
	| "document-found"
	| "market-mismatch"
	| "verified";

export type SourceMarket = "UK" | "IE" | "unknown";

export type ImageStatus =
	| "missing"
	| "source-found"
	| "processed"
	| "reconstructed";

export interface CatalogueSource {
	id: string;
	kind: SourceKind;
	status: SourceStatus;
	market: SourceMarket;
	document: string;
	url: string | null;
	archiveId: string | null;
	captureDate: string | null;
	page: number | null;
	pageCount?: number | null;
	rightsStatus: RightsStatus;
	notes: string[];
}

export interface CatalogueRecord {
	id: string;
	market: "UK";
	model: "Honda Civic";
	generation: string;
	modelYear: number;
	faceliftStatus: "pre-facelift" | "facelift" | "unknown";
	bodyStyles: string[];
	trimCandidates: string[];
	engines: string[];
	gearboxes: string[];
	sourceIds: string[];
	verificationStatus: VerificationStatus;
	imageStatus: ImageStatus;
	notes: string[];
}

export interface ValidationIssue {
	recordId: string;
	message: string;
}

export function validateCatalogue(
	records: CatalogueRecord[],
	sources: CatalogueSource[] = [],
): ValidationIssue[] {
	const issues: ValidationIssue[] = [];
	const ids = new Set<string>();
	const sourceIds = new Set(sources.map((source) => source.id));

	for (const record of records) {
		if (ids.has(record.id)) {
			issues.push({
				recordId: record.id,
				message: "Duplicate record id",
			});
		}
		ids.add(record.id);

		if (record.market !== "UK") {
			issues.push({
				recordId: record.id,
				message: "Only UK-market records are supported in this milestone",
			});
		}

		if (record.modelYear < 1995) {
			issues.push({
				recordId: record.id,
				message: "Model year precedes the 1995 milestone",
			});
		}

		for (const sourceId of record.sourceIds) {
			if (!sourceIds.has(sourceId)) {
				issues.push({
					recordId: record.id,
					message: `Unknown source id: ${sourceId}`,
				});
			}
		}

		if (
			(record.verificationStatus === "source-found" ||
				record.verificationStatus === "verified") &&
			record.sourceIds.length === 0
		) {
			issues.push({
				recordId: record.id,
				message: "Source-backed records require a source id",
			});
		}

		if (record.verificationStatus === "verified") {
			const recordSources = sources.filter((source) =>
				record.sourceIds.includes(source.id),
			);

			if (
				recordSources.every(
					(source) => source.url === null && source.archiveId === null,
				)
			) {
				issues.push({
					recordId: record.id,
					message: "Verified records require a source URL or archive id",
				});
			}

			if (
				recordSources.every(
					(source) => source.rightsStatus === "not-assessed",
				)
			) {
				issues.push({
					recordId: record.id,
					message: "Verified records require an assessed rights status",
				});
			}
		}

		if (
			record.imageStatus === "reconstructed" &&
			record.verificationStatus !== "verified"
		) {
			issues.push({
				recordId: record.id,
				message: "Reconstructed images require a verified record",
			});
		}

	}

	return issues;
}

export function formatSourceStatus(status: SourceStatus): string {
	const labels: Record<SourceStatus, string> = {
		"listing-lead": "Listing lead",
		"document-found": "Document found",
		"market-mismatch": "Market mismatch",
		verified: "Verified",
	};
	return labels[status];
}

export function formatVerificationStatus(status: VerificationStatus): string {
	const labels: Record<VerificationStatus, string> = {
		unverified: "Unverified",
		"source-found": "Source found",
		verified: "Verified",
		"needs-review": "Needs review",
	};
	return labels[status];
}
