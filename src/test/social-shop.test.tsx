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

describe("DRAUX editorial social preview", () => {
  it("uses only the masculine Core catalog and labels the preview honestly", () => {
    const { container } = render(<SocialShopSection />);
    expect(screen.getByRole("heading", { name: /Do feed ao detalhe/i })).toBeInTheDocument();
    expect(container.querySelector(".social-revamp-film video")).toHaveAttribute("src", "/media/product-core-black.mp4");
    expect(container.querySelector(".social-revamp-post-visual img")).toHaveAttribute("src", "/media/packshot-core-black.webp");
    expect(screen.getByRole("link", { name: /Ver no site/i })).toHaveAttribute("href", "/produto/camiseta-core-preto");
    expect(screen.getByRole("link", { name: /Comprar agora/i })).toHaveAttribute("href", "/produto/camiseta-core-preto");
    expect(screen.getByText(/não uma publicação nem um anúncio ativo/i)).toBeInTheDocument();
    expect(container.querySelector(".social-revamp-catalog")).toBeInTheDocument();
  });

  it("switches all editorial panels to the masculine sand color", () => {
    const { container } = render(<SocialShopSection />);
    fireEvent.click(screen.getByRole("button", { name: "Próximo look" }));
    expect(container.querySelector(".social-revamp-film video")).toHaveAttribute("src", "/media/product-core-sand.mp4");
    expect(container.querySelector(".social-revamp-catalog-visual img")).toHaveAttribute("src", "/media/packshot-core-sand.webp");
    expect(screen.getByRole("link", { name: /Comprar agora/i })).toHaveAttribute("href", "/produto/camiseta-core-areia");
  });

  it("shares the correct product link without fabricating social engagement", async () => {
    const share = vi.fn().mockResolvedValue(undefined);
    Object.defineProperty(navigator, "share", { configurable: true, value: share });
    try {
      render(<SocialShopSection />);
      fireEvent.click(screen.getByRole("button", { name: "Compartilhar link da peça" }));
      await waitFor(() => expect(share).toHaveBeenCalledOnce());
      expect(share.mock.calls[0]?.[0]?.url).toContain("/produto/camiseta-core-preto");
    } finally {
      Object.defineProperty(navigator, "share", { configurable: true, value: undefined });
    }
  });
});

describe("DRAUX restored home", () => {
  it("restores the old layout with a single masculine Essentials shelf", () => {
    const source = readFileSync("src/routes/index.tsx", "utf8");
    const looks = source.slice(source.indexOf("const menLooks"), source.indexOf("function CollectionShelf"));
    expect(looks.match(/product: products\\[/g)).toHaveLength(4);
    expect(source).toContain('title="Essentials"');
    expect(source).not.toContain('title="Mulher"');
    expect(source).toContain("<CollectionInterlude />");
    expect(source).toContain("<SocialShopSection />");
    expect(source).toContain("<LookPointSection />");
    expect(source).toContain("<StreetLookbook />");
  });

  it("keeps the newest video with a working fallback", () => {
    const home = readFileSync("src/routes/index.tsx", "utf8");
    const store = readFileSync("src/data/store.ts", "utf8");
    expect(home).toContain('className="hero-cinema-video"');
    expect(home).toContain("src={videoSrc}");
    expect(home).toContain("autoPlay");
    expect(home).toContain("muted");
    expect(home).toContain("loop");
    expect(home).toContain("playsInline");
    expect(store).toContain("/media/hero-ruvor-otimizado.mp4");
    expect(home).toContain("/media/hero-motion.mp4");
    const css = readFileSync("src/styles.css", "utf8");
    expect(css).toContain("grid-template-columns: repeat(4, minmax(0, 1fr));");
  });

  it("preserves Point navigation for the masculine Core selection", () => {
    render(<LookPointSection />);
    fireEvent.click(screen.getByRole("button", { name: "Point: selecionar camiseta off-white" }));
    expect(screen.getByRole("link", { name: /Ver peça do Point/ })).toHaveAttribute("href", "/produto/camiseta-core-offwhite");
  });
});
