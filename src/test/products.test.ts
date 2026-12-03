import { describe, expect, it } from "vitest";
import { categories, filterProducts, products, resolveCategory } from "@/lib/products";

describe("product catalog", () => {
  it.each(categories)("pre-selects the $id pillar from its category slug", (category) => {
    expect(resolveCategory(category.id)).toBe(category.id);
    expect(filterProducts(products, resolveCategory(category.id), "").every((product) => product.category === category.id)).toBe(true);
  });
  it("defaults an unknown category to all products", () => {
    expect(resolveCategory("unknown")).toBe("all");
  });
  it("lists 30 products across the four families", () => {
    expect(products).toHaveLength(30);
    expect(products.filter((p) => p.category === "clove")).toHaveLength(14);
    expect(products.filter((p) => p.category === "cooling")).toHaveLength(6);
    expect(products.filter((p) => p.category === "citral")).toHaveLength(4);
    expect(products.filter((p) => p.category === "phenol")).toHaveLength(6);
  });
  it("searches by CAS, FEMA and name", () => {
    expect(filterProducts(products, "all", "97-53-0")).toHaveLength(2);
    expect(filterProducts(products, "all", "3389")[0]?.name).toBe("Safranal");
    expect(filterProducts(products, "cooling", "ws-2")).toHaveLength(1);
  });
});
