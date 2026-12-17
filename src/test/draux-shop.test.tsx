import { Access } from "../shop/lookbook";
import { afterEach, describe, expect, it } from "vitest";
import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { Store } from "../shop/Store";
import catalog from "./fixtures/preview.json";
const findProduct = (slug: string) => catalog.products.find((p) => p.slug === slug);
const data = { catalog, image: async () => "", dispose: () => {} };

afterEach(cleanup);
describe("Draux preview", () => {
  it("ends the home at Latest and resolves the entire showcase", () => {
    const { container } = render(
      <Access.Provider value={data}>
        <Store page="home" />
      </Access.Provider>,
    );
    expect(container.querySelector("main")?.lastElementChild?.textContent).toBe("Latest");
    expect(container.querySelectorAll(".dx-banner")).toHaveLength(6);
    expect(container.querySelectorAll(".dx-card")).toHaveLength(25);
    for (const slug of catalog.rows.flat())
      expect(findProduct(slug)?.images.length).toBeGreaterThan(1);
    expect(container.querySelector("footer")).toBeNull();
  });
  it("has five shop items with galleries, size guides and prices in euros", () => {
    const { container } = render(
      <Access.Provider value={data}>
        <Store page="shop" />
      </Access.Provider>,
    );
    expect(container.querySelectorAll(".dx-card")).toHaveLength(5);
    expect(catalog.shop.map((s) => findProduct(s)?.price)).toEqual([89, 49, 79, 249, 139]);
    for (const s of catalog.shop) {
      const p = findProduct(s)!;
      expect(p.measure?.slice(1).map((row) => row[0])).toEqual(p.sizes);
      for (const img of p.images) expect(Object.hasOwn(catalog.urls, img)).toBe(true);
    }
    fireEvent.click(screen.getByText("Tops"));
    expect(container.querySelectorAll(".dx-card")).toHaveLength(2);
  });
  it("requires size selection and reserves a separate video slot", () => {
    const product = findProduct(catalog.shop[0]!)!;
    const { container } = render(
      <Access.Provider value={data}>
        <Store page="item" product={product} />
      </Access.Provider>,
    );
    expect(container.querySelectorAll(".dx-track img")).toHaveLength(9);
    expect(container.querySelector('input[type="file"]')).toBeTruthy();
    fireEvent.click(screen.getByText("Add to bag"));
    expect(screen.getByRole("alert")).toBeTruthy();
    fireEvent.click(screen.getByText("M"));
    expect(screen.queryByRole("alert")).toBeNull();
  });
});
