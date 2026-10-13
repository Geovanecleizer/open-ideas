import type { ComponentProps } from "react";
import { cleanup, fireEvent, render, screen, within } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { CartProvider, useCart } from "../lib/cart";
import { CartDrawer, ProductCard } from "../components/storefront";
import { products } from "../data/store";

vi.mock("@tanstack/react-router", () => ({
  Link: ({
    to,
    params,
    hash,
    children,
    ...props
  }: ComponentProps<"a"> & { to: string; hash?: string; params?: { slug: string } }) => (
    <a href={to.replace("$slug", params?.slug ?? "") + (hash ? `#${hash}` : "")} {...props}>
      {children}
    </a>
  ),
}));

function CartReadout() {
  const { items } = useCart();
  return <output data-testid="cart">{JSON.stringify(items)}</output>;
}

function StoreFixture() {
  return (
    <CartProvider>
      <ProductCard product={products[0]} />
      <CartReadout />
    </CartProvider>
  );
}

function EmptyCartFixture() {
  const { setIsOpen } = useCart();
  return (
    <>
      <button type="button" onClick={() => setIsOpen(true)}>Abrir sacola vazia</button>
      <CartDrawer />
    </>
  );
}

describe("Catalog quick purchase", () => {
  beforeEach(() => {
    localStorage.clear();
    Object.defineProperty(HTMLDialogElement.prototype, "showModal", {
      configurable: true,
      value() {
        this.setAttribute("open", "");
      },
    });
    Object.defineProperty(HTMLDialogElement.prototype, "close", {
      configurable: true,
      value() {
        this.removeAttribute("open");
      },
    });
  });
  afterEach(() => {
    cleanup();
    vi.restoreAllMocks();
  });

  it("navigates from an empty cart to the homepage collection on any route", () => {
    render(
      <CartProvider>
        <EmptyCartFixture />
      </CartProvider>,
    );
    fireEvent.click(screen.getByRole("button", { name: "Abrir sacola vazia" }));
    const dialog = screen.getByRole("dialog", { name: "Sacola" });
    const link = within(dialog).getByRole("link", { name: "Explorar coleção" });
    expect(link).toHaveAttribute("href", "/#colecao");
    fireEvent.click(link);
    expect(screen.queryByRole("dialog", { name: "Sacola" })).not.toBeInTheDocument();
  });

  it("opens the selected color, requires a size, and adds the matching item", () => {
    render(<StoreFixture />);
    fireEvent.click(screen.getByRole("button", { name: "Mostrar Areia" }));
    expect(screen.getByRole("link", { name: "Ver Camiseta Core Areia" })).toHaveAttribute(
      "href",
      "/produto/camiseta-core-areia",
    );
    fireEvent.click(screen.getByRole("button", { name: "Compra rápida: Camiseta Core Areia" }));
    const dialog = screen.getByRole("dialog");
    fireEvent.click(within(dialog).getByRole("button", { name: /Adicionar à sacola/ }));
    expect(within(dialog).getByRole("alert")).toHaveTextContent("Escolha um tamanho");
    expect(screen.getByTestId("cart")).toHaveTextContent("[]");
    fireEvent.click(within(dialog).getByRole("button", { name: /^M$/ }));
    fireEvent.click(within(dialog).getByRole("button", { name: /Adicionar à sacola/ }));
    expect(screen.queryByRole("dialog")).toBeNull();
    expect(JSON.parse(screen.getByTestId("cart").textContent!)).toEqual([
      expect.objectContaining({ productId: "rv-002", color: "Areia", size: "M", quantity: 1 }),
    ]);
  });

  it("keeps the selected variant consistent throughout quick purchase", () => {
    render(<StoreFixture />);
    fireEvent.click(screen.getByRole("button", { name: "Compra rápida: Camiseta Core" }));
    const dialog = screen.getByRole("dialog");
    expect(within(dialog).getByRole("heading", { name: "Camiseta Core" })).toBeInTheDocument();

    fireEvent.click(within(dialog).getByRole("button", { name: "Cor Areia" }));
    expect(within(dialog).getByRole("heading", { name: "Camiseta Core Areia" })).toBeInTheDocument();
    expect(within(dialog).getByText("Oversized · areia")).toBeInTheDocument();
    expect(within(dialog).getByRole("button", { name: "Cor Areia" })).toHaveAttribute("aria-pressed", "true");

    fireEvent.click(within(dialog).getByRole("button", { name: /^G$/ }));
    expect(within(dialog).getByRole("button", { name: /^G$/ })).toHaveAttribute("aria-pressed", "true");
    fireEvent.click(within(dialog).getByRole("button", { name: /Adicionar à sacola/ }));
    expect(JSON.parse(screen.getByTestId("cart").textContent!)).toEqual([
      expect.objectContaining({ productId: "rv-002", color: "Areia", size: "G" }),
    ]);
  });

  it("opens product details for the colour chosen inside quick purchase", () => {
    const { container } = render(<StoreFixture />);
    fireEvent.click(screen.getByRole("button", { name: "Compra rápida: Camiseta Core" }));
    const dialog = screen.getByRole("dialog");
    expect(within(dialog).getByRole("link", { name: "Ver todos os detalhes" })).toHaveAttribute(
      "href",
      "/produto/camiseta-core-preto",
    );
    fireEvent.click(within(dialog).getByRole("button", { name: "Cor Areia" }));
    expect(within(dialog).getByRole("link", { name: "Ver todos os detalhes" })).toHaveAttribute(
      "href",
      "/produto/camiseta-core-areia",
    );
    expect(container.querySelector(".quick-buy-image")).toHaveAttribute(
      "src",
      "/media/packshot-core-sand.webp",
    );
    expect(dialog).toHaveAttribute("aria-label", "Compra rápida de Camiseta Core Areia");
  });

  it("shows an on-model photo on hover and changes it with the selected color", () => {
    const { container } = render(<StoreFixture />);
    const card = container.querySelector(".product-card")!;
    expect(card.querySelector(".product-card-packshot")).toHaveAttribute(
      "src", "/media/packshot-core-black.webp",
    );
    expect(card.querySelector(".product-card-model")).toHaveAttribute(
      "src", "/media/catalog-charcoal-man.webp",
    );
    fireEvent.click(screen.getByRole("button", { name: "Mostrar Areia" }));
    expect(card.querySelector(".product-card-packshot")).toHaveAttribute(
      "src", "/media/packshot-core-sand.webp",
    );
    expect(card.querySelector(".product-card-model")).toHaveAttribute(
      "src", "/media/catalog-sand-man.webp",
    );
  });

  it("keeps the storefront and cart usable when browser storage is blocked", () => {
    vi.spyOn(Storage.prototype, "getItem").mockImplementation(() => {
      throw new DOMException("Blocked", "SecurityError");
    });
    vi.spyOn(Storage.prototype, "setItem").mockImplementation(() => {
      throw new DOMException("Blocked", "SecurityError");
    });
    render(<StoreFixture />);
    fireEvent.click(screen.getByRole("button", { name: "Compra rápida: Camiseta Core" }));
    fireEvent.click(screen.getByRole("button", { name: /^G$/ }));
    fireEvent.click(screen.getByRole("button", { name: /Adicionar à sacola/ }));
    expect(screen.getByTestId("cart")).toHaveTextContent('"size":"G"');
  });
});
