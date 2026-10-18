import { describe, expect, it } from "vitest";
import { productGallery, products, resolveProductColor, type Product } from "../data/store";

describe("DRAUX product media", () => {
  it("opens every product on a clean isolated front packshot", () => {
    for (const product of products) {
      const slides = productGallery(product, product.colors[0].name);
      expect(slides[0]).toMatchObject({
        id: "front",
        kind: "image",
        src: product.packshot,
      });
      const duo = slides.find((slide) => slide.id === "duo");
      expect(duo?.kind).toBe("duo");
      if (duo?.kind === "duo") {
        expect(duo.secondary).toBe(product.colors[0].image);
        expect(duo.secondaryLabel).toBe("NO CORPO");
      }
      expect(slides.some((slide) => slide.id === "back")).toBe(false);
      expect(slides.some((slide) => slide.id === "model")).toBe(true);
      expect(slides.some((slide) => slide.id === "video")).toBe(Boolean(product.colors[0].video || product.video));
      const hasConcept = product.colors[0].conceptBack || product.colors[0].conceptSide;
      if (hasConcept) {
        expect(slides.some((slide) => slide.id === "concept-back")).toBe(true);
        expect(slides.some((slide) => slide.id === "concept-side")).toBe(true);
      }
    }
  });

  it("resolves sibling color variants to the correct packshot and video", () => {
    const { resolved, color } = resolveProductColor(products[0], "Areia");
    expect(resolved.id).toBe("rv-002");
    expect(color.video).toBe("/media/product-core-sand.mp4");
    const slides = productGallery(products[0], "Areia");
    expect(slides[0]).toMatchObject({ id: "front", src: "/media/packshot-core-sand.webp" });
    const duo = slides.find((slide) => slide.id === "duo");
    expect(duo?.kind).toBe("duo");
    if (duo?.kind === "duo") {
      expect(duo.front).toBe("/media/packshot-core-sand.webp");
      expect(duo.secondaryLabel).toBe("NO CORPO");
    }
  });

  it("shows a real back panel only after an actual back image is configured", () => {
    const product: Product = {
      ...products[0],
      colors: [
        { ...products[0].colors[0], back: "/media/core-black-back.webp" },
        products[0].colors[1]!,
      ],
    };
    const slides = productGallery(product, "Preto washed");
    expect(slides[0]).toMatchObject({ id: "front", src: "/media/packshot-core-black.webp" });
    const duo = slides.find((slide) => slide.id === "duo");
    expect(duo?.kind).toBe("duo");
    if (duo?.kind === "duo") {
      expect(duo.secondary).toBe("/media/core-black-back.webp");
      expect(duo.secondaryLabel).toBe("VERSO");
    }
    expect(slides.some((slide) => slide.id === "back")).toBe(true);
  });
});
