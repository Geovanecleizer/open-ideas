import { Link } from "@tanstack/react-router";
import { ArrowRight, ArrowUpRight, ChevronLeft, ChevronRight, Instagram, Share2 } from "lucide-react";
import { useState } from "react";
import { formatPrice, products } from "../data/store";

// Two representative real-media catalog previews. This is a site-owned editorial
// treatment inspired by social shopping, not an Instagram embed or a fake ad.
const socialLooks = [
  {
    product: products[0],
    photo: "/media/catalog-charcoal-man.webp",
    headline: "O essencial na cidade.",
    code: "LOOK 01 / PRETO WASHED",
  },
  {
    product: products[2]!,
    photo: "/media/catalog-bone-woman.webp",
    headline: "Uma base para combinar.",
    code: "LOOK 02 / OFF-WHITE",
  },
] as const;

export function SocialShopSection() {
  const [index, setIndex] = useState(0);
  const [shareMessage, setShareMessage] = useState("");
  const current = socialLooks[index] ?? socialLooks[0];
  const product = current.product;

  function choose(next: number) {
    setIndex((next + socialLooks.length) % socialLooks.length);
    setShareMessage("");
  }

  async function shareProduct() {
    const url = new URL(`/produto/${product.slug}`, window.location.origin).href;
    if (typeof navigator.share === "function") {
      try {
        await navigator.share({ title: `${product.name} | RUVOR`, url });
        setShareMessage("Link enviado para compartilhamento.");
      } catch (error) {
        if (error instanceof Error && error.name === "AbortError") return;
        setShareMessage("Não foi possível compartilhar. Use Ver peça no site.");
      }
      return;
    }
    if (navigator.clipboard?.writeText) {
      try {
        await navigator.clipboard.writeText(url);
        setShareMessage("Link da peça copiado.");
      } catch {
        setShareMessage("Abra a peça e copie o endereço pelo navegador.");
      }
    } else {
      setShareMessage("Abra a peça e copie o endereço pelo navegador.");
    }
  }

  return (
    <section className="social-shop" aria-labelledby="social-shop-heading">
      <div className="social-shop-head section-shell">
        <div>
          <span className="eyebrow">RUVOR / DO FEED PARA O SITE</span>
          <h2 id="social-shop-heading">Viu no feed? <em>Encontre aqui.</em></h2>
        </div>
        <p>Um caminho direto entre a inspiração nas redes e os detalhes da peça. Sem procurar pelo catálogo inteiro.</p>
      </div>
      <div className="social-shop-layout section-shell">
        <article className="social-shop-post" aria-label="Apresentação editorial em formato de publicação">
          <div className="social-shop-post-head">
            <span className="social-shop-avatar">R.</span>
            <span>
              <strong>RUVOR STUDIO</strong>
              <small>EDITORIAL / PRÉVIA DA COLEÇÃO</small>
            </span>
            <Instagram size={19} aria-hidden="true" />
          </div>
          <div className="social-shop-post-media">
            <img src={current.photo} alt={`Estudo de look da ${product.name}`} loading="lazy" width={800} height={1000} />
            <span>{current.code}</span>
          </div>
          <div className="social-shop-post-actions">
            <div>
              <strong>{current.headline}</strong>
              <p>Foto editorial da prévia RUVOR. Não representa uma publicação real no Instagram.</p>
            </div>
            <button onClick={shareProduct} type="button" aria-label="Compartilhar link da peça">
              <Share2 size={19} />
            </button>
          </div>
        </article>
        <article className="social-shop-product" aria-label="Peça vinculada ao editorial">
          <div className="social-shop-product-top">
            <span className="eyebrow">ENCONTRE A PEÇA</span>
            <span className="social-shop-slide-count">{String(index + 1).padStart(2, "0")} / {String(socialLooks.length).padStart(2, "0")}</span>
          </div>
          <Link
            className="social-shop-product-visual"
            to="/produto/$slug"
            params={{ slug: product.slug }}
            aria-label={`Abrir detalhes de ${product.name}`}
          >
            <img src={product.packshot} alt={`Imagem isolada de ${product.name}`} loading="lazy" width={800} height={1000} />
            <span>VER PRODUTO <ArrowUpRight size={16} /></span>
          </Link>
          <div className="social-shop-product-bottom">
            <div>
              <span className="eyebrow">CATÁLOGO DEMONSTRATIVO</span>
              <h3>{product.name}</h3>
              <p>{product.subtitle}</p>
            </div>
            <strong>{formatPrice(product.price)}</strong>
          </div>
          <div className="social-shop-cta-row">
            <Link to="/produto/$slug" params={{ slug: product.slug }} className="social-shop-cta">
              Ver peça no site <ArrowUpRight size={17} />
            </Link>
            <div className="social-shop-nav" role="group" aria-label="Escolher outro look">
              <button onClick={() => choose(index - 1)} type="button" aria-label="Look anterior"><ChevronLeft size={19} /></button>
              <button onClick={() => choose(index + 1)} type="button" aria-label="Próximo look"><ChevronRight size={19} /></button>
            </div>
          </div>
          <p className="social-shop-sharing-status" role="status">{shareMessage}</p>
        </article>
      </div>
      <div className="social-shop-footer section-shell">
        <span>Compartilhe um link direto da peça em suas redes.</span>
        <Link to="/na-rua">Conheça o espaço Na Rua <ArrowRight size={16} /></Link>
      </div>
    </section>
  );
}
