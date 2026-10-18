import { describe, expect, it } from "vitest";
import { productGallery, products, type Product } from "../data/store";

describe("DRAUX Chapter 001 concepts", () => {
  it("opens on branded front artwork, then shows the illustrated back", () => {
    for (const product of products) {
      const slides = productGallery(product, product.colors[0].name);
      expect(slides[0]).toMatchObject({ id: "front", kind: "image", src: product.packshot });
      const duo = slides.find(slide => slide.id === "duo");
      expect(duo?.kind).toBe("duo");
      if (duo?.kind === "duo") {
        expect(duo.secondary).toBe(product.colors[0].conceptBack);
        expect(duo.secondaryLabel).toBe("COSTAS · CONCEITO");
      }
      expect(slides.some(slide => slide.id === "concept-back")).toBe(true);
      expect(slides.some(slide => slide.id === "model")).toBe(false);
      expect(slides.some(slide => slide.id === "video")).toBe(false);
    }
  });
  it("shows a physical back view only if a real photograph becomes available", () => {
    const product: Product = {
      ...products[0],
      colors: [{ ...products[0].colors[0], back: "/media/essential-real-back.webp" }],
    };
    const slides = productGallery(product, "Preto washed");
    const duo = slides.find(slide => slide.kind === "duo");
    expect(duo?.kind).toBe("duo");
    if (duo?.kind === "duo") {
      expect(duo.secondary).toBe("/media/essential-real-back.webp");
      expect(duo.secondaryLabel).toBe("VERSO");
    }
    expect(slides.some(slide => slide.id === "back")).toBe(true);
  });
});
