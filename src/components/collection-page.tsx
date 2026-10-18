import { Link } from "@tanstack/react-router";
import { useState } from "react";
import { Footer, Header, ProductCard } from "./storefront";
import { audienceProducts, filteredCollectionProducts } from "../data/store";

export function CollectionPage({ audience }: { audience: "homem" }) {
  const [sort, setSort] = useState("featured");
  const [color, setColor] = useState("todas");
  const [size, setSize] = useState("todos");
  const [view, setView] = useState<"editorial" | "compact">("editorial");
  const options = audienceProducts(audience);
  const filtered = filteredCollectionProducts(
    audience,
    color,
    size,
    sort as "featured" | "price-asc" | "price-desc",
  );
  const colors = [...new Set(options.flatMap((p) => p.colors.map((c) => c.name)))];
  return (
    <>
      <Header />
      <main className="collection-page">
        <div className="collection-cover">
          <img
            src="/media/catalog-charcoal-man.webp"
            alt="Coleção masculina DRAUX"
          />
          <div>
            <span className="eyebrow light">DRAUX / COLEÇÃO 01</span>
            <h1>
              Essentials
              <em>.</em>
            </h1>
            <p>Camisetas oversized. Design sem excesso.</p>
          </div>
        </div>
        <div className="section-shell collection-content">
          <div className="collection-page-intro">
            <div>
              <span className="eyebrow">A COLEÇÃO / 01</span>
              <h2>
                O essencial, <em>com presença.</em>
              </h2>
            </div>
            <p>
              Uma seleção masculina de camisetas em tons essenciais. Imagens, preços e disponibilidade desta prévia são ilustrativos.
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
          <div className="collection-grid-controls" role="group" aria-label="Exibição da coleção">
            <span>VISUALIZAÇÃO</span>
            <button
              type="button"
              className={view === "editorial" ? "is-active" : ""}
              aria-pressed={view === "editorial"}
              onClick={() => setView("editorial")}
              aria-label="Grade editorial, duas colunas no desktop"
            >
              <span aria-hidden="true">▥</span> Editorial
            </button>
            <button
              type="button"
              className={view === "compact" ? "is-active" : ""}
              aria-pressed={view === "compact"}
              onClick={() => setView("compact")}
              aria-label="Grade compacta, quatro colunas no desktop"
            >
              <span aria-hidden="true">▦</span> Compacta
            </button>
          </div>
          <div className={`product-grid collection-grid--${view}`} data-count={filtered.length}>
            {filtered.map((product, index) => (
              <ProductCard
                key={`${product.id}-${color}`}
                product={product}
                initialColor={color === "todas" ? undefined : color}
                index={index}
              />
            ))}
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
            <p>Peças essenciais. Uma identidade que permanece.</p>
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
