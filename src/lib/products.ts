export type CategoryId = "clove" | "cooling" | "citral" | "phenol";

export interface Product {
  name: string;
  cas: string;
  fema: string;
  source: string;
  category: CategoryId;
}

export const categories: { id: CategoryId; name: string; short: string; blurb: string }[] = [
  { id: "clove", name: "Clove Oils & Derivatives", short: "Clove", blurb: "Clove leaf and bud oils, eugenol grades and a broad family of eugenol and caryophyllene derivatives from Syzygium aromaticum." },
  { id: "cooling", name: "Cooling Agents & Derivatives", short: "Cooling", blurb: "WS-series cooling agents, menthyl lactate and synthetic L-menthol for flavour, oral care and personal care applications." },
  { id: "citral", name: "Citral Derivatives", short: "Citral", blurb: "Safranal and rose ketones — damascones and damascenone — built on citral chemistry." },
  { id: "phenol", name: "Phenol Derivatives", short: "Phenol", blurb: "Anisole, anethole, guaiacol, MEHQ, 4-MAP and BHA for aroma, flavour and industrial use." },
];

export function resolveCategory(value?: string): CategoryId | "all" {
  return categories.find((category) => category.id === value)?.id ?? "all";
}

const clove = "Syzygium aromaticum (Myrtaceae)";

export const products: Product[] = [
  { name: "CLOVE LEAF OIL RECT. 85%", cas: "8000-34-8", fema: "2325", source: clove, category: "clove" },
  { name: "CLOVE BUD OIL", cas: "8000-34-8", fema: "2323", source: clove, category: "clove" },
  { name: "EUGENOL 99%", cas: "97-53-0", fema: "2467", source: clove, category: "clove" },
  { name: "EUGENOL 99.5%", cas: "97-53-0", fema: "2467", source: clove, category: "clove" },
  { name: "EUGENOL ACETATE", cas: "93-28-7", fema: "2469", source: clove, category: "clove" },
  { name: "ISO EUGENOL ACETATE", cas: "93-29-8", fema: "2470", source: clove, category: "clove" },
  { name: "ISO EUGENOL", cas: "97-54-1", fema: "2468", source: clove, category: "clove" },
  { name: "METHYL EUGENOL", cas: "93-15-2", fema: "2475", source: clove, category: "clove" },
  { name: "METHYL ISO EUGENOL", cas: "93-16-3", fema: "2476", source: clove, category: "clove" },
  { name: "DIHYDRO EUGENOL", cas: "2785-87-7", fema: "3598", source: clove, category: "clove" },
  { name: "β-CARYOPHYLLENE 98% / CLOVE TERPENES", cas: "87-44-5", fema: "2252", source: clove, category: "clove" },
  { name: "β-CARYOPHYLLENE ACETATE", cas: "57082-24-3", fema: "—", source: clove, category: "clove" },
  { name: "CLOVE OIL PG", cas: "87-44-5", fema: "2252", source: clove, category: "clove" },
  { name: "BENZYL ISO EUGENOL", cas: "57082-24-3", fema: "—", source: clove, category: "clove" },
  { name: "WS-03", cas: "39711-79-0", fema: "3455", source: "Synthetic", category: "cooling" },
  { name: "WS-23", cas: "39711-79-0", fema: "3804", source: "Synthetic", category: "cooling" },
  { name: "WS-05", cas: "68489-14-5", fema: "4309", source: "Synthetic", category: "cooling" },
  { name: "MENTHYL LACTATE", cas: "59259-38-0", fema: "3748", source: "Synthetic / Menthol-derived", category: "cooling" },
  { name: "WS-12", cas: "68489-09-8", fema: "4681", source: "Synthetic", category: "cooling" },
  { name: "L-MENTHOL SYNTHETIC", cas: "2216-51-5", fema: "2655", source: "Synthetic (not botanical-derived)", category: "cooling" },
  { name: "Safranal", cas: "116-26-7", fema: "3389", source: "*Crocus sativus* L. — saffron", category: "citral" },
  { name: "Alpha-Damascone", cas: "24720-09-0", fema: "4088", source: "*Rosa damascena* — Damask rose", category: "citral" },
  { name: "Beta-Damascone", cas: "23726-91-2", fema: "3243", source: "*Rosa damascena* — Damask rose", category: "citral" },
  { name: "Total Damascenone", cas: "23696-85-7", fema: "3420", source: "*Rosa damascena* — Damask rose", category: "citral" },
  { name: "Anisole", cas: "100-66-3", fema: "2097", source: "Anise (*Pimpinella anisum*), fennel (*Foeniculum vulgare*) — related natural aromatic sources", category: "phenol" },
  { name: "Anethole (Synthetic)", cas: "4180-23-8", fema: "2086", source: "Synthetic origin; natural anethole occurs in anise, star anise (*Illicium verum*) and fennel", category: "phenol" },
  { name: "MEHQ (Monomethyl Ether of Hydroquinone)", cas: "150-76-5", fema: "—", source: "Licorice root (*Glycyrrhiza glabra*), sesame (*Sesamum indicum*) — reported natural occurrence", category: "phenol" },
  { name: "Guaiacol", cas: "90-05-1", fema: "2532", source: "Guaiac resin (*Guaiacum officinale*), wood smoke and certain essential oils", category: "phenol" },
  { name: "4-MAP (4-Methoxyacetophenone)", cas: "100-06-1", fema: "2005", source: "Cranberry (*Vaccinium oxycoccos*), guava (*Psidium guajava*), anise (*Pimpinella anisum*)", category: "phenol" },
  { name: "Butylated Hydroxyanisole (BHA)", cas: "25013-16-5", fema: "2183", source: "No botanical source; commercially produced synthetically", category: "phenol" },
];

// Clove sources are plain strings: italicise the binomial for display.
export function sourceMarkup(p: Product): string {
  return p.category === "clove" ? "*Syzygium aromaticum* (Myrtaceae)" : p.source;
}

export function filterProducts(list: Product[], cat: CategoryId | "all", query: string): Product[] {
  const q = query.trim().toLowerCase();
  return list.filter(
    (p) =>
      (cat === "all" || p.category === cat) &&
      (!q || p.name.toLowerCase().includes(q) || p.cas.includes(q) || p.fema.includes(q)),
  );
}

export const milestones = [
  { year: "1997", title: "The Group’s Beginnings", text: "Gem Aromatics is established, laying the foundation for its essential oils and aroma chemicals business." },
  { year: "2021", title: "Krystal Ingredients Is Incorporated", text: "Krystal Ingredients Private Limited is incorporated on 22 April 2021, marking a new phase in the group’s speciality ingredients strategy." },
  { year: "2024", title: "A Manufacturing Milestone", text: "The group records the first batch manufactured at its Dahej facility, advancing its speciality-manufacturing ambitions." },
  { year: "Dec 2025", title: "Commercial Production Begins", text: "Commercial production of WS-23 and WS-03 cooling agents, clove oil and eugenol commences on 11 December 2025." },
  { year: "Feb 2026", title: "The Portfolio Expands", text: "Commercial production of GEM Cool 5 and safranal commences on 26 February 2026, extending the group’s cooling-agent and aroma-ingredient portfolio." },
];
