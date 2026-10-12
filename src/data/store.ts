export const shop = {
  name: "RUVOR",
  tagline: "Essenciais para viver a rua.",
  location: "Belo Horizonte, Brasil",
  checkoutEnabled: false,
  instagramUrl: "",
  heroVideoDesktop: "/media/hero-motion.mp4",
  heroVideoMobile: "",
  heroPoster: "/media/campaign-hero.webp",
  // Troque os dois caminhos abaixo por vídeos próprios da RUVOR em public/media.
  editorialVideo: "/media/ruvor_editorial_candidato.mp4",
  editorialFallbackVideo: "/media/product-core-sand.mp4",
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
    { name: string; hex: string; image: string; video?: string },
    ...{ name: string; hex: string; image: string; video?: string }[],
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
      },
      {
        name: "Areia",
        hex: "#c8b9a4",
        image: "/media/catalog-sand-man.webp",
        video: "/media/product-core-sand.mp4",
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
];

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
