import { cleanup, fireEvent, render, screen, waitFor } from "@testing-library/react";
import type { ComponentProps } from "react";
import { afterEach, describe, expect, it, vi } from "vitest";
import { SocialShopSection } from "../components/social-shop";
import { readFileSync } from "node:fs";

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

describe("Instagram-first social shopping section", () => {
  it("connects the editorial photo directly to the matching product", () => {
    render(<SocialShopSection />);
    expect(screen.getByRole("heading", { name: /Viu no feed/i })).toBeInTheDocument();
    expect(screen.getByRole("link", { name: /Ver peça no site/i })).toHaveAttribute(
      "href",
      "/produto/camiseta-core-preto",
    );
    fireEvent.click(screen.getByRole("button", { name: "Próximo look" }));
    expect(screen.getByRole("link", { name: /Ver peça no site/i })).toHaveAttribute(
      "href",
      "/produto/camiseta-relaxed-offwhite",
    );
    expect(screen.getByText("LOOK 02 / OFF-WHITE")).toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: "Look anterior" }));
    expect(screen.getByText("LOOK 01 / PRETO WASHED")).toBeInTheDocument();
  });

  it("opens the native share sheet with the currently selected product link", async () => {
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

  it("keeps a lean Home with only four representative products, without duplicate editorials", () => {
    const source = readFileSync("src/routes/index.tsx", "utf8");
    expect(source).toContain('"rv-001", "rv-002", "rv-003", "rv-004"');
    expect(source).toContain("<SocialShopSection />");
    expect(source).toContain("<StreetLookbook />");
    expect(source).not.toContain('className="editorial"');
    expect(source).not.toContain('className="look-section');
    expect(source).not.toContain('className="size-banner');
  });

  it("has a single-column mobile layout and accessible touch-size navigation", () => {
    const css = readFileSync("src/styles.css", "utf8");
    expect(css).toContain(".social-shop-layout { grid-template-columns: minmax(0,1fr)");
    expect(css).toContain(".social-shop-nav button { min-height: 52px");
  });
});
