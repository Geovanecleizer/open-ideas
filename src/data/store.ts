export const shop = {
  name: "DRAUX",
  tagline: "Presença sem excesso.",
  location: "Brasil",
  checkoutEnabled: false,
  instagramUrl: "",
  // Preencha somente depois de confirmar o @ oficial, ex.: "perfil_oficial" sem @.
  instagramHandle: "",
  heroVideoDesktop: "/media/hero-ruvor-otimizado.mp4",
  heroVideoMobile: "",
  heroPoster: "/media/campaign-hero.webp",
  // Vídeo já presente no repositório. Substitua por filmagem autorizada em public/media.
  editorialVideo: "/media/product-core-sand.mp4",
  editorialPoster: "/media/catalog-sand-man.webp",
} as const;

// Ative somente quando houver uma oferta real com término definido em ISO 8601.
// Exemplo de horário de Brasília: 2026-10-20T23:59:00-03:00.
export const promotion: { enabled: boolean; label: string; endsAt: string } = {
  enabled: false,
  label: "",
  endsAt: "",
};

// Frete cortesia só pode ser mostrado após checkout, elegibilidade e regra
// comercial estarem realmente confirmados. Não habilitar com valores fictícios.
export type ShippingOffer = {
  enabled: boolean;
  minimumSubtotal: number | null;
};
export const shippingOffer: ShippingOffer = {
  enabled: false,
  minimumSubtotal: null,
};

export type Audience = "homem" | "unissex";
export type Product = {
  id: string;
  slug: string;
  name: string;
  subtitle: string;
  audience: Audience;
  price: number;
  packshot: string;
  colors: [
    { name: string; hex: string; image: string; video?: string; front?: string; back?: string; conceptBack?: string; conceptSide?: string },
    ...{ name: string; hex: string; image: string; video?: string; front?: string; back?: string; conceptBack?: string; conceptSide?: string }[],
  ];
  sizes: string[];
  images: [{ src: string; alt: string }, ...{ src: string; alt: string }[]];
  video?: string;
  details: string;
};

// CHAPTER 001 — somente duas peças autorais na vitrine.
// Off-white, areia e novas modelagens estão FORA do lançamento atual.
// Estes mockups representam DIREÇÃO DE DESIGN, não produtos confeccionados.
export const products: [Product, ...Product[]] = [
  {
    id: "draux-essential-001",
    slug: "camiseta-essential-001",
    name: "DRAUX Essential 001",
    subtitle: "Oversized boxy · preto washed",
    audience: "homem",
    price: 149, // Valor ilustrativo, não é uma oferta comercial.
    packshot: "/media/draux-essential-001-front-concept.svg",
    colors: [{
      name: "Preto washed",
      hex: "#282827",
      image: "/media/draux-essential-001-back-concept.svg",
      front: "/media/draux-essential-001-front-concept.svg",
      conceptBack: "/media/draux-essential-001-back-concept.svg",
    }],
    sizes: ["P", "M", "G", "GG"],
    images: [
      { src: "/media/draux-essential-001-front-concept.svg", alt: "Ilustração de proposta da DRAUX Essential 001, frente" },
      { src: "/media/draux-essential-001-back-concept.svg", alt: "Ilustração de proposta da DRAUX Essential 001, costas sem estampa" },
    ],
    details: "Proposta de camiseta oversized boxy em preto washed. Assinatura DRAUX discreta no peito, monograma D na manga e costas limpas. Gola mais estruturada e malha encorpada são especificações a validar em protótipo. Imagens, tamanhos e preço são ilustrativos; estoque, tecido e caimento ainda não foram confirmados.",
  },
  {
    id: "draux-signature-002",
    slug: "camiseta-signature-002",
    name: "DRAUX Signature 002",
    subtitle: "Oversized boxy · chumbo washed",
    audience: "homem",
    price: 149, // Valor ilustrativo, não é uma oferta comercial.
    packshot: "/media/draux-signature-002-front-concept.svg",
    colors: [{
      name: "Chumbo washed",
      hex: "#454541",
      image: "/media/draux-signature-002-back-concept.svg",
      front: "/media/draux-signature-002-front-concept.svg",
      conceptBack: "/media/draux-signature-002-back-concept.svg",
    }],
    sizes: ["P", "M", "G", "GG"],
    images: [
      { src: "/media/draux-signature-002-front-concept.svg", alt: "Ilustração da DRAUX Signature 002 com logotipo discreto na frente" },
      { src: "/media/draux-signature-002-back-concept.svg", alt: "Ilustração da estampa DRAUX Signature 002 nas costas" },
    ],
    details: "Proposta de camiseta oversized boxy chumbo washed, com assinatura discreta na frente. Nas costas, composição DRAUX em destaque, frase PRESENÇA SEM EXCESSO. e gráfico urbano monocromático. Estampa, lavagem e gramatura dependem de aprovação de amostras. Imagens e preço são ilustrativos; não há disponibilidade comercial confirmada.",
  },
];

/** Uma peça principal e uma de expressão — sem variações extras no Chapter 001. */
export const featuredCoreColors = ["Preto washed"] as const;
export const featuredProduct = products[0];

export function formatPrice(value: number) {
  return new Intl.NumberFormat("pt-BR", { style: "currency", currency: "BRL" }).format(value);
}

