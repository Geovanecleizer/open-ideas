import type { ComponentProps } from "react";
import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { FeaturedCoreSection } from "../components/featured-core";
import { CartProvider, useCart } from "../lib/cart";
import { featuredCoreColors, productBySlug, productGallery, products } from "../data/store";

vi.mock("@tanstack/react-router", () => ({
  Link: ({
    to, params, children, ...rest
  }: ComponentProps<"a"> & { to: string; params?: { slug: string } }) => (
    <a href={to.replace("$slug", params?.slug ?? "")} {...rest}>{children}</a>
  ),
}));

function CartReadout() {
  const { items } = useCart();
  return <output data-testid="feature-cart">{JSON.stringify(items)}</output>;
}

function Fixture() {
  return (
    <CartProvider>
      <FeaturedCoreSection />
      <CartReadout />
    </CartProvider>
  );
}

describe("Core featured mini product page", () => {
  beforeEach(() => localStorage.clear());
  afterEach(() => {
    cleanup();
    vi.restoreAllMocks();
  });

  it("shows the three requested swatches and both real navigation/actions", () => {
    render(<Fixture />);
    expect(featuredCoreColors).toEqual(["Preto washed", "Off-white", "Chumbo"]);
    expect(screen.getByRole("heading", { name: "Essencial, de perto." })).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "Selecionar cor Preto washed" })).toHaveAttribute("aria-pressed", "true");
    expect(screen.getByRole("button", { name: "Selecionar cor Off-white" })).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "Selecionar cor Chumbo" })).toBeInTheDocument();
    expect(screen.getByRole("link", { name: "Ver todos os detalhes" })).toHaveAttribute(
      "href",
      "/produto/camiseta-core-preto",
    );
    expect(screen.getByRole("button", { name: /Adicionar à sacola/ })).toBeInTheDocument();
  });

  it("updates the front and angle gallery with each selected conceptual colour", () => {
    const { container } = render(<Fixture />);
    fireEvent.click(screen.getByRole("button", { name: "Selecionar cor Off-white" }));
    expect(screen.getByRole("link", { name: "Ver todos os detalhes" })).toHaveAttribute(
      "href",
      "/produto/camiseta-core-offwhite",
    );
    expect(container.querySelector(".core-featured-photo")).toHaveAttribute(
      "src",
      "/media/core-conceito-offwhite-frente.svg",
    );
    fireEvent.click(screen.getByRole("button", { name: "Ver costas · conceito" }));
    expect(container.querySelector(".core-featured-photo")).toHaveAttribute(
      "src",
      "/media/core-conceito-offwhite-costas.svg",
    );
    fireEvent.click(screen.getByRole("button", { name: "Selecionar cor Chumbo" }));
    expect(container.querySelector(".core-featured-photo")).toHaveAttribute(
      "src",
      "/media/core-conceito-chumbo-frente.svg",
    );
    expect(screen.getByText(/não fotos de peças produzidas/)).toBeInTheDocument();
  });

  it("requires a size then adds the selected concept variant to the demo bag", () => {
    render(<Fixture />);
    fireEvent.click(screen.getByRole("button", { name: "Selecionar cor Chumbo" }));
    fireEvent.click(screen.getByRole("button", { name: /Adicionar à sacola/ }));
    expect(screen.getByRole("alert")).toHaveTextContent("Escolha um tamanho");
    expect(screen.getByTestId("feature-cart")).toHaveTextContent("[]");
    fireEvent.click(screen.getByRole("button", { name: "M" }));
    fireEvent.click(screen.getByRole("button", { name: "Aumentar quantidade" }));
    fireEvent.click(screen.getByRole("button", { name: /Adicionar à sacola/ }));
    expect(JSON.parse(screen.getByTestId("feature-cart").textContent!)).toEqual([
      expect.objectContaining({ productId: "rv-006", color: "Chumbo", size: "M", quantity: 2 }),
    ]);
  });

  it("makes conceptual back/side views explicit on the full product page", () => {
    const product = productBySlug("camiseta-core-offwhite");
    expect(product?.packshot).toBe("/media/core-conceito-offwhite-frente.svg");
    const slides = productGallery(product!, "Off-white");
    expect(slides.some((s) => s.id === "concept-back")).toBe(true);
    expect(slides.some((s) => s.id === "concept-side")).toBe(true);
    expect(slides.some((s) => s.id === "back")).toBe(false);
    expect(slides.some((s) => s.id === "video")).toBe(false);
    expect(products.some((p) => p.slug === "camiseta-core-chumbo")).toBe(true);
  });
});
