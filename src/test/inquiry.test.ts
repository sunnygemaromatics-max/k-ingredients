import { describe, expect, it } from "vitest";
import { coaInquirySearch, formatInquiryProduct, inquiryTypes, resolveInquiryType, validateInquirySearch } from "@/lib/inquiry";

describe("product contact pre-fill", () => {
  it("links the product name, CAS and COA request without losing punctuation", () => {
    expect(coaInquirySearch({ name: "EUGENOL 99.5%", cas: "97-53-0" })).toEqual({ product: "EUGENOL 99.5%", cas: "97-53-0", type: "COA" });
  });
  it("combines the product and CAS using the requested format", () => {
    expect(formatInquiryProduct("EUGENOL 99.5%", "97-53-0")).toBe("EUGENOL 99.5% (CAS: 97-53-0)");
  });
  it.each(inquiryTypes)("selects %s from contact parameters", (type) => {
    expect(resolveInquiryType(type)).toBe(type);
  });
  it("defaults an unsupported inquiry type to Sample", () => {
    expect(resolveInquiryType("invalid")).toBe("Sample");
  });
  it("ignores non-string query parameters", () => {
    expect(validateInquirySearch({ product: 1, cas: {}, type: false })).toEqual({ product: "", cas: "", type: "Sample" });
  });
});