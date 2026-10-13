import { describe, expect, it } from "vitest";
import { filteredCollectionProducts, resolveProductColor } from "../data/store";

describe("Collection color and size filters", () => {
  it("shows only the sand variation once instead of two duplicated Core cards", () => {
    const cards = filteredCollectionProducts("homem", "Areia", "todos", "featured");
    expect(cards).toHaveLength(1);
    expect(resolveProductColor(cards[0]!, "Areia").resolved.slug).toBe("camiseta-core-areia");
  });

  it("shows each available silhouette once in the off-white filter", () => {
    const cards = filteredCollectionProducts("mulher", "Off-white", "todos", "featured");
    expect(cards).toHaveLength(2);
    expect(cards.map((product) => resolveProductColor(product, "Off-white").resolved.slug)).toEqual(
      ["camiseta-core-offwhite", "camiseta-relaxed-offwhite"],
    );
  });

  it("keeps separate cuts for women's black products", () => {
    const cards = filteredCollectionProducts("mulher", "Preto washed", "todos", "featured");
    expect(cards).toHaveLength(2);
    expect(
      cards.map((product) => resolveProductColor(product, "Preto washed").resolved.slug),
    ).toEqual(["camiseta-core-preto", "camiseta-relaxed-preto"]);
  });

  it("keeps correct size and price sorting when no color is selected", () => {
    const all = filteredCollectionProducts("mulher", "todas", "todos", "featured");
    const ascending = filteredCollectionProducts("mulher", "todas", "todos", "price-asc");
    const unavailable = filteredCollectionProducts("homem", "Areia", "XGG", "featured");
    expect(all).toHaveLength(6);
    expect(ascending.map((product) => product.price)).toEqual([139, 139, 149, 149, 149, 149]);
    expect(unavailable).toHaveLength(0);
  });
});
