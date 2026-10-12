import { Link } from "@tanstack/react-router";
import { ArrowUpRight } from "lucide-react";
import { useState } from "react";
import { Footer, Header, ProductCard } from "./storefront";
import { audienceProducts, type Product } from "../data/store";

export function CollectionPage({ audience }: { audience: "homem" | "mulher" }) {
  const [sort, setSort] = useState("featured");
  const [color, setColor] = useState("todas");
  const [size, setSize] = useState("todos");
  const options = audienceProducts(audience);
  const filtered = options.filter(
    (p) =>
      (color === "todas" || p.colors.some((c) => c.name === color)) &&
      (size === "todos" || p.sizes.includes(size)),
  );
  if (sort === "price-asc") filtered.sort((a, b) => a.price - b.price);
  if (sort === "price-desc") filtered.sort((a, b) => b.price - a.price);
  const colors = [...new Set(options.flatMap((p) => p.colors.map((c) => c.name)))];
  return (
    <>
      <Header />
      <main className="collection-page">
        <div className="collection-cover">
          <img
            src={
              audience === "homem"
                ? "/media/catalog-charcoal-man.webp"
                : "/media/catalog-bone-woman.webp"
            }
            alt={audience === "homem" ? "Coleção masculina" : "Coleção feminina"}
          />
          <div>
            <span className="eyebrow light">RUVOR / COLEÇÃO 01</span>
            <h1>
              {audience === "homem" ? "Homem" : "Mulher"}
              <em>.</em>
            </h1>
            <p>Camisetas essenciais para viver a rua.</p>
          </div>
        </div>
        <div className="section-shell collection-content">
          <div className="collection-page-intro">
            <div>
              <span className="eyebrow">A COLEÇÃO / 01</span>
              <h2>
                O seu jeito de <em>vestir.</em>
              </h2>
            </div>
            <p>
              Peças iniciais em diferentes caimentos e cores. Informações e preços desta prévia são
              ilustrativos.
            </p>
          </div>
          <div className="filter-row">
            <span>{filtered.length} PEÇAS</span>
            <div>
              <label>
                Cor{" "}
                <select value={color} onChange={(e) => setColor(e.target.value)}>
                  <option value="todas">Todas</option>
                  {colors.map((c) => (
                    <option key={c}>{c}</option>
                  ))}
                </select>
              </label>
              <label>
                Tamanho{" "}
                <select value={size} onChange={(e) => setSize(e.target.value)}>
                  <option value="todos">Todos</option>
                  {["P", "M", "G", "GG"].map((s) => (
                    <option key={s}>{s}</option>
                  ))}
                </select>
              </label>
              <label>
                Ordenar{" "}
                <select value={sort} onChange={(e) => setSort(e.target.value)}>
                  <option value="featured">Destaques</option>
                  <option value="price-asc">Menor preço</option>
                  <option value="price-desc">Maior preço</option>
                </select>
              </label>
            </div>
          </div>
          <div className="product-grid">
            {filtered.map((p: Product, i) => (
              <ProductCard key={p.id} product={p} index={i} />
            ))}
            {filtered.length > 0 && (
              <Link className="collection-feature" to="/sobre">
                <div className="collection-feature-image">
                  <img
                    src={
                      audience === "homem"
                        ? "/media/collection-man-editorial.webp"
                        : "/media/collection-woman-editorial.webp"
                    }
                    alt={
                      audience === "homem"
                        ? "Modelo veste camiseta preta RUVOR em novo editorial"
                        : "Modelo veste camiseta off-white RUVOR em novo editorial"
                    }
                    loading="lazy"
                  />
                  <span>RUVOR / EDITORIAL</span>
                </div>
                <div className="collection-feature-caption">
                  <strong>Conheça o primeiro drop</strong>
                  <ArrowUpRight size={21} />
                </div>
              </Link>
            )}
          </div>
          {filtered.length === 0 && (
            <div className="empty-results">
              <p>Nenhuma peça combina com esses filtros.</p>
              <button
                className="text-link"
                onClick={() => {
                  setColor("todas");
                  setSize("todos");
                }}
              >
                Limpar filtros
              </button>
            </div>
          )}
          <div className="collection-outro">
            <p>Uma coleção pequena, muitas possibilidades.</p>
            <Link to="/guia-de-medidas" className="arrow-link">
              Encontre seu tamanho →
            </Link>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
