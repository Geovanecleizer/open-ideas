import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
describe("DRAUX mobile sticky purchase", () => {
  it("only appears once the primary purchase is past and hides at the footer", () => {
    const page = readFileSync("src/routes/produto/$slug.tsx", "utf8");
    expect(page).toContain("buyPanelPassed && !footerVisible");
    expect(page).toContain("setFooterVisible(Boolean(entry?.isIntersecting))");
    expect(page).toContain('aria-label="Selecionar tamanho para sacola"');
    expect(page).toContain("addItem(activeProduct.id, activeColor.name, selectedSize, 1)");
    expect(page).toContain("selectedSize={selectedSize}");
    expect(page).toContain("onSizeChange={(size)");
  });
});
