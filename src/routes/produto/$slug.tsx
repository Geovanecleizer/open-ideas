import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import { ArrowRight, Play } from "lucide-react";
import { Footer, Header, ProductCard, QuickPurchase } from "../../components/storefront";
import { productBySlug, products } from "../../data/store";
import { MotionMedia } from "../../components/motion-media";

export const Route = createFileRoute("/produto/$slug")({ component: ProductPage });
function ProductPage() {
  const { slug } = Route.useParams();
  const product = productBySlug(slug);
  const [selected, setSelected] = useState(0);
  const [variantImage, setVariantImage] = useState<string | null>(null);
  const [variantVideo, setVariantVideo] = useState<string | null>(null);
  if (!product)
    return (
      <>
        <Header />
        <main className="missing-product">
          <h1>Peça não encontrada.</h1>
          <Link to="/homem" className="button button-dark">
            Explorar coleção <ArrowRight size={17} />
          </Link>
        </main>
        <Footer />
      </>
    );
  const effectiveVideo = variantVideo ?? product.video;
  const effectiveImage = variantImage ?? product.images[0].src;
  const photoProduct =
    products.find(
      (item) => item.audience === product.audience && item.colors[0].image === effectiveImage,
    ) ?? product;
  const photoIndex = effectiveVideo ? Math.max(0, selected - 1) : selected;
  const selectedImage =
    product.images[Math.min(photoIndex, product.images.length - 1)] ?? product.images[0];
  return (
    <>
      <Header />
      <main className="product-page">
        <div className="breadcrumbs">
          <Link to="/">Início</Link>
          <span>/</span>
          <Link to={product.audience === "mulher" ? "/mulher" : "/homem"}>
            {product.audience === "mulher" ? "Mulher" : "Homem"}
          </Link>
          <span>/</span>
          <strong>{product.name}</strong>
        </div>
        <section className="product-detail-layout">
          <div className="product-gallery">
            <div className="product-main-media">
              {effectiveVideo && selected === 0 ? (
                <MotionMedia
                  key={effectiveVideo}
                  poster={effectiveImage}
                  src={effectiveVideo}
                  alt={`Vídeo de ${product.name}`}
                  priority
                />
              ) : (
                <img
                  src={photoIndex === 0 ? effectiveImage : selectedImage.src}
                  alt={selectedImage.alt}
                />
              )}
              <span>
                {effectiveVideo && selected === 0 ? (
                  <>
                    <Play size={14} /> PRÉVIA EDITORIAL ANIMADA
                  </>
                ) : (
                  `0${photoIndex + 1} / 0${product.images.length}`
                )}
              </span>
            </div>
            <div className="product-thumbnails">
              {effectiveVideo && (
                <button
                  className={selected === 0 ? "active video-thumb" : "video-thumb"}
                  onClick={() => setSelected(0)}
                  aria-label="Ver vídeo da peça"
                >
                  <img src={effectiveImage} alt="" />
                  <Play size={20} fill="currentColor" />
                </button>
              )}
              {product.images.map((image, i) => (
                <button
                  key={image.src}
                  className={selected === i + (effectiveVideo ? 1 : 0) ? "active" : ""}
                  onClick={() => setSelected(i + (effectiveVideo ? 1 : 0))}
                  aria-label={`Ver imagem ${i + 1}`}
                >
                  <img src={i === 0 ? effectiveImage : image.src} alt={image.alt} />
                </button>
              ))}
            </div>
            {effectiveVideo && (
              <div className="product-secondary-media">
                <img
                  src={photoProduct.packshot}
                  alt={`Camiseta ${product.name} na cor selecionada`}
                  loading="lazy"
                />
                <span>FOTO DA PEÇA / 01</span>
              </div>
            )}
          </div>
          <div className="product-buy">
            <QuickPurchase
              product={product}
              onColorChange={(image, video) => {
                setSelected(0);
                setVariantImage(image);
                setVariantVideo(video ?? null);
              }}
            />
            <div className="product-accordions">
              <details open>
                <summary>Detalhes da peça</summary>
                <p>{product.details}</p>
              </details>
              <details>
                <summary>Caimento e tamanhos</summary>
                <p>
                  A tabela final de medidas deve ser cadastrada após validar a modelagem física.
                  Consulte o guia antes da compra.
                </p>
                <Link to="/guia-de-medidas">Ver guia de medidas →</Link>
              </details>
              <details>
                <summary>Entrega e trocas</summary>
                <p>As condições finais serão publicadas antes da abertura das vendas.</p>
                <Link to="/entrega-e-trocas">Ler informações →</Link>
              </details>
            </div>
          </div>
        </section>
        <section className="related section-shell">
          <span className="eyebrow">CONTINUE EXPLORANDO</span>
          <h2>
            Vai com <em>você.</em>
          </h2>
          <div className="product-grid">
            {products
              .filter((p) => p.id !== product.id)
              .slice(0, 3)
              .map((p, i) => (
                <ProductCard key={p.id} product={p} index={i} />
              ))}
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
