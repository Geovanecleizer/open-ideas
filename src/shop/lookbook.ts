import catalog from "./catalog.json";

export { catalog };
export const findProduct = (slug: string) => catalog.products.find((p) => p.slug === slug);
