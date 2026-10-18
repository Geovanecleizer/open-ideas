import type { ComponentProps } from "react";
import { cleanup, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";
import { CartProvider } from "../lib/cart";
import { CollectionPage } from "../components/collection-page";

vi.mock("@tanstack/react-router", () => ({
  Link: ({ to, hash, children, ...props }: ComponentProps<"a"> & { to: string; hash?: string }) => (
    <a href={to + (hash ? `#${hash}` : "")} {...props}>{children}</a>
  ),
}));
afterEach(cleanup);

describe("Chapter 001 collection page", () => {
  it("shows only two oversized product cards and removes pointless catalog filters", () => {
    const { container } = render(<CartProvider><CollectionPage audience="homem" /></CartProvider>);
    expect(container.querySelectorAll(".chapter-collection-page .product-card")).toHaveLength(2);
    expect(screen.getByRole("heading", { name: /O essencial, com assinatura/i })).toBeInTheDocument();
    expect(screen.getByText("02 CRIAÇÕES")).toBeInTheDocument();
    expect(container.querySelector(".collection-grid-controls")).toBeNull();
    expect(container.querySelectorAll(".filter-row select")).toHaveLength(0);
    expect(container.querySelector(".chapter-collection-page .product-grid")).toHaveClass("collection-grid--editorial");
  });
});
