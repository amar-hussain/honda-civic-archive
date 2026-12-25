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

export type ImageStatus =
	| "missing"
	| "source-found"
	| "processed"
	| "reconstructed";

export interface CatalogueSource {
	document: string;
	url: string | null;
	archiveId: string | null;
	captureDate: string | null;
	page: number | null;
	rightsStatus: RightsStatus;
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
	source: CatalogueSource;
	verificationStatus: VerificationStatus;
	imageStatus: ImageStatus;
	notes: string[];
}

export interface ValidationIssue {
	recordId: string;
	message: string;
}

export function validateCatalogue(records: CatalogueRecord[]): ValidationIssue[] {
	const issues: ValidationIssue[] = [];
	const ids = new Set<string>();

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

		if (
			record.verificationStatus === "verified" &&
			record.source.url === null &&
			record.source.archiveId === null
		) {
			issues.push({
				recordId: record.id,
				message: "Verified records require a source URL or archive id",
			});
		}

		if (
			record.verificationStatus === "verified" &&
			record.source.rightsStatus === "not-assessed"
		) {
			issues.push({
				recordId: record.id,
				message: "Verified records require an assessed rights status",
			});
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

export function formatVerificationStatus(status: VerificationStatus): string {
	const labels: Record<VerificationStatus, string> = {
		unverified: "Unverified",
		"source-found": "Source found",
		verified: "Verified",
		"needs-review": "Needs review",
	};
	return labels[status];
}
