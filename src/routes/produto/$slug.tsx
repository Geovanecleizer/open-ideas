import { findProduct } from "../../shop/lookbook";
import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect, useRef, useState } from "react";
import { ArrowLeft, ArrowRight, ChevronLeft, ChevronRight, Play } from "lucide-react";
import { Footer, Header, ProductCard, QuickPurchase } from "../../components/storefront";
import {
  formatPrice,
  productBySlug,
  productGallery,
  products,
  resolveProductColor,
  type ProductGalleryItem,
} from "../../data/store";
import { MotionMedia } from "../../components/motion-media";
import { useCart } from "../../lib/cart";

import { Store } from "../../shop/Store";
function Detail(){const {slug}=Route.useParams();const item=findProduct(slug);
return item?<Store key={slug} page="item" product={item}/>:<ProductPage/>}
export const Route = createFileRoute("/produto/$slug")({
  component: Detail,
  head: ({ params }) => {
    const item=findProduct(params.slug);
    if(item) return {meta:[{title:item.name+" | DRAUX"},{name:"robots",content:"noindex"},{name:"description",content:item.details.join(". ")}]};
    const product = productBySlug(params.slug);
    if (!product) return { meta: [{ title: "Produto não encontrado | DRAUX" }] };
    const title = `${product.name} — ${product.subtitle} | DRAUX`;
    const description = `Conheça ${product.name}: ${product.subtitle}. Veja imagens, cores e opções de tamanho nesta prévia da DRAUX. Valores e disponibilidade são ilustrativos.`;
    return {
      meta: [
        { title },
        { name: "description", content: description },
        { property: "og:title", content: title },
        { property: "og:description", content: description },
      ],
    };
  },
});

