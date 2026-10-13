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

export const Route = createFileRoute("/produto/$slug")({ component: ProductPage });

function ProductPage() {
  const { slug } = Route.useParams();
  const product = productBySlug(slug);
  const [selectedColor, setSelectedColor] = useState(product?.colors[0].name ?? "");
  const [selectedView, setSelectedView] = useState<ProductGalleryItem["id"]>("front");
  const featuresRef = useRef<HTMLDivElement>(null);
  const relatedRef = useRef<HTMLDivElement>(null);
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

  // A mesma rota pode permanecer montada durante a navegação entre camisetas.
  useEffect(() => {
    setSelectedColor(product?.colors[0].name ?? "");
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
  const supporting = activeProduct.images.find(
    (image) => image.src.includes("/detail-") || image.src.includes("/look-city"),
  );
  const highlights = [
    {
      image: front,
      alt: `Camiseta ${activeProduct.name} isolada`,
      title: "A peça por inteiro",
      description: "Visualização limpa da silhueta e da cor selecionada.",
    },
    {
      image: activeColor.image,
      alt: `Caimento da camiseta ${activeProduct.name} no corpo`,
      title: "Veja no corpo",
      description: "Uma referência visual do caimento e das proporções.",
    },
    {
      image: supporting?.src ?? activeProduct.images[0].src,
      alt: supporting?.alt ?? `Editorial com ${activeProduct.name}`,
      title: supporting?.src.includes("/detail-") ? "De perto" : "Outros ângulos",
      description: supporting?.src.includes("/detail-")
        ? "Imagem editorial aproximada para conhecer o acabamento."
        : "Outra composição para descobrir possibilidades de uso.",
    },
  ];

  return (
    <>
      <Header />
      <main className="product-page">
        <nav className="breadcrumbs" aria-label="Caminho do produto">
          <Link to="/">Início</Link>
          <span aria-hidden="true">/</span>
          <Link to={product.audience === "mulher" ? "/mulher" : "/homem"}>
            {product.audience === "mulher" ? "Mulher" : "Coleção"}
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
                  className={slide.id === "front" || slide.id === "back" ? "product-photo-contain" : "product-photo-cover"}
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
            <p className="product-gallery-caption">Imagens ilustrativas da coleção. Confira o produto físico antes da venda.</p>
          </div>

          <div className="product-buy" id="opcoes-produto">
            <Link className="product-back-link" to={product.audience === "mulher" ? "/mulher" : "/homem"}>
              <ArrowLeft size={15} /> Voltar à coleção
            </Link>
            <QuickPurchase
              key={product.id}
              product={product}
              onColorChange={(image) => {
                const nextColor = product.colors.find((option) => option.image === image);
                setSelectedColor(nextColor?.name ?? product.colors[0].name);
                setSelectedView("front");
              }}
            />
            <div className="product-trust-row" aria-label="Informações da prévia">
              <span>Modelagem ampla</span>
              <span>Guia de medidas</span>
              <span>Prévia da coleção</span>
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
              <h2 id="related-heading">Você também pode <em>gostar.</em></h2>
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

        <section className="complete-look section-shell" aria-labelledby="complete-look-heading">
          <div className="complete-look-heading">
            <span className="eyebrow">CURADORIA RUVOR</span>
            <h2 id="complete-look-heading">Complete seu <em>look.</em></h2>
            <p>Comece pela sua camiseta favorita e explore outras cores e modelagens da coleção.</p>
          </div>
          <div className="complete-look-layout">
            <Link
              className="complete-look-feature"
              to="/produto/$slug"
              params={{ slug: activeProduct.slug }}
              aria-label={`Ver ${activeProduct.name}, a peça principal`}
            >
              <div className="complete-look-feature-image">
                <img src={front} alt={`Camiseta ${activeProduct.name} na cor ${activeColor.name}`} loading="lazy" />
                <span>PEÇA PRINCIPAL</span>
              </div>
              <div className="complete-look-product-info">
                <div><strong>{activeProduct.name}</strong><span>{activeColor.name}</span></div>
                <b>{formatPrice(activeProduct.price)}</b>
              </div>
            </Link>
            <div className="complete-look-options">
              {products.filter((entry) => entry.id !== activeProduct.id).map((entry) => (
                <Link
                  key={entry.id}
                  to="/produto/$slug"
                  params={{ slug: entry.slug }}
                  className="complete-look-option"
                  aria-label={`Conhecer ${entry.name}`}
                >
                  <div className="complete-look-option-photo">
                    <img src={entry.packshot} alt={`${entry.name} isolada`} loading="lazy" />
                    <ArrowRight size={18} aria-hidden="true" />
                  </div>
                  <div className="complete-look-product-info">
                    <div><strong>{entry.name}</strong><span>{entry.subtitle}</span></div>
                    <b>{formatPrice(entry.price)}</b>
                  </div>
                </Link>
              ))}
              <div className="complete-look-note">
                <span className="eyebrow">ENCONTRE SEU CAIMENTO</span>
                <p>Por enquanto, a coleção reúne camisetas. Outras peças serão apresentadas quando estiverem disponíveis.</p>
                <Link to="/guia-de-medidas" className="arrow-link">Ver guia de medidas <ArrowRight size={16}/></Link>
              </div>
            </div>
          </div>
        </section>
        <div className="product-mobile-action">
          <div>
            <span>{activeProduct.name}</span>
            <strong>{formatPrice(activeProduct.price)}</strong>
          </div>
          <a href="#opcoes-produto">Escolher tamanho <ArrowRight size={16} /></a>
        </div>
      </main>
      <Footer />
    </>
  );
}
