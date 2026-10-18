import { Link } from "@tanstack/react-router";
import { ArrowUpRight } from "lucide-react";
import { Footer, Header, ProductCard } from "./storefront";
import { audienceProducts } from "../data/store";

export function CollectionPage({ audience }: { audience: "homem" }) {
  const selection = audienceProducts(audience);
  return (
    <>
      <Header />
      <main className="collection-page chapter-collection-page">
        <div className="collection-cover">
          <img src="/media/collection-man-editorial.webp"
            alt="Referência editorial masculina da identidade DRAUX"
            width={1800} height={1000} />
          <div>
            <span className="eyebrow light">DRAUX / CHAPTER 001</span>
            <h1>Duas peças<em>.</em></h1>
            <p>Uma coleção enxuta. Presença sem excesso.</p>
          </div>
        </div>
        <div className="section-shell collection-content">
          <div className="collection-page-intro">
            <div>
              <span className="eyebrow">PRIMEIRA COLEÇÃO / 01</span>
              <h2>O essencial, <em>com assinatura.</em></h2>
            </div>
            <p>
              Conheça as duas propostas masculinas da DRAUX.
              Os visuais representam projetos de design, ainda sem peças físicas ou estoque confirmados.
            </p>
          </div>
          <div className="chapter-collection-label">
            <span>02 CRIAÇÕES</span>
            <span>ESSENTIAL 001 / SIGNATURE 002</span>
          </div>
          <div className="product-grid collection-grid--editorial" data-count={selection.length}>
            {selection.map((product, index) => (
              <div className="chapter-collection-item" key={product.id}>
                <ProductCard product={product} index={index} />
                <p>{index === 0
                  ? "Preto washed · assinatura discreta e costas limpas."
                  : "Chumbo washed · tipografia DRAUX e arte gráfica nas costas."}</p>
              </div>
            ))}
          </div>
          <p className="chapter-preview-note">
            Imagens conceituais. Tamanhos, valores, materiais e disponibilidade dependem de validação de protótipos.
          </p>
          <div className="collection-outro">
            <p>Dois projetos. Uma identidade.</p>
            <Link to="/sobre" className="arrow-link">
              Conheça a direção da marca <ArrowUpRight size={16} />
            </Link>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
