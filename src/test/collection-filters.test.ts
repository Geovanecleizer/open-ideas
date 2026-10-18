import { describe, expect, it } from "vitest";
import { products, filteredCollectionProducts, resolveProductColor } from "../data/store";

describe("DRAUX Chapter 001 catalog", () => {
  it("contains exactly two distinct masculine designs", () => {
    expect(products).toHaveLength(2);
    expect(products.map((p) => p.slug)).toEqual(["camiseta-essential-001", "camiseta-signature-002"]);
    expect(products.every((p) => p.audience === "homem")).toBe(true);
    expect(products.map((p) => p.colors[0].name)).toEqual(["Preto washed", "Chumbo washed"]);
  });
  it("filters within a model, never remapping Essential into Signature", () => {
    expect(filteredCollectionProducts("homem", "Preto washed", "todos", "featured").map(p => p.name)).toEqual(["DRAUX Essential 001"]);
    expect(filteredCollectionProducts("homem", "Chumbo washed", "todos", "featured").map(p => p.name)).toEqual(["DRAUX Signature 002"]);
    expect(filteredCollectionProducts("homem", "Areia", "todos", "featured")).toHaveLength(0);
    expect(resolveProductColor(products[0], "Chumbo washed").resolved.id).toBe(products[0].id);
  });
  it("preserves real size options for each concept while prices remain illustrative", () => {
    expect(filteredCollectionProducts("homem", "todas", "todos", "featured")).toHaveLength(2);
    expect(filteredCollectionProducts("homem", "todas", "GG", "featured")).toHaveLength(2);
    expect(filteredCollectionProducts("homem", "todas", "XGG", "featured")).toHaveLength(0);
    expect(products.every(p => p.price === 149 && p.details.includes("ilustrativ"))).toBe(true);
  });
});