function ProductPage() {
  const { slug } = Route.useParams();
  const product = productBySlug(slug);
  const [selectedColor, setSelectedColor] = useState(product?.colors[0].name ?? "");
  const [selectedSize, setSelectedSize] = useState("");
  const [stickyError, setStickyError] = useState("");
  const [footerVisible, setFooterVisible] = useState(false);
  const { addItem } = useCart();
  const [selectedView, setSelectedView] = useState<ProductGalleryItem["id"]>("front");
  const featuresRef = useRef<HTMLDivElement>(null);
  const relatedRef = useRef<HTMLDivElement>(null);
  const buyPanelRef = useRef<HTMLDivElement>(null);
  const [buyPanelVisible, setBuyPanelVisible] = useState(true);
  const [buyPanelPassed, setBuyPanelPassed] = useState(false);
  const moveFeatures = (direction: -1 | 1) => {
    const track = featuresRef.current;
    if (!track) return;
    track.scrollBy({ left: direction * track.clientWidth * 0.8, behavior: "smooth" });
  };
  const moveRelated = (direction: -1 | 1) => {
    const track = relatedRef.current;
    if (!track) return;
    track.scrollBy({ left: direction * track.clientWidth * 0.75, behavior: "smooth" });
  };

  // No celular a chamada fixa desaparece quando as opções de compra estão visíveis.
  useEffect(() => {
    const panel = buyPanelRef.current;
    if (!panel || typeof IntersectionObserver === "undefined") return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        setBuyPanelVisible(Boolean(entry?.isIntersecting));
        setBuyPanelPassed(panel.getBoundingClientRect().bottom < 64);
      },
      { threshold: 0.15 },
    );
    observer.observe(panel);
    return () => observer.disconnect();
  }, [product]);

  useEffect(() => {
    if (typeof IntersectionObserver === "undefined") return;
    const footer = document.querySelector(".product-page + .site-footer");
    if (!footer) return;
    const observer = new IntersectionObserver(
      ([entry]) => setFooterVisible(Boolean(entry?.isIntersecting)),
      { threshold: 0 },
    );
    observer.observe(footer);
    return () => observer.disconnect();
  }, [product]);

  // A mesma rota pode permanecer montada durante a navegação entre camisetas.
  useEffect(() => {
    setSelectedColor(product?.colors[0].name ?? "");
    setSelectedSize("");
    setStickyError("");
    setSelectedView("front");
  }, [product]);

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

  const { resolved: activeProduct, color: activeColor } = resolveProductColor(product, selectedColor);
  const slides = productGallery(product, selectedColor);
  const activeIndex = Math.max(0, slides.findIndex((slide) => slide.id === selectedView));
  const slide = slides[activeIndex]!;
  const switchSlide = (direction: number) => {
    const next = (activeIndex + direction + slides.length) % slides.length;
    setSelectedView(slides[next]!.id);
  };
  const front = activeColor.front ?? activeProduct.packshot;
  const highlights = [
    {
      image: front,
      alt: `Camiseta ${activeProduct.name} isolada`,
      title: "A peça por inteiro",
      description: "Visualização limpa da silhueta e da cor selecionada.",
    },
    {
      image: activeColor.image,
      alt: `Conceito visual das costas de ${activeProduct.name}`,
      title: "Veja as costas",
      description: "Proposta gráfica para as costas, ainda sem peça física produzida.",
    },
    {
      image: "/media/detail-collar.webp",
      alt: "Referência visual de gola e malha; não é imagem da peça física final",
      title: "Acabamento em estudo",
      description: "Gola estruturada e costuras reforçadas são propostas a testar em amostras.",
    },
  ];

  return (
    <>
      <Header />
      <main className="product-page">
        <nav className="breadcrumbs" aria-label="Caminho do produto">
          <Link to="/">Início</Link>
          <span aria-hidden="true">/</span>
          <Link to={"/homem"}>
            {"Coleção"}
          </Link>
          <span aria-hidden="true">/</span>
          <strong>{product.name}</strong>
        </nav>

        <section className="product-detail-layout" aria-label={`Detalhes de ${product.name}`}>
          <div className="product-gallery">
            <div className="product-media-head">
              <span>VISTAS DA PEÇA</span>
              <span>{activeColor.name}</span>
            </div>
            {(activeProduct.packshot.endsWith("-concept.svg") || slide.id.startsWith("concept-")) && (
              <p className="product-gallery-caption">
                Visualização conceitual — não é fotografia da peça física final.
              </p>
            )}
            <div
              className={`product-main-media product-main-media--${slide.kind} product-main-media--${slide.id}`}
              aria-label={slide.kind === "duo" ? slide.alt : slide.label}
              role="group"
              tabIndex={0}
              onKeyDown={(event) => {
                if (event.key === "ArrowLeft" || event.key === "ArrowRight") {
                  event.preventDefault();
                  switchSlide(event.key === "ArrowRight" ? 1 : -1);
                }
              }}
            >
              {slide.kind === "duo" ? (
                <div className={`product-duo ${activeColor.back ? "has-back" : "has-model"}`}>
                  <figure className="product-duo-front">
                    <img src={slide.front} alt={`Frente de ${activeProduct.name}`} />
                    <figcaption>FRENTE</figcaption>
                  </figure>
                  <figure className="product-duo-secondary">
                    <img src={slide.secondary} alt={slide.secondaryLabel === "VERSO" ? `Verso de ${activeProduct.name}` : `Camiseta ${activeProduct.name} no corpo`} />
                    <figcaption>{slide.secondaryLabel}</figcaption>
                  </figure>
                </div>
              ) : slide.kind === "video" ? (
                <MotionMedia
                  key={slide.src}
                  src={slide.src}
                  poster={slide.poster}
                  alt={slide.alt}
                  priority
                />
              ) : (
                <img
                  className={
                     slide.id === "front" || slide.id === "back" || slide.id.startsWith("concept-")
                       ? "product-photo-contain"
                       : "product-photo-cover"
                   }
                  src={slide.src}
                  alt={slide.alt}
                />
              )}
              <span className="product-media-index">
                {String(activeIndex + 1).padStart(2, "0")} / {String(slides.length).padStart(2, "0")}
                <span aria-hidden="true">—</span>
                {slide.label}
              </span>
              <div className="product-stage-navigation">
                <button type="button" onClick={() => switchSlide(-1)} aria-label="Imagem anterior">
                  <ChevronLeft size={20} />
                </button>
                <button type="button" onClick={() => switchSlide(1)} aria-label="Próxima imagem">
                  <ChevronRight size={20} />
                </button>
              </div>
            </div>

            <div className="product-thumbnails" role="group" aria-label="Galeria do produto">
              {slides.map((item) => (
                <button
                  type="button"
                  key={item.id}
                  className={selectedView === item.id ? "active" : ""}
                  aria-pressed={slide.id === item.id}
                  aria-label={`Mostrar ${item.label.toLowerCase()}`}
                  onClick={() => setSelectedView(item.id)}
                >
                  <span className="product-thumb-photo">
                    {item.kind === "duo" ? (
                      <>
                        <img src={item.front} alt="" />
                        <img src={item.secondary} alt="" />
                      </>
                    ) : (
                      <img src={item.kind === "video" ? item.poster : item.src} alt="" />
                    )}
                    {item.kind === "video" && <Play size={16} fill="currentColor" aria-hidden="true" />}
                  </span>
                  <span className="product-thumb-label">{item.label}</span>
                </button>
              ))}
            </div>
          </div>

          <div className="product-buy" id="opcoes-produto">
            <Link className="product-back-link" to={"/homem"}>
              <ArrowLeft size={15} /> Voltar à coleção
            </Link>
            <div ref={buyPanelRef} className="product-primary-purchase">
              <QuickPurchase
                key={product.id}
                product={product}
                selectedSize={selectedSize}
                onSizeChange={(size) => {
                  setSelectedSize(size);
                  setStickyError("");
                }}
                onColorChange={(image) => {
                  const nextColor = product.colors.find((option) => option.image === image);
                  setSelectedColor(nextColor?.name ?? product.colors[0].name);
                  setSelectedSize("");
                  setStickyError("");
                  setSelectedView("front");
                }}
              />
            </div>
            <div className="product-accordions">
              <details open>
                <summary>Descrição da peça</summary>
                <p>{activeProduct.details}</p>
              </details>
              <details>
                <summary>Caimento e medidas</summary>
                <p>A modelagem é ampla. A tabela definitiva será confirmada após validação das peças físicas.</p>
                <Link to="/guia-de-medidas">Consultar guia de medidas →</Link>
              </details>
              <details>
                <summary>Entrega e trocas</summary>
                <p>A loja ainda está em prévia. As políticas comerciais serão publicadas antes das vendas.</p>
                <Link to="/entrega-e-trocas">Saiba mais →</Link>
              </details>
            </div>
          </div>
        </section>

        <section className="product-highlights section-shell" aria-labelledby="highlights-heading">
          <div className="product-highlights-head">
            <div>
              <span className="eyebrow">TECIDO, CAIMENTO E ACABAMENTO</span>
              <h2 id="highlights-heading">Principais <em>características.</em></h2>
            </div>
            <div className="product-highlights-arrows">
              <button
                type="button"
                aria-label="Ver características anteriores"
                onClick={() => moveFeatures(-1)}
              >
                <ChevronLeft size={20} />
              </button>
              <button
                type="button"
                aria-label="Ver próximas características"
                onClick={() => moveFeatures(1)}
              >
                <ChevronRight size={20} />
              </button>
            </div>
          </div>
          <div className="product-highlights-track" ref={featuresRef}>
            {highlights.map((feature, index) => (
              <article className="product-highlight-card" key={feature.title}>
                <div className={index === 0 ? "product-highlight-photo is-packshot" : "product-highlight-photo"}>
                  <img src={feature.image} alt={feature.alt} loading="lazy" />
                </div>
                <div className="product-highlight-description">
                  <span>0{index + 1}</span>
                  <div>
                    <h3>{feature.title}</h3>
                    <p>{feature.description}</p>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="related related-carousel section-shell" aria-labelledby="related-heading">
          <div className="related-heading">
            <div>
              <span className="eyebrow">SUA PRÓXIMA ESCOLHA</span>
              <h2 id="related-heading">A outra peça <em>do capítulo.</em></h2>
            </div>
            <div className="related-controls">
              <button
                type="button"
                aria-label="Produtos anteriores"
                onClick={() => moveRelated(-1)}
              ><ChevronLeft size={20} /></button>
              <button
                type="button"
                aria-label="Próximos produtos"
                onClick={() => moveRelated(1)}
              ><ChevronRight size={20} /></button>
            </div>
          </div>
          <div className="related-track" ref={relatedRef}>
            {products
              .filter((entry) => entry.id !== activeProduct.id)
              .map((entry, index) => (
                <div className="related-slide" key={entry.id}>
                  <ProductCard product={entry} index={index} />
                </div>
              ))}
          </div>
        </section>

        {!buyPanelVisible && buyPanelPassed && !footerVisible && (
          <div className="product-mobile-action" aria-label="Compra rápida no celular">
            <img className="product-mobile-action__thumb"
              src={activeProduct.packshot}
              alt=""
              width={90}
              height={120}
            />
            <div className="product-mobile-action__copy">
              <span>{activeProduct.name}</span>
              <strong>{formatPrice(activeProduct.price)}</strong>
            </div>
            <label className="product-mobile-action__size">
              <span className="sr-only">Selecionar tamanho</span>
              <select
                value={selectedSize}
                aria-label="Selecionar tamanho para sacola"
                onChange={(event) => {
                  setSelectedSize(event.target.value);
                  setStickyError("");
                }}
              >
                <option value="">Tam.</option>
                {activeProduct.sizes.map((size) => (
                  <option key={size} value={size}>{size}</option>
                ))}
              </select>
            </label>
            <button
              type="button"
              className="product-mobile-action__add"
              onClick={() => {
                if (!selectedSize) {
                  setStickyError("Escolha um tamanho.");
                  return;
                }
                addItem(activeProduct.id, activeColor.name, selectedSize, 1);
                setStickyError("");
              }}
            >
              Adicionar <ArrowRight size={15} aria-hidden="true" />
            </button>
            {stickyError && <span className="product-mobile-action__error" role="alert">{stickyError}</span>}
          </div>
        )}
      </main>
      <Footer />
    </>
  );
}
