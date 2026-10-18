import type { ComponentProps } from "react";
import { cleanup, fireEvent, render, screen, within } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";
import { CartProvider } from "../lib/cart";
import { CollectionPage } from "../components/collection-page";

vi.mock("@tanstack/react-router", () => ({
  Link: ({ to, hash, children, ...props }: ComponentProps<"a"> & { to: string; hash?: string }) => (
    <a href={to + (hash ? `#${hash}` : "")} {...props}>{children}</a>
  ),
}));

afterEach(() => cleanup());

describe("DRAUX collection layout", () => {
  it("switches between two- and four-column layout without losing the catalog", () => {
    const { container } = render(
      <CartProvider><CollectionPage audience="homem" /></CartProvider>,
    );
    const grid = container.querySelector(".collection-page .product-grid");
    const control = screen.getByRole("group", { name: "Exibição da coleção" });
    expect(grid).toHaveClass("collection-grid--editorial");
    expect(container.querySelectorAll(".collection-page .product-card")).toHaveLength(4);
    fireEvent.click(within(control).getByRole("button", { name: /Grade compacta/ }));
    expect(grid).toHaveClass("collection-grid--compact");
    expect(within(control).getByRole("button", { name: /Grade compacta/ })).toHaveAttribute("aria-pressed", "true");
    fireEvent.click(within(control).getByRole("button", { name: /Grade editorial/ }));
    expect(grid).toHaveClass("collection-grid--editorial");
    expect(container.querySelectorAll(".collection-page .product-card")).toHaveLength(4);
  });
});
