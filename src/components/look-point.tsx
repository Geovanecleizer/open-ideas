import { Link } from "@tanstack/react-router";
import { ArrowUpRight, ChevronLeft, ChevronRight } from "lucide-react";
import { useState } from "react";
import { products } from "../data/store";

/** Restored from the original Home: interactive product POINTs on the campaign photo. */
const pointProducts = [products[0]!, products[2]!] as const;

export function LookPointSection() {
  const [look, setLook] = useState(0);
  const selected = pointProducts[look] ?? pointProducts[0];

  function move(direction: -1 | 1) {
    setLook((current) => (current + direction + pointProducts.length) % pointProducts.length);
  }

  return (
    <section className="look-section section-shell" aria-labelledby="look-point-heading">
      <div className="section-title-row">
        <div>
          <span className="eyebrow">POINT / COMBINE COMO QUISER</span>
          <h2 id="look-point-heading">
            O look em <em>movimento.</em>
          </h2>
        </div>
        <p>Explore as peças do primeiro capítulo. A imagem é uma referência editorial.</p>
      </div>
      <div className="look-layout">
        <div className="look-image">
          <img
            src="/media/collection-man-editorial.webp"
            alt="Fotografia editorial masculina DRAUX em cenário urbano"
            loading="lazy"
            width={1100}
            height={1200}
          />
          <button
            type="button"
            className={`hotspot hotspot-one ${look === 0 ? "active" : ""}`}
            aria-label="Point: selecionar camiseta preta"
            aria-pressed={look === 0}
            onClick={() => setLook(0)}
          >
            +
          </button>
          <button
            type="button"
            className={`hotspot hotspot-two ${look === 1 ? "active" : ""}`}
            aria-label="Point: selecionar camiseta off-white"
            aria-pressed={look === 1}
            onClick={() => setLook(1)}
          >
            +
          </button>
          <span className="image-caption">DRAUX / POINT 001</span>
        </div>
        <div className="look-panel">
          <div className="look-panel-top">
            <span>PEÇA DO LOOK 0{look + 1} / 0{pointProducts.length}</span>
            <div>
              <button type="button" onClick={() => move(-1)} aria-label="Look anterior">
                <ChevronLeft size={18} />
              </button>
              <button type="button" onClick={() => move(1)} aria-label="Próximo look">
                <ChevronRight size={18} />
              </button>
            </div>
          </div>
          <img
            src={selected.packshot}
            alt={`Visualização isolada de ${selected.name}`}
            loading="lazy"
          />
          <div className="look-panel-bottom">
            <div>
              <span>POINT / PEÇA SELECIONADA</span>
              <h3>{selected.name}</h3>
            </div>
            <Link
              to="/produto/$slug"
              params={{ slug: selected.slug }}
              aria-label={`Ver peça do Point: ${selected.name}`}
            >
              <ArrowUpRight size={24} />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
