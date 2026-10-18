import { useState, type ComponentProps } from "react";
import { cleanup, fireEvent, render, screen, within } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { CartProvider, useCart } from "../lib/cart";
import { CartDrawer, ProductCard, QuickPurchase } from "../components/storefront";
import { products } from "../data/store";

vi.mock("@tanstack/react-router", () => ({
  Link: ({ to, params, hash, children, ...props }: ComponentProps<"a"> & {
    to: string; hash?: string; params?: { slug: string }
  }) => (
    <a href={to.replace("$slug", params?.slug ?? "") + (hash ? `#${hash}` : "")} {...props}>{children}</a>
  ),
}));
function CartReadout() {
  const { items } = useCart();
  return <output data-testid="cart">{JSON.stringify(items)}</output>;
}
function StoreFixture({ index = 0 }: { index?: number }) {
  return <CartProvider><ProductCard product={products[index]!} /><CartReadout /></CartProvider>;
}
function ControlledSizeFixture() {
  const [size, setSize] = useState("M");
  return <CartProvider><QuickPurchase product={products[0]} selectedSize={size} onSizeChange={setSize} /></CartProvider>;
}
function EmptyCartFixture() {
  const { setIsOpen } = useCart();
  return <>
    <button type="button" onClick={() => setIsOpen(true)}>Abrir sacola vazia</button>
    <CartDrawer />
  </>;
}
function openOptions(name = "DRAUX Essential 001") {
  fireEvent.click(screen.getByRole("button", { name: `Escolher tamanho de ${name}` }));
  fireEvent.click(screen.getByRole("button", { name: `Outras opções de ${name}` }));
}

describe("DRAUX two-piece quick purchase", () => {
  beforeEach(() => {
    localStorage.clear();
    Object.defineProperty(HTMLDialogElement.prototype, "showModal", {
      configurable: true, value() { this.setAttribute("open", ""); },
    });
    Object.defineProperty(HTMLDialogElement.prototype, "close", {
      configurable: true, value() { this.removeAttribute("open"); },
    });
  });
  afterEach(() => { cleanup(); vi.restoreAllMocks(); });

  it("guides an empty cart to the two-piece collection", () => {
    render(<CartProvider><EmptyCartFixture /></CartProvider>);
    fireEvent.click(screen.getByRole("button", { name: "Abrir sacola vazia" }));
    const dialog = screen.getByRole("dialog", { name: "Sacola" });
    expect(within(dialog).getByRole("link", { name: "Explorar coleção" })).toHaveAttribute("href", "/#colecao");
  });

  for (const [index, name, id, color] of [
    [0, "DRAUX Essential 001", "draux-essential-001", "Preto washed"],
    [1, "DRAUX Signature 002", "draux-signature-002", "Chumbo washed"],
  ] as const) {
    it(`adds ${name} size M directly from its own card`, () => {
      render(<StoreFixture index={index} />);
      fireEvent.click(screen.getByRole("button", { name: `Escolher tamanho de ${name}` }));
      fireEvent.click(screen.getByRole("button", { name: `Adicionar ${name}, tamanho M, à sacola` }));
      expect(JSON.parse(screen.getByTestId("cart").textContent!)).toEqual([
        expect.objectContaining({ productId: id, color, size: "M", quantity: 1 }),
      ]);
    });
  }

  it("previews the branded back on swipe and toggles the front again", () => {
    const { container } = render(<StoreFixture />);
    const card = container.querySelector(".product-card")!;
    expect(card.querySelector(".product-card-packshot")).toHaveAttribute("src", "/media/draux-essential-001-front-concept.svg");
    expect(card.querySelector(".product-card-model")).toHaveAttribute("src", "/media/draux-essential-001-back-concept.svg");
    const link = screen.getByRole("link", { name: "Ver DRAUX Essential 001" });
    fireEvent.touchStart(link, { touches: [{ clientX: 250, clientY: 110 }] });
    fireEvent.touchEnd(link, { changedTouches: [{ clientX: 100, clientY: 111 }] });
    expect(card).toHaveClass("is-editorial");
    fireEvent.click(screen.getByRole("button", { name: "Mostrar frente" }));
    expect(card).not.toHaveClass("is-editorial");
  });

  it("requires selecting a size in the extended modal", () => {
    render(<StoreFixture />);
    openOptions();
    const dialog = screen.getByRole("dialog", { name: "Compra rápida de DRAUX Essential 001" });
    expect(within(dialog).getByRole("heading", { name: "DRAUX Essential 001" })).toBeInTheDocument();
    expect(within(dialog).queryAllByRole("button", { name: /Cor/ })).toHaveLength(0);
    fireEvent.click(within(dialog).getByRole("button", { name: /Adicionar à sacola/ }));
    expect(within(dialog).getByRole("alert")).toHaveTextContent("Escolha um tamanho");
    fireEvent.click(within(dialog).getByRole("button", { name: /^G$/ }));
    fireEvent.click(within(dialog).getByRole("button", { name: /Adicionar à sacola/ }));
    expect(JSON.parse(screen.getByTestId("cart").textContent!)).toEqual([
      expect.objectContaining({ productId: "draux-essential-001", size: "G" }),
    ]);
  });

  it("synchronizes controlled size with the main product form", () => {
    render(<ControlledSizeFixture />);
    expect(screen.getByRole("button", { name: /^M$/ })).toHaveAttribute("aria-pressed", "true");
    fireEvent.click(screen.getByRole("button", { name: /^G$/ }));
    expect(screen.getByRole("button", { name: /^G$/ })).toHaveAttribute("aria-pressed", "true");
  });

  it("works with blocked browser storage", () => {
    vi.spyOn(Storage.prototype, "getItem").mockImplementation(() => { throw new DOMException("Blocked", "SecurityError"); });
    vi.spyOn(Storage.prototype, "setItem").mockImplementation(() => { throw new DOMException("Blocked", "SecurityError"); });
    render(<StoreFixture />);
    fireEvent.click(screen.getByRole("button", { name: "Escolher tamanho de DRAUX Essential 001" }));
    fireEvent.click(screen.getByRole("button", { name: "Adicionar DRAUX Essential 001, tamanho GG, à sacola" }));
    expect(screen.getByTestId("cart")).toHaveTextContent('"size":"GG"');
  });
});
