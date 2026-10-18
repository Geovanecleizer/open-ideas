import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";

const read = (file: string) => readFileSync(file, "utf8");

describe("DRAUX editorial interactions", () => {
  it("offers an accessible, focus-managed editorial menu", () => {
    const menu = read("src/components/editorial-menu.tsx");
    const header = read("src/components/storefront.tsx");
    expect(menu).toContain('aria-modal="true"');
    expect(menu).toContain('event.key === "Escape"');
    expect(menu).toContain('event.key !== "Tab"');
    expect(menu).toContain('document.body.style.overflow = previousOverflow');
    expect(header).toContain('aria-controls="draux-editorial-menu"');
  });
  it("keeps preview interactions honest and motion optional", () => {
    const header = read("src/components/storefront.tsx");
    const home = read("src/routes/index.tsx");
    const css = read("src/styles.css");
    expect(header).toContain('event.pointerType === "mouse"');
    expect(header).toContain('aria-pressed={color === item.name}');
    expect(home).toContain('prefers-reduced-motion: reduce');
    expect(home).toContain('IntersectionObserver');
    expect(css).toContain('.draux-reveal-visible');
    expect(css).toContain('.bag-button .bag-count');
    expect(css).toContain('.hero::after { content: "D"; }');
    expect(css).toContain('@media (prefers-reduced-motion: reduce)');
  });
});
