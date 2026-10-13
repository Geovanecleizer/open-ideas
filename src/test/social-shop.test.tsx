import { cleanup, fireEvent, render, screen, waitFor } from "@testing-library/react";
import type { ComponentProps } from "react";
import { readFileSync } from "node:fs";
import { afterEach, describe, expect, it, vi } from "vitest";
import { SocialShopSection } from "../components/social-shop";
import { LookPointSection } from "../components/look-point";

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
  it("shows a vertical mock post and a catalog ad preview, both using RUVOR product imagery", () => {
    const { container } = render(<SocialShopSection />);
    expect(screen.getByRole("heading", { name: /Viu no feed/i })).toBeInTheDocument();
    expect(container.querySelector(".social-ig-post")).toBeInTheDocument();
    expect(container.querySelector(".social-ig-ad")).toBeInTheDocument();
    expect(screen.getByRole("link", { name: "Ver no site" })).toHaveAttribute(
      "href",
      "/produto/camiseta-core-preto",
    );
    expect(screen.getByRole("link", { name: /Comprar agora/ })).toHaveAttribute(
      "href",
      "/produto/camiseta-core-preto",
    );
    expect(container.querySelector(".social-ig-post-image img")).toHaveAttribute(
      "src",
      "/media/packshot-core-black.webp",
    );
    expect(container.querySelector(".social-ig-ad-visual img")).toHaveAttribute(
      "src",
      "/media/packshot-core-black.webp",
    );
    expect(screen.getByText(/NÃO PUBLICADO/)).toBeInTheDocument();
  });

  it("switches the shirt on both previews and lets users see three post images", () => {
    const { container } = render(<SocialShopSection />);
    fireEvent.click(screen.getByRole("button", { name: "Próxima imagem" }));
    expect(container.querySelector(".social-ig-post-image img")).toHaveAttribute(
      "src",
      "/media/catalog-charcoal-man.webp",
    );
    fireEvent.click(screen.getByRole("button", { name: "Ver imagem 3" }));
    expect(container.querySelector(".social-ig-post-image img")).toHaveAttribute(
      "src",
      "/media/detail-collar.webp",
    );
    fireEvent.click(screen.getByRole("button", { name: "Próximo look" }));
    expect(screen.getByRole("link", { name: /Comprar agora/ })).toHaveAttribute(
      "href",
      "/produto/camiseta-relaxed-offwhite",
    );
    expect(container.querySelector(".social-ig-post-image img")).toHaveAttribute(
      "src",
      "/media/packshot-relaxed-offwhite.webp",
    );
    expect(container.querySelector(".social-ig-ad-visual img")).toHaveAttribute(
      "src",
      "/media/packshot-relaxed-offwhite.webp",
    );
    fireEvent.click(screen.getByRole("button", { name: "Look anterior" }));
    expect(container.querySelector(".social-ig-ad-visual img")).toHaveAttribute(
      "src",
      "/media/packshot-core-black.webp",
    );
  });

  it("supports local likes and bookmark without pretending they are real Instagram engagement", () => {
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

  it("shares the selected product with the native share sheet", async () => {
    const share = vi.fn().mockResolvedValue(undefined);
    Object.defineProperty(navigator, "share", { configurable: true, value: share });
    try {
      render(<SocialShopSection />);
      fireEvent.click(screen.getByRole("button", { name: "Próximo look" }));
      fireEvent.click(screen.getByRole("button", { name: "Compartilhar link da peça" }));
      await waitFor(() => expect(share).toHaveBeenCalledTimes(1));
      expect(share.mock.calls[0]?.[0]?.url).toContain("/produto/camiseta-relaxed-offwhite");
      expect(await screen.findByText("Link enviado para compartilhamento.")).toBeInTheDocument();
    } finally {
      Object.defineProperty(navigator, "share", { configurable: true, value: undefined });
    }
  });
});

describe("Point section restored", () => {
  it("restores two clickable hotspots and opens the selected product", () => {
    render(<LookPointSection />);
    expect(screen.getByRole("heading", { name: /O look em movimento/ })).toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: "Point: selecionar camiseta off-white" }));
    expect(screen.getByRole("link", { name: /Ver peça do Point/ })).toHaveAttribute(
      "href",
      "/produto/camiseta-relaxed-offwhite",
    );
    fireEvent.click(screen.getByRole("button", { name: "Point: selecionar camiseta preta" }));
    expect(screen.getByRole("link", { name: /Ver peça do Point/ })).toHaveAttribute(
      "href",
      "/produto/camiseta-core-preto",
    );
  });

  it("keeps Point but excludes the redundant size-banner", () => {
    const source = readFileSync("src/routes/index.tsx", "utf8");
    expect(source).toContain("<LookPointSection />");
    expect(source).toContain("<SocialShopSection />");
    expect(source).toContain("<FeaturedCoreSection />");
    expect(source).toContain("<StreetLookbook />");
    expect(source).not.toContain('className="size-banner');
    expect(source).not.toContain('className="editorial"');
    expect(source.indexOf("<LookPointSection />")).toBeLessThan(source.indexOf("<SocialShopSection />"));
  });

  it("stacks both Instagram-style previews on mobile with touch-friendly controls", () => {
    const css = readFileSync("src/styles.css", "utf8");
    expect(css).toContain(".social-ig-layout {");
    expect(css).toContain("grid-template-columns: minmax(0, 1fr);");
    expect(css).toContain(".look-image .hotspot {");
    expect(css).toContain("width: 46px;");
  });
});
