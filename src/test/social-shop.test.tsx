import { readFileSync } from "node:fs";
import type { ComponentProps } from "react";
import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";
import { LaunchTriptych, StickyColorStory, LaunchCollection, CompactSocialPreview } from "../components/launch-editorial";
import { LookPointSection } from "../components/look-point";

vi.mock("@tanstack/react-router", () => ({
  Link: ({
    to, params, children, ...rest
  }: ComponentProps<"a"> & { to: string; params?: { slug: string } }) => (
    <a href={to.replace("$slug", params?.slug ?? "")} {...rest}>{children}</a>
  ),
}));

afterEach(() => {
  cleanup();
  vi.restoreAllMocks();
});

describe("RUVOR masculine launch storefront", () => {
  it("renders two editorial tiles followed by a large conceptual off-white shirt", () => {
    const { container } = render(<LaunchTriptych />);
    expect(screen.getByRole("heading", { name: "Cores da estreia" })).toBeInTheDocument();
    expect(screen.getByRole("heading", { name: "Caimento e detalhes" })).toBeInTheDocument();
    expect(screen.getByRole("heading", { name: "Peça de estreia" })).toBeInTheDocument();
    expect(container.querySelectorAll(".launch-triptych-row .launch-tile")).toHaveLength(2);
    expect(container.querySelector(".launch-tile-video video")).toHaveAttribute("src", "/media/product-core-black.mp4");
    expect(container.querySelector(".launch-hero-shirt > img")).toHaveAttribute("src", "/media/core-conceito-offwhite-frente.svg");
    expect(screen.getByText(/visualização digital \/ peça conceitual/i)).toBeInTheDocument();
    expect(screen.getByRole("link", { name: /Conhecer a peça/i })).toHaveAttribute(
      "href", "/produto/camiseta-core-offwhite",
    );
  });

  it("keeps two sticky labels over a separate male black look and off-white concept", () => {
    const { container } = render(<StickyColorStory />);
    expect(container.querySelectorAll(".sticky-color-panel")).toHaveLength(2);
    expect(screen.getByRole("heading", { name: /PRETO.*WASHED/ })).toBeInTheDocument();
    expect(screen.getByRole("heading", { name: /OFF-.*WHITE/ })).toBeInTheDocument();
    expect(container.querySelector(".sticky-color-panel--dark img")).toHaveAttribute("src", "/media/catalog-charcoal-man.webp");
    expect(container.querySelector(".sticky-color-panel--light img")).toHaveAttribute("src", "/media/core-conceito-offwhite-no-corpo.svg");
    const css = readFileSync("src/styles.css", "utf8");
    expect(css).toContain(".sticky-color-panel-label {");
    expect(css).toContain("position: sticky;");
    expect(css).toContain("top: calc(100svh - 195px);");
  });

  it("shows four actual Core product colours plus two editorial panels, not invented inventory", () => {
    const { container } = render(<LaunchCollection />);
    expect(screen.getByRole("heading", { name: /Camisetas essenciais/i })).toBeInTheDocument();
    expect(container.querySelectorAll(".launch-collection-card")).toHaveLength(4);
    expect(container.querySelectorAll(".launch-collection-editorial")).toHaveLength(2);
    expect(screen.getByRole("link", { name: "Ver PRETO WASHED" })).toHaveAttribute("href", "/produto/camiseta-core-preto");
    expect(screen.getByRole("link", { name: "Ver AREIA" })).toHaveAttribute("href", "/produto/camiseta-core-areia");
    expect(screen.getByText(/quatro cores da mesma silhueta/i)).toBeInTheDocument();
  });

  it("uses a real repository video for the smaller Instagram entry point", () => {
    const { container } = render(<CompactSocialPreview />);
    expect(container.querySelector(".launch-social-motion video")).toHaveAttribute("src", "/media/product-core-sand.mp4");
    expect(screen.getByRole("link", { name: /Ver camiseta do vídeo/ })).toHaveAttribute("href", "/produto/camiseta-core-areia");
    expect(screen.getByText(/sem anúncios ou interações simuladas/i)).toBeInTheDocument();
  });

  it("keeps POINT interactive with two men's looks and no female collection on the Home", () => {
    const { container } = render(<LookPointSection />);
    expect(container.querySelectorAll(".point-mens-two-looks img")).toHaveLength(2);
    fireEvent.click(screen.getByRole("button", { name: "Point: selecionar camiseta areia" }));
    expect(screen.getByRole("link", { name: /Ver peça do Point/ })).toHaveAttribute("href", "/produto/camiseta-core-areia");
    const home = readFileSync("src/routes/index.tsx", "utf8");
    expect(home).not.toContain('title="Mulher"');
    expect(home).not.toContain("<CollectionInterlude />");
    expect(home).not.toContain("<SocialShopSection />");
    expect(home).toContain("<LaunchTriptych />");
    expect(home).toContain("<StickyColorStory />");
    expect(home).toContain("<LaunchCollection />");
    expect(home).toContain("<StreetLookbook />");
  });

  it("keeps a margin and rounded top without rounding the complete page", () => {
    const css = readFileSync("src/styles.css", "utf8");
    expect(css).toContain("border-radius: 24px 24px 0 0;");
    expect(css).toContain("margin: 10px var(--rv-frame) 0;");
    expect(css).toContain(".site-header {\n  margin: 0 var(--rv-frame);");
    expect(css).toContain(".launch-triptych-row");
    expect(css).toContain(".launch-collection-grid");
    expect(css).toContain("@media (max-width: 600px)");
  });

  it("keeps female routes available for future work, but excludes the link from public navigation", () => {
    const header = readFileSync("src/components/storefront.tsx", "utf8");
    expect(header).toContain('{ label: "Camisetas", to: "/homem" }');
    expect(header).not.toContain('{ label: "Mulher", to: "/mulher" }');
    expect(header).not.toContain('<Link to="/mulher">Mulher</Link>');
  });
});
