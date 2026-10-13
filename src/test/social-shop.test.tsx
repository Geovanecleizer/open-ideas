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

afterEach(() => {
  cleanup();
  vi.restoreAllMocks();
});

describe("RUVOR Instagram-inspired preview", () => {
  it("uses the neutral RUVOR layout, real available footage and two product cards", () => {
    const { container } = render(<SocialShopSection />);
    expect(screen.getByRole("heading", { name: /Viu no feed/i })).toBeInTheDocument();
    expect(container.querySelector(".social-revamp-film video")).toHaveAttribute(
      "src", "/media/product-relaxed-offwhite.mp4",
    );
    expect(container.querySelector(".social-revamp-post")).toBeInTheDocument();
    expect(container.querySelector(".social-revamp-catalog")).toBeInTheDocument();
    expect(screen.getByRole("link", { name: /Ver no site/i })).toHaveAttribute(
      "href", "/produto/camiseta-relaxed-offwhite",
    );
    expect(screen.getByRole("link", { name: /Comprar agora/i })).toHaveAttribute(
      "href", "/produto/camiseta-relaxed-offwhite",
    );
    expect(container.querySelector(".social-revamp-post-visual img")).toHaveAttribute(
      "src", "/media/packshot-relaxed-offwhite.webp",
    );
    expect(container.querySelector(".social-revamp-catalog-visual img")).toHaveAttribute(
      "src", "/media/packshot-relaxed-offwhite.webp",
    );
    expect(screen.getByText(/não uma publicação nem um anúncio ativo/i)).toBeInTheDocument();
    expect(screen.queryByText("Sponsored")).not.toBeInTheDocument();
  });

  it("switches all three panels together, with functional image controls", () => {
    const { container } = render(<SocialShopSection />);
    fireEvent.click(screen.getByRole("button", { name: "Próxima imagem" }));
    expect(container.querySelector(".social-revamp-post-visual img")).toHaveAttribute(
      "src", "/media/catalog-bone-woman.webp",
    );
    fireEvent.click(screen.getByRole("button", { name: "Ver imagem 3" }));
    expect(container.querySelector(".social-revamp-post-visual img")).toHaveAttribute(
      "src", "/media/look-city.webp",
    );
    fireEvent.click(screen.getByRole("button", { name: "Próximo look" }));
    expect(container.querySelector(".social-revamp-film video")).toHaveAttribute(
      "src", "/media/product-core-black.mp4",
    );
    expect(container.querySelector(".social-revamp-catalog-visual img")).toHaveAttribute(
      "src", "/media/packshot-core-black.webp",
    );
    expect(screen.getByRole("link", { name: /Comprar agora/i })).toHaveAttribute(
      "href", "/produto/camiseta-core-preto",
    );
    fireEvent.click(screen.getByRole("button", { name: "Look anterior" }));
    expect(container.querySelector(".social-revamp-catalog-visual img")).toHaveAttribute(
      "src", "/media/packshot-relaxed-offwhite.webp",
    );
  });

  it("clearly identifies local-only actions and supports native sharing", async () => {
    const share = vi.fn().mockResolvedValue(undefined);
    Object.defineProperty(navigator, "share", { configurable: true, value: share });
    try {
      render(<SocialShopSection />);
      const like = screen.getByRole("button", { name: "Curtir prévia local" });
      fireEvent.click(like);
      expect(like).toHaveAttribute("aria-pressed", "true");
      fireEvent.click(screen.getByRole("button", { name: "Informações sobre comentários" }));
      expect(screen.getByRole("status")).toHaveTextContent("somente em publicações oficiais");
      fireEvent.click(screen.getByRole("button", { name: "Compartilhar link da peça" }));
      await waitFor(() => expect(share).toHaveBeenCalledOnce());
      expect(share.mock.calls[0]?.[0]?.url).toContain("/produto/camiseta-relaxed-offwhite");
    } finally {
      Object.defineProperty(navigator, "share", { configurable: true, value: undefined });
    }
  });
});

describe("RUVOR cinematic and gender-shelf Home", () => {
  it("renders two shelves with five preview looks each and a transition between them", () => {
    const source = readFileSync("src/routes/index.tsx", "utf8");
    const men = source.slice(source.indexOf("const menLooks"), source.indexOf("const womenLooks"));
    const women = source.slice(source.indexOf("const womenLooks"), source.indexOf("function CollectionShelf"));
    expect(men.match(/product: products\[/g)).toHaveLength(5);
    expect(women.match(/product: products\[/g)).toHaveLength(5);
    expect(source).toContain('title="Homem"');
    expect(source).toContain('title="Mulher"');
    expect(source.indexOf("<CollectionInterlude />")).toBeGreaterThan(source.indexOf('title="Homem"'));
    expect(source.indexOf("<CollectionInterlude />")).toBeLessThan(source.indexOf('title="Mulher"'));
    expect(source).toContain('aria-label={`Cinco looks da seleção ${title}`}');
  });

  it("uses video inside the Hero and removes the redundant RUVOR 001 video banner", () => {
    const source = readFileSync("src/routes/index.tsx", "utf8");
    expect(source).toContain('className="hero-cinema-video"');
    expect(source).toContain('src={shop.heroVideoDesktop}');
    expect(source).toContain("autoPlay");
    expect(source).toContain("playsInline");
    expect(source).toContain("muted");
    expect(source).toContain("loop");
    expect(source).not.toContain("<VideoCampaignBanner />");
    expect(source).not.toContain("<MovingEditorial />");
    expect(source).not.toContain("<BrandRibbon");
    expect(source).toContain("<LookPointSection />");
    expect(source).toContain("<StreetLookbook />");
  });

  it("shows a static institutional band without imaginary sponsors", () => {
    const source = readFileSync("src/routes/index.tsx", "utf8");
    expect(source).toContain("<CollaborationBand />");
    expect(source).toContain("COLABORAÇÕES ABERTAS");
    expect(source).not.toContain("Nike");
    expect(source).not.toContain("Adidas");
    const css = readFileSync("src/styles.css", "utf8");
    expect(css).toContain(".ruvor-collaboration-band");
    expect(css).toContain("grid-template-columns: repeat(5, minmax(0, 1fr));");
    expect(css).toContain(".social-revamp-grid");
    expect(css).toContain("grid-template-columns: minmax(0, 1.08fr) minmax(0, .86fr) minmax(0, 1fr);");
    expect(css).toContain(".social-shop.social-shop--revamp");
    expect(css).toContain("var(--ruvor-chalk)");
  });

  it("preserves interactive Point hotspots", () => {
    render(<LookPointSection />);
    fireEvent.click(screen.getByRole("button", { name: "Point: selecionar camiseta off-white" }));
    expect(screen.getByRole("link", { name: /Ver peça do Point/ })).toHaveAttribute(
      "href", "/produto/camiseta-relaxed-offwhite",
    );
  });
});
