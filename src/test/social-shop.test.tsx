import { cleanup, fireEvent, render, screen, waitFor } from "@testing-library/react";
import type { ComponentProps } from "react";
import { readFileSync } from "node:fs";
import { afterEach, describe, expect, it, vi } from "vitest";
import { SocialShopSection } from "../components/social-shop";
import { LookPointSection } from "../components/look-point";
import { BrandRibbon, VideoCampaignBanner } from "../components/home-editorial";

vi.mock("@tanstack/react-router", () => ({
  Link: ({
    to,
    params,
    children,
    ...props
  }: ComponentProps<"a"> & { to: string; params?: { slug: string } }) => (
    <a href={to.replace("$slug", params?.slug ?? "")} {...props}>
      {children}
    </a>
  ),
}));

afterEach(() => {
  cleanup();
  vi.restoreAllMocks();
});

describe("Instagram-style RUVOR shopping previews", () => {
  it("puts the RUVOR off-white product in both dark Instagram-inspired cards", () => {
    const { container } = render(<SocialShopSection />);
    expect(screen.getByRole("heading", { name: /Viu no feed/i })).toBeInTheDocument();
    expect(container.querySelector(".social-ig-post")).toBeInTheDocument();
    expect(container.querySelector(".social-ig-ad")).toBeInTheDocument();
    expect(container.querySelector(".social-ig-layout")).toHaveAttribute("data-look", "0");
    expect(container.querySelector(".social-ig-film")).toBeInTheDocument();
    expect(container.querySelector(".social-ig-film video")).toHaveAttribute(
      "src", "/media/product-relaxed-offwhite.mp4",
    );
    expect(screen.getByRole("link", { name: "Ver no site" })).toHaveAttribute(
      "href", "/produto/camiseta-relaxed-offwhite",
    );
    expect(screen.getByRole("link", { name: /Comprar agora/ })).toHaveAttribute(
      "href", "/produto/camiseta-relaxed-offwhite",
    );
    expect(container.querySelector(".social-ig-post-image img")).toHaveAttribute(
      "src", "/media/packshot-relaxed-offwhite.webp",
    );
    expect(container.querySelector(".social-ig-ad-visual img")).toHaveAttribute(
      "src", "/media/packshot-relaxed-offwhite.webp",
    );
    expect(screen.getByText(/NÃO PUBLICADO/)).toBeInTheDocument();
  });

  it("switches the shirt in both previews and navigates through real source images", () => {
    const { container } = render(<SocialShopSection />);
    fireEvent.click(screen.getByRole("button", { name: "Próxima imagem" }));
    expect(container.querySelector(".social-ig-post-image img")).toHaveAttribute(
      "src", "/media/catalog-bone-woman.webp",
    );
    fireEvent.click(screen.getByRole("button", { name: "Ver imagem 3" }));
    expect(container.querySelector(".social-ig-post-image img")).toHaveAttribute(
      "src", "/media/look-city.webp",
    );
    fireEvent.click(screen.getByRole("button", { name: "Próximo look" }));
    expect(container.querySelector(".social-ig-layout")).toHaveAttribute("data-look", "1");
    expect(container.querySelector(".social-ig-film video")).toHaveAttribute(
      "src", "/media/product-core-black.mp4",
    );
    expect(screen.getByRole("link", { name: /Comprar agora/ })).toHaveAttribute(
      "href", "/produto/camiseta-core-preto",
    );
    expect(container.querySelector(".social-ig-post-image img")).toHaveAttribute(
      "src", "/media/packshot-core-black.webp",
    );
    expect(container.querySelector(".social-ig-ad-visual img")).toHaveAttribute(
      "src", "/media/packshot-core-black.webp",
    );
    fireEvent.click(screen.getByRole("button", { name: "Look anterior" }));
    expect(container.querySelector(".social-ig-ad-visual img")).toHaveAttribute(
      "src", "/media/packshot-relaxed-offwhite.webp",
    );
  });

  it("uses local likes and bookmarks rather than pretending Instagram engagement", () => {
    render(<SocialShopSection />);
    const like = screen.getByRole("button", { name: "Curtir prévia" });
    const save = screen.getByRole("button", { name: "Salvar nesta prévia" });
    expect(like).toHaveAttribute("aria-pressed", "false");
    fireEvent.click(like);
    fireEvent.click(save);
    expect(like).toHaveAttribute("aria-pressed", "true");
    expect(save).toHaveAttribute("aria-pressed", "true");
    fireEvent.click(screen.getByRole("button", { name: "Sobre comentários" }));
    expect(screen.getByRole("status")).toHaveTextContent("modelo visual");
  });

  it("shares the selected product using the device-native share sheet", async () => {
    const share = vi.fn().mockResolvedValue(undefined);
    Object.defineProperty(navigator, "share", { configurable: true, value: share });
    try {
      render(<SocialShopSection />);
      fireEvent.click(screen.getByRole("button", { name: "Próximo look" }));
      fireEvent.click(screen.getByRole("button", { name: "Compartilhar link da peça" }));
      await waitFor(() => expect(share).toHaveBeenCalledTimes(1));
      expect(share.mock.calls[0]?.[0]?.url).toContain("/produto/camiseta-core-preto");
      expect(await screen.findByText("Link enviado para compartilhamento.")).toBeInTheDocument();
    } finally {
      Object.defineProperty(navigator, "share", { configurable: true, value: undefined });
    }
  });
});