export function audienceProducts(audience: "homem") {
  return products.filter(
    (product) => product.audience === audience || product.audience === "unissex",
  );
}

export function productBySlug(slug: string) {
  return products.find((product) => product.slug === slug);
}

// Galeria centralizada: todas as PDPs usam o mesmo padrão.
// Fotos reais do verso podem ser cadastradas em product.colors[].back.
// Enquanto não houver uma foto do verso, a abertura mostra frente + peça no corpo.
export type ProductGalleryItem =
  | {
      id: "duo";
      kind: "duo";
      label: string;
      front: string;
      secondary: string;
      secondaryLabel: string;
      alt: string;
    }
  | { id: "front" | "back" | "concept-back" | "concept-side" | "model" | "detail"; kind: "image"; label: string; src: string; alt: string }
  | { id: "video"; kind: "video"; label: string; src: string; poster: string; alt: string };

export function resolveProductColor(product: Product, selectedColor: string) {
  // Cores nunca mudam a identidade ou o modelo da peça.
  const color = product.colors.find((option) => option.name === selectedColor) ?? product.colors[0];
  return { resolved: product, color };
}

export function productGallery(product: Product, selectedColor: string): ProductGalleryItem[] {
  const { resolved, color } = resolveProductColor(product, selectedColor);
  const front = color.front ?? resolved.packshot;
  const back = color.back;
  const conceptBack = color.conceptBack;
  const visualBack = back ?? conceptBack;
  const conceptSide = color.conceptSide;
  const supporting = resolved.images.find(
    (image) => image.src.includes("/detail-") || image.src.includes("/look-city"),
  );
  // Abra a galeria pela foto frontal; mantenha a composição dupla como segunda vista.
  const slides: ProductGalleryItem[] = [
    {
      id: "front",
      kind: "image",
      label: "Frente",
      src: front,
      alt: `Vista frontal de ${resolved.name} na cor ${selectedColor}`,
    },
    {
      id: "duo",
      kind: "duo",
      label: visualBack ? "Frente + costas" : "Frente + no corpo",
      front,
      secondary: visualBack ?? color.image,
      secondaryLabel: back ? "VERSO" : conceptBack ? "COSTAS · CONCEITO" : "NO CORPO",
      alt: visualBack
        ? `Conceito de frente e costas de ${resolved.name} na cor ${selectedColor}`
        : `Frente de ${resolved.name} e visualização da peça no corpo`,
    },
    ...(back
      ? ([{
          id: "back" as const,
          kind: "image" as const,
          label: "Verso",
          src: back,
          alt: `Vista traseira de ${resolved.name} na cor ${selectedColor}`,
        }] satisfies ProductGalleryItem[])
      : []),
    ...(conceptBack
      ? ([{
          id: "concept-back" as const,
          kind: "image" as const,
          label: "Costas · conceito",
          src: conceptBack,
          alt: `Ilustração conceitual do verso de ${resolved.name} na cor ${selectedColor}`,
        }] satisfies ProductGalleryItem[])
      : []),
    ...(conceptSide
      ? ([{
          id: "concept-side" as const,
          kind: "image" as const,
          label: "Lateral · conceito",
          src: conceptSide,
          alt: `Ilustração conceitual da lateral de ${resolved.name} na cor ${selectedColor}`,
        }] satisfies ProductGalleryItem[])
      : []),
    ...(color.image !== visualBack ? [{
      id: "model" as const,
      kind: "image" as const,
      label: "No corpo · referência",
      src: color.image,
      alt: `Referência editorial de ${resolved.name} na cor ${selectedColor}`,
    }] : []),
    ...(supporting
      ? ([{
          id: "detail" as const,
          kind: "image" as const,
          label: supporting.src.includes("detail-") ? "Detalhe" : "Editorial",
          src: supporting.src,
          alt: supporting.alt,
        }] satisfies ProductGalleryItem[])
      : []),
    ...(color.video || resolved.video
      ? ([{
          id: "video" as const,
          kind: "video" as const,
          label: "Em movimento",
          src: color.video ?? resolved.video!,
          poster: color.image,
          alt: `Vídeo editorial de ${resolved.name}`,
        }] satisfies ProductGalleryItem[])
      : []),
  ];
  return slides;
}

/** Filter collection cards by their selected variant, not by the default thumbnail.
 *  Avoid two cards showing the same resolved colour when the collection contains
 *  separately listed colour variants of a single cut.
 */
export function filteredCollectionProducts(
  audience: "homem",
  color: string,
  size: string,
  sort: "featured" | "price-asc" | "price-desc",
): Product[] {
  const seen = new Set<string>();
  const matching = audienceProducts(audience).filter((product) => {
    if (color !== "todas" && !product.colors.some((option) => option.name === color)) {
      return false;
    }
    if (size !== "todos" && !product.sizes.includes(size)) return false;
    if (color !== "todas") {
      const variantId = resolveProductColor(product, color).resolved.id;
      if (seen.has(variantId)) return false;
      seen.add(variantId);
    }
    return true;
  });
  if (sort === "price-asc") {
    return matching.sort(
      (a, b) =>
        resolveProductColor(a, color).resolved.price - resolveProductColor(b, color).resolved.price,
    );
  }
  if (sort === "price-desc") {
    return matching.sort(
      (a, b) =>
        resolveProductColor(b, color).resolved.price - resolveProductColor(a, color).resolved.price,
    );
  }
  return matching;
}
