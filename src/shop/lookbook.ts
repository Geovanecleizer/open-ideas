import { createContext, useContext } from "react";
export type Product = {
  name: string;
  slug: string;
  category: string;
  color: string;
  images: string[];
  sizes: string[];
  price: number;
  guide?: string;
  measure?: string[][];
  model: string;
  sku: string;
  care: string;
  details: string[];
  swatches?: { slug: string; picture: string; label: string }[];
  video: string;
};
export type Catalog = {
  products: Product[];
  shop: string[];
  banners: string[][];
  more: string[][];
  rows: string[][];
};
export type Collection = {
  catalog: Catalog;
  image: (name: string) => Promise<string>;
  dispose: () => void;
};
export const Access = createContext<Collection | null>(null);
export function useCollection() {
  const data = useContext(Access);
  if (!data) throw new Error("Coleção bloqueada");
  return data;
}

async function bytes(id: string) {
  const r = await fetch("/capsule/" + id + ".bin", { cache: "no-cache" });
  if (!r.ok || r.headers.get("content-type")?.includes("text/html"))
    throw Error("Arquivo indisponível");
  return new Uint8Array(await r.arrayBuffer());
}

export async function openCollection(passphrase: string, fetchBytes = bytes): Promise<Collection> {
  const index = await fetchBytes("index");
  if (index.length < 52) throw Error("Catálogo incompleto");
  const e = new TextEncoder();
  const seed = await crypto.subtle.importKey("raw", e.encode(passphrase.trim()), "PBKDF2", false, [
    "deriveKey",
  ]);
  const key = await crypto.subtle.deriveKey(
    { name: "PBKDF2", iterations: 600000, hash: "SHA-256", salt: index.slice(0, 24) },
    seed,
    { name: "AES-GCM", length: 256 },
    false,
    ["decrypt"],
  );
  const decrypt = (id: string, data: Uint8Array) =>
    crypto.subtle.decrypt(
      { name: "AES-GCM", iv: data.slice(0, 12), additionalData: e.encode(id) },
      key,
      data.slice(12),
    );
  const contents = await decrypt("index", index.subarray(24));
  const { offsets, ...catalog } = JSON.parse(new TextDecoder().decode(contents)) as Catalog & {
    offsets: Record<string, [string, number, number]>;
  };
  const packs = new Map<string, Promise<ArrayBuffer>>();
  const urls = new Map<string, string>();
  let closed = false;
  return {
    catalog,
    async image(name) {
      const existing = urls.get(name);
      if (existing) return existing;
      const record = offsets[name];
      if (!record || closed) throw Error("Imagem indisponível");
      const [id, start, length] = record;
      let pack = packs.get(id);
      if (!pack) {
        pack = fetchBytes(id)
          .then((data) => decrypt(id, data))
          .catch((err) => {
            packs.delete(id);
            throw err;
          });
        packs.set(id, pack);
      }
      const data = await pack;
      if (closed) throw Error("Coleção encerrada");
      if (!urls.has(name))
        urls.set(
          name,
          URL.createObjectURL(
            new Blob([data.slice(start, start + length)], { type: "image/jpeg" }),
          ),
        );
      return urls.get(name)!;
    },
    dispose() {
      closed = true;
      for (const url of urls.values()) URL.revokeObjectURL(url);
      urls.clear();
      packs.clear();
    },
  };
}
