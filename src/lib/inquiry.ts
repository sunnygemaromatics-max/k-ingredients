export const inquiryTypes = ["Sample", "COA", "Custom Synthesis", "Commercial Quote"] as const;
export type InquiryType = (typeof inquiryTypes)[number];

export function resolveInquiryType(value?: string): InquiryType {
  return inquiryTypes.find((type) => type.toLowerCase() === value?.trim().toLowerCase()) ?? "Sample";
}

export function formatInquiryProduct(product = "", cas = ""): string {
  if (!product) return cas ? `CAS: ${cas}` : "";
  return `${product}${cas ? ` (CAS: ${cas})` : ""}`;
}

export function coaInquirySearch(product: { name: string; cas: string }) {
  return { product: product.name, cas: product.cas, type: "COA" };
}

export function validateInquirySearch(search: Record<string, unknown>): { product?: string; cas?: string; type?: string } {
  return {
    product: typeof search["product"] === "string" ? search["product"] : "",
    cas: typeof search["cas"] === "string" ? search["cas"] : "",
    type: typeof search["type"] === "string" ? search["type"] : "Sample",
  };
}