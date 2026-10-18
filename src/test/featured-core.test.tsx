import type { ComponentProps } from "react";
import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { FeaturedCoreSection } from "../components/featured-core";
import { CartProvider, useCart } from "../lib/cart";
import { featuredCoreColors, products, productGallery } from "../data/store";
vi.mock("@tanstack/react-router", () => ({
  Link: ({ to, params, children, ...rest }: ComponentProps<"a"> & { to: string; params?: { slug: string } }) => (
    <a href={to.replace("$slug", params?.slug ?? "")} {...rest}>{children}</a>
  ),
}));
function CartReadout() {
  const { items } = useCart();
  return <output data-testid="feature-cart">{JSON.stringify(items)}</output>;
}
function Fixture() {
  return <CartProvider><FeaturedCoreSection /><CartReadout /></CartProvider>;
}
describe("DRAUX Essential 001 focus", () => {
  beforeEach(() => localStorage.clear());
  afterEach(() => { cleanup(); vi.restoreAllMocks(); });

  it("describes a single washed black Essential, with no unrelated color swatches", () => {
    render(<Fixture />);
    expect(featuredCoreColors).toEqual(["Preto washed"]);
    expect(screen.getByRole("button", { name: "Selecionar cor Preto washed" })).toHaveAttribute("aria-pressed", "true");
    expect(screen.queryByRole("button", { name: "Selecionar cor Areia" })).not.toBeInTheDocument();
    expect(screen.getByRole("link", { name: "Ver todos os detalhes" })).toHaveAttribute("href", "/produto/camiseta-essential-001");
  });

  it("shows the conceptual front/back and honestly labels images", () => {
    const { container } = render(<Fixture />);
    expect(container.querySelector(".core-featured-photo")).toHaveAttribute("src", "/media/draux-essential-001-front-concept.svg");
    fireEvent.click(screen.getByRole("button", { name: "Ver costas · conceito" }));
    expect(container.querySelector(".core-featured-photo")).toHaveAttribute("src", "/media/draux-essential-001-back-concept.svg");
    expect(screen.getByText(/propostas digitais/)).toBeInTheDocument();
    const gallery = productGallery(products[1]!, "Chumbo washed");
    expect(gallery.some(item => item.id === "concept-back")).toBe(true);
  });

  it("requires size and only adds Essential 001 to the demo bag", () => {
    render(<Fixture />);
    fireEvent.click(screen.getByRole("button", { name: /Adicionar à sacola/ }));
    expect(screen.getByRole("alert")).toHaveTextContent("Escolha um tamanho");
    fireEvent.click(screen.getByRole("button", { name: "M" }));
    fireEvent.click(screen.getByRole("button", { name: "Aumentar quantidade" }));
    fireEvent.click(screen.getByRole("button", { name: /Adicionar à sacola/ }));
    expect(JSON.parse(screen.getByTestId("feature-cart").textContent!)).toEqual([
      expect.objectContaining({ productId: "draux-essential-001", color: "Preto washed", size: "M", quantity: 2 }),
    ]);
  });
});
