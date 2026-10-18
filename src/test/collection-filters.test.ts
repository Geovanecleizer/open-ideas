import { describe, expect, it } from "vitest";
import { products, filteredCollectionProducts, resolveProductColor } from "../data/store";

describe("DRAUX masculine collection filters", () => {
  it("exposes only the masculine preview catalog", () => {
    expect(products).toHaveLength(4);
    expect(products.every((product) => product.audience === "homem")).toBe(true);
    expect(products.some((product) => product.slug.includes("relaxed"))).toBe(false);
  });

  it("deduplicates the sand variation", () => {
    const cards = filteredCollectionProducts("homem", "Areia", "todos", "featured");
    expect(cards).toHaveLength(1);
    expect(resolveProductColor(cards[0]!, "Areia").resolved.slug).toBe("camiseta-core-areia");
  });

  it("shows only the Core off-white concept in the off-white filter", () => {
    const cards = filteredCollectionProducts("homem", "Off-white", "todos", "featured");
    expect(cards).toHaveLength(1);
    expect(resolveProductColor(cards[0]!, "Off-white").resolved.slug).toBe("camiseta-core-offwhite");
  });

  it("keeps size and price sorting for the masculine assortment", () => {
    const all = filteredCollectionProducts("homem", "todas", "todos", "featured");
    const ascending = filteredCollectionProducts("homem", "todas", "todos", "price-asc");
    const unavailable = filteredCollectionProducts("homem", "Areia", "XGG", "featured");
    expect(all).toHaveLength(4);
    expect(ascending.map((product) => product.price)).toEqual([149, 149, 149, 149]);
    expect(unavailable).toHaveLength(0);
  });
});
