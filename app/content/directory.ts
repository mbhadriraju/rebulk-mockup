import "server-only";
import snapshot from "./directory-snapshot.json";

export type DirectoryKind = "transload" | "rail";
export type Listing = {
  kind: DirectoryKind;
  path: string;
  name: string;
  city: string;
  region: string;
  country: "US" | "CA";
  tags: string[];
  source: string;
  railroads?: string[];
  modes?: string[];
  certifications?: string[];
  work?: string[];
  operator?: string;
  status?: string;
  verified?: boolean;
};

export const listings = snapshot as Listing[];

export const regionNames: Record<string, string> = {
  AB: "Alberta", AK: "Alaska", AL: "Alabama", AR: "Arkansas", BC: "British Columbia", CA: "California", CO: "Colorado",
  FL: "Florida", GA: "Georgia", IL: "Illinois", IN: "Indiana", KS: "Kansas", KY: "Kentucky", LA: "Louisiana",
  MA: "Massachusetts", MB: "Manitoba", MI: "Michigan", MO: "Missouri", NB: "New Brunswick", NC: "North Carolina",
  NJ: "New Jersey", NS: "Nova Scotia", NT: "Northwest Territories", NY: "New York", OH: "Ohio", ON: "Ontario",
  PA: "Pennsylvania", QC: "Quebec", SK: "Saskatchewan", TX: "Texas", WA: "Washington",
};
