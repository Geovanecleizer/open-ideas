import { readFileSync } from "node:fs";
import type { ComponentProps } from "react";
import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";
import {
  CinematicHero,
  EditorialMosaic,
  StickyColours,
  DebutCollection,
  StreetTeaser,
} from "../components/home-v2";
import { LookPointSection } from "../components/look-point";

vi.mock("@tanstack/react-router", () => ({
  Link: ({to,params,children,...rest}:ComponentProps<"a"> & {to:string;params?:{slug:string}}) => (
    <a href={to.replace("$slug",params?.slug ?? "")} {...rest}>{children}</a>
  ),
}));

afterEach(() => {
  cleanup();
  vi.restoreAllMocks();
});

describe("RUVOR Home V2 vs approved editorial mockup", () => {
  it("uses a first-party video in the main hero, with a poster when loading fails", () => {
    const {container} = render(<CinematicHero/>);
    const video = container.querySelector(".rv2-hero-video");
    expect(video).toHaveAttribute("src", "/media/hero-ruvor-otimizado.mp4");
    expect(video).toHaveProperty("autoplay", true);
    expect(video).toHaveProperty("muted", true);
    expect(video).toHaveProperty("loop", true);
    expect(container.querySelector(".rv2-hero-poster")).toHaveAttribute(
      "src", "/media/catalog-charcoal-man.webp",
    );
    expect(screen.getByRole("heading",{name:/Seu estilo.*Seu movimento/i})).toBeInTheDocument();
    expect(screen.getByRole("link",{name:/Ver camisetas/})).toHaveAttribute("href","#colecao");
    fireEvent.loadedData(video!);
    expect(video).toHaveClass("rv2-hero-video--ready");
  });

  it("uses the existing video as fallback until the optimized file is uploaded", () => {
    const { container } = render(<CinematicHero />);
    const video = container.querySelector(".rv2-hero-video");
    expect(video).toHaveAttribute("src", "/media/hero-ruvor-otimizado.mp4");
    fireEvent.error(video!);
    expect(video).toHaveAttribute("src", "/media/product-core-black.mp4");
    expect(video).not.toHaveClass("rv2-hero-video--ready");
    fireEvent.loadedData(video!);
    expect(video).toHaveClass("rv2-hero-video--ready");
  });

  it("preserves exactly two small editorial panels plus a photo-based large shirt", () => {
    const {container} = render(<EditorialMosaic/>);
    expect(container.querySelectorAll(".rv2-mosaic-top .rv2-mosaic-tile")).toHaveLength(2);
    expect(screen.getByRole("heading",{name:"Cores da estreia"})).toBeInTheDocument();
    expect(screen.getByRole("heading",{name:"Caimento e detalhes"})).toBeInTheDocument();
    expect(screen.getByRole("heading",{name:"Peça de estreia"})).toBeInTheDocument();
    expect(container.querySelector(".rv2-mosaic-video video")).toHaveAttribute(
      "src","/media/product-core-sand.mp4",
    );
    expect(container.querySelector(".rv2-feature > img")).toHaveAttribute(
      "src","/media/packshot-relaxed-offwhite.webp",
    );
    expect(screen.getByRole("link",{name:/Conhecer a coleção/})).toHaveAttribute(
      "href","/produto/camiseta-relaxed-offwhite",
    );
  });

  it("renders tall paired images with animated sticky text following the scroll", () => {
    const {container} = render(<StickyColours/>);
    expect(container.querySelectorAll(".rv2-direction-panel")).toHaveLength(2);
    expect(container.querySelectorAll(".rv2-direction-caption")).toHaveLength(2);
    expect(screen.getByRole("heading",{name:/PRETO.*WASHED/i})).toBeInTheDocument();
    expect(screen.getByRole("heading",{name:/OFF-.*WHITE/i})).toBeInTheDocument();
    const css=readFileSync("src/styles/home-v2.css","utf8");
    expect(css).toContain(".rv2-direction-caption {");
    expect(css).toContain("position: sticky;");
    expect(css).toContain("height: 155svh;");
    expect(css).toContain("var(--rv2-progress)");
    const source=readFileSync("src/components/home-v2.tsx","utf8");
    expect(source).toContain('window.addEventListener("scroll", schedule, { passive: true })');
    expect(source).toContain('window.cancelAnimationFrame(raf)');
    expect(source).toContain('(prefers-reduced-motion: reduce)');
  });

  it("shows exactly six colour cards with product links, without invented best sellers", () => {
    const {container} = render(<DebutCollection/>);
    expect(container.querySelectorAll(".rv2-product")).toHaveLength(6);
    expect(container.querySelectorAll(".rv2-product-flag")).toHaveLength(4);
    expect(screen.getByRole("link",{name:"Ver PRETO WASHED"})).toHaveAttribute(
      "href","/produto/camiseta-core-preto",
    );
    expect(screen.getByRole("link",{name:"Ver VERDE OLIVA"})).toHaveAttribute(
      "href","/produto/camiseta-core-oliva",
    );
    expect(screen.getByText(/algumas cores são estudos digitais/i)).toBeInTheDocument();
  });

  it("keeps Na Rua teaser editorial, with a click through to actual gallery", () => {
    const {container} = render(<StreetTeaser/>);
    expect(container.querySelectorAll(".rv2-street-item")).toHaveLength(5);
    expect(container.querySelectorAll(".rv2-street-item img")).toHaveLength(5);
    expect(screen.getByRole("link",{name:/Ver mais/i})).toHaveAttribute("href","/na-rua");
  });

  it("keeps Home uncluttered but does not delete Point or the shoppable film", () => {
    const index=readFileSync("src/routes/index.tsx","utf8");
    const street=readFileSync("src/routes/na-rua.tsx","utf8");
    const components=["<CinematicHero />","<EditorialMosaic />","<StickyColours />",
      "<DebutCollection />","<StreetTeaser />"];
    expect(components.every((name,i)=>i===0 || index.indexOf(name)>index.indexOf(components[i-1]))).toBe(true);
    expect(index).not.toContain("<LookPointSection />");
    expect(index).not.toContain("<CompactSocialPreview />");
    expect(street).toContain("<LookPointSection />");
    expect(street).toContain("<CompactSocialPreview />");
    const {container} = render(<LookPointSection/>);
    fireEvent.click(screen.getByRole("button",{name:"Point: selecionar camiseta areia"}));
    expect(container.querySelector(".look-panel-bottom a")).toHaveAttribute("href","/produto/camiseta-core-areia");
  });

  it("keeps faces in frame with adjustable focus and more space on both screen sizes", () => {
    const css=readFileSync("src/styles/home-v2.css","utf8");
    expect(css).toContain("--rv2-hero-focus-x: 50%;");
    expect(css).toContain("--rv2-hero-focus-y: 12%;");
    expect(css).toContain("height: clamp(520px, 49vw, 780px);");
    expect(css).toContain("object-position: var(--rv2-hero-focus-x) var(--rv2-hero-focus-y);");
    expect(css).toContain("--rv2-hero-focus-x: 53%;");
    expect(css).toContain("--rv2-hero-focus-y: 9%;");
    expect(css).toContain("height: min(84svh, 760px);");
    expect(css).toContain("min-height: 550px;");
    expect(css).not.toContain("object-position: 55% center;");
  });

  it("uses responsive six-three-two product grids and no additional site-top rounding", () => {
    const css=readFileSync("src/styles/home-v2.css","utf8");
    expect(css).toContain("grid-template-columns: repeat(6,minmax(0,1fr));");
    expect(css).toContain("grid-template-columns: repeat(3,minmax(0,1fr));");
    expect(css).toContain("grid-template-columns: repeat(2,minmax(0,1fr));");
    const legacy=readFileSync("src/styles.css","utf8");
    expect(legacy).toContain("--rv-frame: 0px");
    expect(legacy).toContain(".campaign-marquee.campaign-marquee--static");
  });
});
