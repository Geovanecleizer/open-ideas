/**
 * Curadoria manual das marcações RUVOR.
 *
 * Marcar a marca NÃO dá autorização automática de republicação.
 * Antes de publicar um post, confirme permissão da pessoa, que a peça é RUVOR
 * e que o perfil/link pertencem à postagem correta.
 */
export type CommunityPost = {
  id: string;
  image: string;
  alt: string;
  handle: string; // Ex.: "pessoa.real", sem criar perfis fictícios.
  publishedAt: string; // ISO 8601 para organizar mais recente primeiro.
  postUrl?: string;
  caption?: string;
  permissionConfirmed: boolean;
  wearingRuvorConfirmed: boolean;
  approved: boolean;
};

// Sem clientes ou marcações reais aprovadas por enquanto.
// Adicione novas entradas aqui após a curadoria. Não use os exemplos abaixo.
export const communityPosts: CommunityPost[] = [];

export const communityPreview = [
  {
    id: "preview-denim",
    image: "/media/street-style-denim.webp",
    alt: "Referência de estilo: look com blusa de poá e jeans amplo diante de fachada urbana",
  },
  {
    id: "preview-leather",
    image: "/media/street-style-leather.webp",
    alt: "Referência de estilo: jaqueta preta e calça camuflada em cenário industrial",
  },
  {
    id: "preview-textures",
    image: "/media/street-style-textures.webp",
    alt: "Referência de estilo: jaqueta marrom e jeans amplo em ambiente arquitetônico",
  },
  {
    id: "preview-green",
    image: "/media/street-style-green.webp",
    alt: "Referência de estilo: look verde e azul com calça jeans ampla em cenário urbano",
  },
] as const;

const instagramHandle = /^[a-z\d._]{1,30}$/i;

export function approvedCommunityPosts(posts: readonly CommunityPost[] = communityPosts) {
  return posts
    .filter(
      (post) =>
        post.approved &&
        post.permissionConfirmed &&
        post.wearingRuvorConfirmed &&
        Boolean(post.image.trim()) &&
        instagramHandle.test(post.handle.replace(/^@/, "")) &&
        Number.isFinite(Date.parse(post.publishedAt)),
    )
    .slice()
    .sort((a, b) => Date.parse(b.publishedAt) - Date.parse(a.publishedAt));
}
