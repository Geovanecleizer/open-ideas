import { readFileSync, existsSync } from "node:fs";
import { describe, expect, it } from "vitest";

const read = (path: string) => readFileSync(path, "utf8");

describe("DRAUX visual identity", () => {
  it("ships font-independent vector artwork in both contrast variants", () => {
    for (const variant of ["dark", "light"] as const) {
      const wordmark = read(`public/brand/draux-wordmark-${variant}.svg`);
      const monogram = read(`public/brand/draux-monogram-${variant}.svg`);
      expect(wordmark).toContain("<title");
      expect(wordmark).toContain("DRAUX");
      expect(wordmark).toContain('viewBox="0 0 742 160"');
      expect(wordmark).not.toContain("<text");
      expect(monogram).toContain('viewBox="0 0 170 160"');
      expect(monogram).toContain("<path");
    }
    expect(existsSync("public/brand/draux-identity-board.svg")).toBe(true);
    expect(read("public/favicon.svg")).toContain("DRAUX");
  });

  it("uses the same logotype in the header, footer and institutional band", () => {
    const storefront = read("src/components/storefront.tsx");
    const home = read("src/routes/index.tsx");
    const about = read("src/routes/$page.tsx");
    expect(storefront).toContain("/brand/draux-wordmark-dark.svg");
    expect(storefront).toContain("/brand/draux-wordmark-light.svg");
    expect(home).toContain("DRAUX / CHAPTER 001");
    expect(home).toContain("Duas peças.");
    expect(about).toContain("/brand/draux-monogram-light.svg");
    expect(about).toContain("brand-identity-panel");
  });
});
