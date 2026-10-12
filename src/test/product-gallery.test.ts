import { describe, expect, it } from "vitest";
import { productGallery, products, resolveProductColor, type Product } from "../data/store";

describe("RUVOR product media", () => {
  it("opens every product with a two-view showcase using only available photos", () => {
    for (const product of products) {
      const slides = productGallery(product, product.colors[0].name);
      const first = slides[0];
      expect(first?.kind).toBe("duo");
      if (first?.kind !== "duo") continue;
      expect(first.front).toBe(product.packshot);
      expect(first.secondary).toBe(product.colors[0].image);
      expect(first.secondaryLabel).toBe("NO CORPO");
      expect(slides.some((slide) => slide.id === "back")).toBe(false);
      expect(slides.some((slide) => slide.id === "front")).toBe(true);
      expect(slides.some((slide) => slide.id === "model")).toBe(true);
      expect(slides.some((slide) => slide.id === "video")).toBe(true);
    }
  });

  it("resolves sibling color variants to the correct packshot and video", () => {
    const { resolved, color } = resolveProductColor(products[0], "Areia");
    expect(resolved.id).toBe("rv-002");
    expect(color.video).toBe("/media/product-core-sand.mp4");
    const first = productGallery(products[0], "Areia")[0];
    expect(first?.kind).toBe("duo");
    if (first?.kind === "duo") {
      expect(first.front).toBe("/media/packshot-core-sand.webp");
      expect(first.secondaryLabel).toBe("NO CORPO");
    }
  });

  it("shows a real back panel only after an actual back image is configured", () => {
    const product: Product = {
      ...products[0],
      colors: [
        { ...products[0].colors[0], back: "/media/core-black-back.webp" },
        products[0].colors[1],
      ],
    };
    const slides = productGallery(product, "Preto washed");
    expect(slides[0]?.kind).toBe("duo");
    if (slides[0]?.kind === "duo") {
      expect(slides[0].secondary).toBe("/media/core-black-back.webp");
      expect(slides[0].secondaryLabel).toBe("VERSO");
    }
    expect(slides.some((slide) => slide.id === "back")).toBe(true);
  });
});
