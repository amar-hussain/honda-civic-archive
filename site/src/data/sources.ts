import { readFileSync } from "node:fs";
import { join } from "node:path";
import type { CatalogueSource } from "../lib/catalogue.ts";

export const sourceIds = {
	saloon1995To1999:
		"uk-civic-saloon-1995-1999",
	fiveDoor1995To1996:
		"uk-civic-5dr-1995-1996",
	fiveDoor1996:
		"uk-civic-5dr-1996",
	fiveDoor1997To1999:
		"uk-civic-5dr-1997-1999",
	fiveDoor1999To2000:
		"uk-civic-5dr-1999-2000",
	aerodeck1998To1999:
		"uk-civic-aerodeck-1998-1999",
	aerodeck1999To2000:
		"uk-civic-aerodeck-1999-2000",
	coupe1995To1998:
		"uk-civic-coupe-1995-1998",
	coupe1998To1999:
		"uk-civic-coupe-1998-1999",
	threeDoor1999To2001:
		"uk-civic-3dr-1999-2001",
	priceList1999:
		"uk-honda-price-list-1999",
	typeR2001:
		"uk-civic-type-r-2001",
} as const;

const archiveSources = JSON.parse(
	readFileSync(
		join(process.cwd(), "src/data/uk-civic-source-manifest.json"),
		"utf8",
	),
) as CatalogueSource[];