describe("Point section and lighter Home", () => {
  it("keeps Point hotspots clickable for both looks", () => {
    render(<LookPointSection />);
    fireEvent.click(screen.getByRole("button", { name: "Point: selecionar camiseta off-white" }));
    expect(screen.getByRole("link", { name: /Ver peça do Point/ })).toHaveAttribute(
      "href", "/produto/camiseta-relaxed-offwhite",
    );
    fireEvent.click(screen.getByRole("button", { name: "Point: selecionar camiseta preta" }));
    expect(screen.getByRole("link", { name: /Ver peça do Point/ })).toHaveAttribute(
      "href", "/produto/camiseta-core-preto",
    );
  });

  it("moves the announcement above the logo and replaces the editorial with a video below the Hero", () => {
    const source = readFileSync("src/routes/index.tsx", "utf8");
    expect(source).not.toContain("<FeaturedCoreSection />");
    expect(source).toContain("<SocialShopSection />");
    expect(source).toContain("<LookPointSection />");
    expect(source).toContain("<VideoCampaignBanner />");
    expect(source).not.toContain("<MovingEditorial />");
    expect(source.indexOf("<VideoCampaignBanner />")).toBeLessThan(source.indexOf('id="colecao"'));
    const header = readFileSync("src/components/storefront.tsx", "utf8");
    expect(header.indexOf("<CampaignMarquee />")).toBeLessThan(header.indexOf('<header className="site-header">'));
    expect((header.match(/<CampaignMarquee \/>/g) ?? [])).toHaveLength(1);
    expect(source.indexOf('["homem", "Homem"]')).toBeLessThan(source.indexOf('["mulher", "Mulher"]'));
    expect(source.indexOf('["mulher", "Mulher"]')).toBeLessThan(source.indexOf('["todos", "Todos"]'));
    expect(source.match(/<BrandRibbon/g)).toHaveLength(2);
    expect(source).toContain('"rv-001", "rv-002", "rv-003"');
    expect(source).not.toContain('"rv-004"');
    expect(source).not.toContain('className="size-banner');
    expect(source.indexOf("<SocialShopSection />")).toBeLessThan(source.indexOf("<LookPointSection />"));
  });

  it("renders repeated ribbon content for a continuous RTL loop", () => {
    const { container } = render(<BrandRibbon phrases={["RUVOR", "MOVIMENTO"]} />);
    const groups = container.querySelectorAll(".brand-ribbon-group");
    expect(groups).toHaveLength(2);
    expect(groups[0].textContent).toBe(groups[1].textContent);
    expect(container.querySelector(".brand-ribbon-track")).toBeInTheDocument();
  });

  it("renders the wide promotional film with a real video and poster fallback", () => {
    const { container } = render(<VideoCampaignBanner />);
    const video = container.querySelector(".video-campaign-banner video");
    expect(video).toHaveProperty("autoplay", true);
    expect(video).toHaveProperty("muted", true);
    expect(video).toHaveProperty("loop", true);
    expect(video).toHaveAttribute("src", "/media/product-core-sand.mp4");
    expect(container.querySelector(".video-campaign-banner img")).toHaveAttribute(
      "src", "/media/catalog-sand-man.webp",
    );
  });

  it("styles two compact dark creatives and keeps a single-column mobile version", () => {
    const css = readFileSync("src/styles.css", "utf8");
    expect(css).toContain(".social-shop .social-ig-layout {");
    expect(css).toContain("background: radial-gradient(ellipse at 80% 20%");
    expect(css).toContain(".social-shop .social-ig-post-image img {");
    expect(css).toContain(".social-shop .social-ig-layout[data-look=\"1\"]");
    expect(css).toContain("grid-template-columns: minmax(0, 1.04fr) minmax(0, .91fr) minmax(0, 1.05fr)");
    expect(css).toContain(".social-shop .social-ig-film");
    expect(css).toContain(".site-header { top: 38px; }");
    expect(css).toContain("grid-template-columns: minmax(0, 1fr);");
    expect(css).toContain("@keyframes ruvor-brand-ribbon-left");
    expect(css).toContain("100% { transform: translate3d(-50%, 0, 0); }");
  });
});
