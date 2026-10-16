export const shop = {
  name: "RUVOR",
  tagline: "Essenciais para viver a rua.",
  location: "Belo Horizonte, Brasil",
  checkoutEnabled: false,
  instagramUrl: "",
  // Preencha somente depois de confirmar o @ oficial, ex.: "perfil_oficial" sem @.
  instagramHandle: "",
  // Arquivo otimizado enviado pelo proprietário. Se ainda não estiver no repo,
  // a Home reproduz o vídeo anterior como alternativa.
  heroVideoDesktop: "/media/hero-ruvor-otimizado.mp4",
  heroVideoFallback: "/media/product-core-black.mp4",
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

export type Audience = "homem" | "mulher" | "unissex";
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

export const products: [Product, ...Product[]] = [
  {
    id: "rv-001",
    packshot: "/media/packshot-core-black.webp",
    slug: "camiseta-core-preto",
    name: "Camiseta Core",
    subtitle: "Oversized · preto washed",
    audience: "unissex",
    price: 149,
    colors: [
      {
        name: "Preto washed",
        hex: "#2c2a29",
        image: "/media/catalog-charcoal-man.webp",
        video: "/media/product-core-black.mp4",
        conceptBack: "/media/core-conceito-preto-washed-costas.svg",
        conceptSide: "/media/core-conceito-preto-washed-lateral.svg",
      },
      {
        name: "Areia",
        hex: "#c8b9a4",
        image: "/media/catalog-sand-man.webp",
        video: "/media/product-core-sand.mp4",
      },
      {
        name: "Off-white",
        hex: "#ebe6dd",
        image: "/media/core-conceito-offwhite-no-corpo.svg",
        front: "/media/core-conceito-offwhite-frente.svg",
        conceptBack: "/media/core-conceito-offwhite-costas.svg",
        conceptSide: "/media/core-conceito-offwhite-lateral.svg",
      },
      {
        name: "Chumbo",
        hex: "#51545a",
        image: "/media/core-conceito-chumbo-no-corpo.svg",
        front: "/media/core-conceito-chumbo-frente.svg",
        conceptBack: "/media/core-conceito-chumbo-costas.svg",
        conceptSide: "/media/core-conceito-chumbo-lateral.svg",
      },
    ],
    sizes: ["P", "M", "G", "GG"],
    images: [
      { src: "/media/catalog-charcoal-man.webp", alt: "Modelo vestindo camiseta oversized preta" },
      {
        src: "/media/catalog-charcoal-woman.webp",
        alt: "Modelo vestindo camiseta preta em outro caimento",
      },
      {
        src: "/media/detail-collar.webp",
        alt: "Detalhe editorial da gola e textura da camiseta preta",
      },
      { src: "/media/look-city.webp", alt: "Camiseta preta em look urbano" },
    ],
    video: "/media/product-core-black.mp4",
    details:
      "Uma silhueta ampla e limpa para combinar do seu jeito. Imagens, valores e medidas desta prévia são ilustrativos.",
  },
  {
    id: "rv-002",
    packshot: "/media/packshot-core-sand.webp",
    slug: "camiseta-core-areia",
    name: "Camiseta Core Areia",
    subtitle: "Oversized · areia",
    audience: "unissex",
    price: 149,
    colors: [
      {
        name: "Areia",
        hex: "#c8b9a4",
        image: "/media/catalog-sand-man.webp",
        video: "/media/product-core-sand.mp4",
      },
      {
        name: "Preto washed",
        hex: "#2c2a29",
        image: "/media/catalog-charcoal-man.webp",
        video: "/media/product-core-black.mp4",
      },

      {
        name: "Off-white",
        hex: "#ebe6dd",
        image: "/media/core-conceito-offwhite-no-corpo.svg",
        front: "/media/core-conceito-offwhite-frente.svg",
        conceptBack: "/media/core-conceito-offwhite-costas.svg",
        conceptSide: "/media/core-conceito-offwhite-lateral.svg",
      },
      {
        name: "Chumbo",
        hex: "#51545a",
        image: "/media/core-conceito-chumbo-no-corpo.svg",
        front: "/media/core-conceito-chumbo-frente.svg",
        conceptBack: "/media/core-conceito-chumbo-costas.svg",
        conceptSide: "/media/core-conceito-chumbo-lateral.svg",
      },
    ],
    sizes: ["P", "M", "G", "GG"],
    images: [
      { src: "/media/catalog-sand-man.webp", alt: "Modelo vestindo camiseta oversized areia" },
      { src: "/media/look-city.webp", alt: "Look urbano com camisetas RUVOR" },
    ],
    video: "/media/product-core-sand.mp4",
    details:
      "Tom neutro e modelagem solta para uma proposta de uso diário. Imagens, valores e medidas desta prévia são ilustrativos.",
  },
  {
    id: "rv-005",
    packshot: "/media/core-conceito-offwhite-frente.svg",
    slug: "camiseta-core-offwhite",
    name: "Camiseta Core Off-white",
    subtitle: "Oversized · off-white · visual conceitual",
    audience: "unissex",
    price: 149,
    colors: [
      {
        name: "Off-white",
        hex: "#ebe6dd",
        image: "/media/core-conceito-offwhite-no-corpo.svg",
        front: "/media/core-conceito-offwhite-frente.svg",
        conceptBack: "/media/core-conceito-offwhite-costas.svg",
        conceptSide: "/media/core-conceito-offwhite-lateral.svg",
      },
      {
        name: "Preto washed",
        hex: "#2c2a29",
        image: "/media/catalog-charcoal-man.webp",
        video: "/media/product-core-black.mp4",
        conceptBack: "/media/core-conceito-preto-washed-costas.svg",
        conceptSide: "/media/core-conceito-preto-washed-lateral.svg",
      },
      {
        name: "Areia",
        hex: "#c8b9a4",
        image: "/media/catalog-sand-man.webp",
        video: "/media/product-core-sand.mp4",
      },
      {
        name: "Chumbo",
        hex: "#51545a",
        image: "/media/core-conceito-chumbo-no-corpo.svg",
        front: "/media/core-conceito-chumbo-frente.svg",
        conceptBack: "/media/core-conceito-chumbo-costas.svg",
        conceptSide: "/media/core-conceito-chumbo-lateral.svg",
      },
    ],
    sizes: ["P", "M", "G", "GG"],
    images: [
      { src: "/media/core-conceito-offwhite-no-corpo.svg", alt: "Simulação ilustrativa de camiseta Core off-white no corpo" },
      { src: "/media/detail-core-offwhite-concept.svg", alt: "Ilustração conceitual de acabamento e gola em off-white" },
    ],
    details: "Estudo de cor e visualização digital. Imagens, preços e medidas são ilustrativos; esta cor não representa estoque confirmado e o checkout está desativado.",
  },
  {
    id: "rv-006",
    packshot: "/media/core-conceito-chumbo-frente.svg",
    slug: "camiseta-core-chumbo",
    name: "Camiseta Core Chumbo",
    subtitle: "Oversized · chumbo · visual conceitual",
    audience: "unissex",
    price: 149,
    colors: [
      {
        name: "Chumbo",
        hex: "#51545a",
        image: "/media/core-conceito-chumbo-no-corpo.svg",
        front: "/media/core-conceito-chumbo-frente.svg",
        conceptBack: "/media/core-conceito-chumbo-costas.svg",
        conceptSide: "/media/core-conceito-chumbo-lateral.svg",
      },
      {
        name: "Preto washed",
        hex: "#2c2a29",
        image: "/media/catalog-charcoal-man.webp",
        video: "/media/product-core-black.mp4",
        conceptBack: "/media/core-conceito-preto-washed-costas.svg",
        conceptSide: "/media/core-conceito-preto-washed-lateral.svg",
      },
      {
        name: "Areia",
        hex: "#c8b9a4",
        image: "/media/catalog-sand-man.webp",
        video: "/media/product-core-sand.mp4",
      },
      {
        name: "Off-white",
        hex: "#ebe6dd",
        image: "/media/core-conceito-offwhite-no-corpo.svg",
        front: "/media/core-conceito-offwhite-frente.svg",
        conceptBack: "/media/core-conceito-offwhite-costas.svg",
        conceptSide: "/media/core-conceito-offwhite-lateral.svg",
      },
    ],
    sizes: ["P", "M", "G", "GG"],
    images: [
      { src: "/media/core-conceito-chumbo-no-corpo.svg", alt: "Simulação ilustrativa de camiseta Core chumbo no corpo" },
      { src: "/media/detail-core-chumbo-concept.svg", alt: "Ilustração conceitual de acabamento e gola em chumbo" },
    ],
    details: "Estudo de cor e visualização digital. Imagens, preços e medidas são ilustrativos; esta cor não representa estoque confirmado e o checkout está desativado.",
  },
  {
    id: "rv-003",
    packshot: "/media/packshot-relaxed-offwhite.webp",
    slug: "camiseta-relaxed-offwhite",
    name: "Camiseta Relaxed",
    subtitle: "Ampla · off-white",
    audience: "mulher",
    price: 139,
    colors: [
      {
        name: "Off-white",
        hex: "#e9e3d8",
        image: "/media/catalog-bone-woman.webp",
        video: "/media/product-relaxed-offwhite.mp4",
      },
      {
        name: "Preto washed",
        hex: "#2c2a29",
        image: "/media/catalog-charcoal-woman.webp",
        video: "/media/product-relaxed-black.mp4",
      },
    ],
    sizes: ["P", "M", "G", "GG"],
    images: [
      { src: "/media/catalog-bone-woman.webp", alt: "Modelo vestindo camiseta ampla off-white" },
      { src: "/media/look-city.webp", alt: "Camiseta off-white em cena urbana" },
    ],
    video: "/media/product-relaxed-offwhite.mp4",
    details:
      "Proposta de camiseta ampla para composições sem esforço. Imagens, valores e medidas desta prévia são ilustrativos.",
  },
  {
    id: "rv-004",
    packshot: "/media/packshot-relaxed-black.webp",
    slug: "camiseta-relaxed-preto",
    name: "Camiseta Relaxed Preto",
    subtitle: "Ampla · preto washed",
    audience: "mulher",
    price: 139,
    colors: [
      {
        name: "Preto washed",
        hex: "#2c2a29",
        image: "/media/catalog-charcoal-woman.webp",
        video: "/media/product-relaxed-black.mp4",
      },
      {
        name: "Off-white",
        hex: "#e9e3d8",
        image: "/media/catalog-bone-woman.webp",
        video: "/media/product-relaxed-offwhite.mp4",
      },
    ],
    sizes: ["P", "M", "G", "GG"],
    images: [
      { src: "/media/catalog-charcoal-woman.webp", alt: "Modelo vestindo camiseta preta relaxed" },
      { src: "/media/detail-collar.webp", alt: "Detalhe editorial de camiseta preta" },
    ],
    video: "/media/product-relaxed-black.mp4",
    details:
      "A mesma linguagem essencial em preto washed. Imagens, valores e medidas desta prévia são ilustrativos.",
  },
  {
    id: "rv-007",
    packshot: "/media/core-conceito-oliva-frente.svg",
    slug: "camiseta-core-oliva",
    name: "Camiseta Core Oliva",
    subtitle: "Oversized · verde oliva · estudo visual",
    audience: "unissex",
    price: 149,
    colors: [
      {
        name: "Verde oliva",
        hex: "#525945",
        image: "/media/core-conceito-oliva-no-corpo.svg",
        front: "/media/core-conceito-oliva-frente.svg",
      },
    ],
    sizes: ["P", "M", "G", "GG"],
    images: [
      { src: "/media/core-conceito-oliva-no-corpo.svg", alt: "Ilustração digital masculina da camiseta Core Verde Oliva" },
    ],
    details:
      "Estudo de cor da linha Core. Imagem e preço são ilustrativos; esta cor ainda não representa produto fabricado ou estoque disponível.",
  },
  {
    id: "rv-008",
    packshot: "/media/core-conceito-marrom-frente.svg",
    slug: "camiseta-core-marrom",
    name: "Camiseta Core Marrom",
    subtitle: "Oversized · marrom · estudo visual",
    audience: "unissex",
    price: 149,
    colors: [
      {
        name: "Marrom",
        hex: "#685447",
        image: "/media/core-conceito-marrom-no-corpo.svg",
        front: "/media/core-conceito-marrom-frente.svg",
      },
    ],
    sizes: ["P", "M", "G", "GG"],
    images: [
      { src: "/media/core-conceito-marrom-no-corpo.svg", alt: "Ilustração digital masculina da camiseta Core Marrom" },
    ],
    details:
      "Estudo de cor da linha Core. Imagem e preço são ilustrativos; esta cor ainda não representa produto fabricado ou estoque disponível.",
  },
];

/** Cores incluídas na seção editorial da Home; sem estoque ou preço definitivo. */
export const featuredCoreColors = ["Preto washed", "Off-white", "Chumbo"] as const;
export const featuredProduct = products[0];

export function formatPrice(value: number) {
  return new Intl.NumberFormat("pt-BR", { style: "currency", currency: "BRL" }).format(value);
}

export function audienceProducts(audience: "homem" | "mulher") {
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
  const resolved =
    product.colors[0].name === selectedColor
      ? product
      : products.find(
          (candidate) =>
            candidate.audience === product.audience && candidate.colors[0].name === selectedColor,
        ) ?? product;
  const color =
    resolved.colors.find((option) => option.name === selectedColor) ??
    product.colors.find((option) => option.name === selectedColor) ??
    product.colors[0];
  return { resolved, color };
}

export function productGallery(product: Product, selectedColor: string): ProductGalleryItem[] {
  const { resolved, color } = resolveProductColor(product, selectedColor);
  const front = color.front ?? resolved.packshot;
  const back = color.back;
  const conceptBack = color.conceptBack;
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
      label: back ? "Frente + verso" : "Frente + no corpo",
      front,
      secondary: back ?? color.image,
      secondaryLabel: back ? "VERSO" : "NO CORPO",
      alt: back
        ? `Frente e verso de ${resolved.name} na cor ${selectedColor}`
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
    {
      id: "model",
      kind: "image",
      label: color.image.includes("-conceito-") ? "No corpo · conceito" : "No corpo",
      src: color.image,
      alt: `Camiseta ${resolved.name} na cor ${selectedColor} no corpo`,
    },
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
  audience: "homem" | "mulher",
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
