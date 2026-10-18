import { cleanup, fireEvent, render, screen, waitFor } from "@testing-library/react";
import type { ComponentProps } from "react";
import { readFileSync } from "node:fs";
import { afterEach, describe, expect, it, vi } from "vitest";
import { SocialShopSection } from "../components/social-shop";
import { LookPointSection } from "../components/look-point";

vi.mock("@tanstack/react-router", () => ({
  Link: ({ to, params, children, ...props }: ComponentProps<"a"> & { to: string; params?: { slug: string } }) => (
    <a href={to.replace("$slug", params?.slug ?? "")} {...props}>{children}</a>
  ),
}));
afterEach(() => { cleanup(); vi.restoreAllMocks(); });

describe("DRAUX concept social preview", () => {
  it("uses only the Essential concept and never fakes live social engagement", () => {
    const { container } = render(<SocialShopSection />);
    expect(container.querySelector(".social-revamp-film video")).toBeNull();
    expect(container.querySelector(".social-revamp-post-visual img")).toHaveAttribute("src", "/media/draux-essential-001-front-concept.svg");
    expect(screen.getByRole("link", { name: /Ver no site/ })).toHaveAttribute("href", "/produto/camiseta-essential-001");
    expect(screen.getByRole("link", { name: /Conhecer conceito/ })).toHaveAttribute("href", "/produto/camiseta-essential-001");
    expect(screen.getByText(/não uma publicação nem um anúncio ativo/i)).toBeInTheDocument();
  });
  it("switches to Signature 002 and its real illustration of the back", () => {
    const { container } = render(<SocialShopSection />);
    fireEvent.click(screen.getByRole("button", { name: "Próximo look" }));
    expect(container.querySelector(".social-revamp-catalog-visual img")).toHaveAttribute("src", "/media/draux-signature-002-front-concept.svg");
    fireEvent.click(screen.getByRole("button", { name: "Próxima imagem" }));
    expect(container.querySelector(".social-revamp-post-visual img")).toHaveAttribute("src", "/media/draux-signature-002-back-concept.svg");
    expect(screen.getByRole("link", { name: /Conhecer conceito/ })).toHaveAttribute("href", "/produto/camiseta-signature-002");
  });
  it("shares the Essential link without fabricating an external profile", async () => {
    const share = vi.fn().mockResolvedValue(undefined);
    Object.defineProperty(navigator, "share", { configurable: true, value: share });
    try {
      render(<SocialShopSection />);
      fireEvent.click(screen.getByRole("button", { name: "Compartilhar link da peça" }));
      await waitFor(() => expect(share).toHaveBeenCalledOnce());
      expect(share.mock.calls[0]?.[0]?.url).toContain("/produto/camiseta-essential-001");
    } finally {
      Object.defineProperty(navigator, "share", { configurable: true, value: undefined });
    }
  });
});

describe("DRAUX minimal Chapter 001 home", () => {
  it("shows two hero products without the inactive social mockup and Point widgets", () => {
    const source = readFileSync("src/routes/index.tsx", "utf8");
    expect(source).toContain("products.map(");
    expect(source).toContain('className="chapter-two-piece-grid"');
    expect(source).toContain("Duas peças.");
    expect(source).not.toContain("<SocialShopSection");
    expect(source).not.toContain("<LookPointSection");
    expect(source).not.toContain("<StreetLookbook");
  });
  it("preserves the hero video and its error fallback", () => {
    const source = readFileSync("src/routes/index.tsx", "utf8");
    expect(source).toContain('className="hero-cinema-video"');
    expect(source).toContain("src={videoSrc}");
    expect(source).toContain("/media/hero-motion.mp4");
    for (const prop of ["autoPlay", "muted", "loop", "playsInline"]) expect(source).toContain(prop);
  });
  it("keeps the legacy interactive Point internally consistent with the two pieces", () => {
    render(<LookPointSection />);
    fireEvent.click(screen.getByRole("button", { name: "Point: selecionar Signature 002" }));
    expect(screen.getByRole("link", { name: /Ver peça do Point/ })).toHaveAttribute("href", "/produto/camiseta-signature-002");
  });
});