export const catalogueSources: CatalogueSource[] = [
	{
		id: sourceIds.saloon1995To1999,
		kind: "brochure",
		status: "listing-lead",
		market: "UK",
		document:
			"Honda Civic 4-dr Saloon 1995-1999 UK Market Sales Brochure 1.5 LSi & 1.6 VTi",
		url:
			"https://picclick.co.uk/Honda-Civic-Saloon-1995-1999-UK-Market-Sales-Brochure-176330978195.html",
		archiveId: null,
		captureDate: null,
		page: null,
		rightsStatus: "permission-required",
		notes: [
			"Commercial listing for an original UK-market brochure.",
			"CARM 0030, dated November 1995, 28 pages.",
			"Document not acquired; rights not assessed.",
		],
	},
	{
		id: sourceIds.fiveDoor1995To1996,
		kind: "brochure",
		status: "listing-lead",
		market: "UK",
		document:
			"Honda Civic 5-dr 1995-1996 UK Market Sales Brochure 1.4i 1.5i VTEC-E 1.6i LS SR",
		url:
			"https://picclick.co.uk/Honda-Civic-5-dr-1995-1996-UK-Market-Sales-Brochure-177837205048.html",
		archiveId: null,
		captureDate: null,
		page: null,
		rightsStatus: "permission-required",
		notes: [
			"Commercial listing for an original UK-market brochure.",
			"CARM 0023/3.95/60K, dated March 1995, 36 pages.",
			"Document not acquired; rights not assessed.",
		],
	},
	{
		id: sourceIds.fiveDoor1996,
		kind: "brochure",
		status: "listing-lead",
		market: "UK",
		document:
			"Honda Civic 5-dr 1996 UK Market Sales Brochure 1.6 SR, 1.6 LS, 1.5 VTEC-E & 1.4i",
		url:
			"https://picclick.co.uk/Honda-Civic-5-dr-1996-UK-Market-Sales-Brochure-187251106040.html",
		archiveId: null,
		captureDate: null,
		page: null,
		rightsStatus: "permission-required",
		notes: [
			"Commercial listing for an original UK-market brochure.",
			"CARM 0038, dated January 1996, 36 pages.",
			"Document not acquired; rights not assessed.",
		],
	},
	{
		id: sourceIds.fiveDoor1997To1999,
		kind: "brochure",
		status: "listing-lead",
		market: "UK",
		document:
			"Honda Civic 5-dr 1997-1999 UK Market Sales Brochure VTi, ES, LS, TD, 1.5i, 1.4i",
		url:
			"https://picclick.co.uk/Honda-Civic-5-dr-1997-1999-UK-Market-Sales-Brochure-188644994937.html",
		archiveId: null,
		captureDate: null,
		page: null,
		rightsStatus: "permission-required",
		notes: [
			"Commercial listing for an original UK-market brochure.",
			"CARM 0038, dated March 1998, 24 pages.",
			"Document not acquired; rights not assessed.",
		],
	},
	{
		id: sourceIds.fiveDoor1999To2000,
		kind: "brochure",
		status: "listing-lead",
		market: "UK",
		document:
			"Honda Civic 5-dr 1999-2000 UK Market Sales Brochure 1.4i 1.5 VTEC 1.6i VTEC 1.8",
		url:
			"https://picclick.co.uk/Honda-Civic-5-dr-1999-2000-UK-Market-Sales-Brochure-187597027396.html",
		archiveId: null,
		captureDate: null,
		page: null,
		rightsStatus: "permission-required",
		notes: [
			"Commercial listing for an original UK-market brochure.",
			"CARM 0038, dated June 2000, 40 pages.",
			"Document not acquired; rights not assessed.",
		],
	},
	{
		id: sourceIds.aerodeck1998To1999,
		kind: "brochure",
		status: "listing-lead",
		market: "UK",
		document:
			"Honda Civic Aerodeck 1998-1999 UK Market Sales Brochure 1.5 LS 1.6 LS ES 1.8 VTi",
		url:
			"https://picclick.co.uk/Honda-Civic-Aerodeck-1998-1999-UK-Market-Sales-Brochure-187594262812.html",
		archiveId: null,
		captureDate: null,
		page: null,
		rightsStatus: "permission-required",
		notes: [
			"Commercial listing for an original UK-market brochure.",
			"CARM 0054, dated March 1998, 32 pages.",
			"Document not acquired; rights not assessed.",
		],
	},
	{
		id: sourceIds.aerodeck1999To2000,
		kind: "brochure",
		status: "listing-lead",
		market: "UK",
		document:
			"Honda Civic Aerodeck 1999-2000 UK Market Sales Brochure 1.6 LS, 1.6i ES, 1.8 VTi",
		url:
			"https://picclick.co.uk/Honda-Civic-Aerodeck-1999-2000-UK-Market-Sales-Brochure-177439090493.html",
		archiveId: null,
		captureDate: null,
		page: null,
		rightsStatus: "permission-required",
		notes: [
			"Commercial listing for an original UK-market brochure.",
			"Exact publication date and page count pending inspection.",
			"Document not acquired; rights not assessed.",
		],
	},
	{
		id: sourceIds.coupe1995To1998,
		kind: "brochure",
		status: "listing-lead",
		market: "UK",
		document:
			"Honda Civic Coupe 1995-1998 UK Market Sales Brochure 1.6i LS & 1.6i SR",
		url:
			"https://picclick.co.uk/Honda-Civic-Coupe-1995-1998-UK-Market-Sales-Brochure-187032541730.html",
		archiveId: null,
		captureDate: null,
		page: null,
		rightsStatus: "permission-required",
		notes: [
			"Commercial listing for an original UK-market brochure.",
			"Exact publication date and page count pending inspection.",
			"Document not acquired; rights not assessed.",
		],
	},
	{
		id: sourceIds.coupe1998To1999,
		kind: "brochure",
		status: "listing-lead",
		market: "UK",
		document:
			"Honda Civic Coupe 1998-1999 UK Market Sales Brochure 1.6i LS & SR",
		url:
			"https://picclick.co.uk/Honda-Civic-Coupe-1998-1999-UK-Market-Sales-Brochure-177438630348.html",
		archiveId: null,
		captureDate: null,
		page: null,
		rightsStatus: "permission-required",
		notes: [
			"Commercial listing for an original UK-market brochure.",
			"Exact publication date and page count pending inspection.",
			"Document not acquired; rights not assessed.",
		],
	},
	{
		id: sourceIds.threeDoor1999To2001,
		kind: "brochure",
		status: "listing-lead",
		market: "UK",
		document:
			"Honda Civic 3-dr 1999-2001 UK Market Sales Brochure 1.4i SE, Sport & 1.6 VTi",
		url:
			"https://picclick.co.uk/Honda-Civic-3-dr-1999-2001-UK-Market-Sales-Brochure-840188199143.html",
		archiveId: null,
		captureDate: null,
		page: null,
		rightsStatus: "permission-required",
		notes: [
			"Commercial listing for an original UK-market brochure.",
			"Exact publication date and page count pending inspection.",
			"Document not acquired; rights not assessed.",
		],
	},
	{
		id: sourceIds.priceList1999,
		kind: "price-list",
		status: "listing-lead",
		market: "UK",
		document:
			"Honda Price List Brochure 1999 NSX S2000 Integra Type R Prelude Civic VTI Jordan",
		url:
			"https://picclick.co.uk/Honda-Price-List-Brochure-1999-NSX-S2000-Integra-127631078805.html",
		archiveId: null,
		captureDate: null,
		page: null,
		rightsStatus: "permission-required",
		notes: [
			"Commercial listing for a 1999 Honda price list.",
			"The listing indicates that the Civic VTi is included.",
			"Document not acquired; rights not assessed.",
		],
	},
	{
		id: sourceIds.typeR2001,
		kind: "brochure",
		status: "document-found",
		market: "UK",
		document: "Honda Civic Type R 2001 UK Brochure",
		url:
			"https://autocatalogarchive.com/wp-content/uploads/2016/09/Honda-Civic-Type-R-2001-UK.pdf",
		archiveId: null,
		captureDate: null,
		page: null,
		rightsStatus: "permission-required",
		notes: [
			"Direct PDF found on Auto Catalog Archive.",
			"Downloaded and inspected; the document contains 8 pages.",
			"UK brochure content confirmed from the cover and UK dealer details.",
			"Rights and licence remain to be assessed before publication.",
		],
	},
	...archiveSources,
];

export function getSourceById(id: string): CatalogueSource | undefined {
	return catalogueSources.find((source) => source.id === id);
}
