/**
 * Curadoria manual das marcações DRAUX.
 *
 * Marcar a marca NÃO dá autorização automática de republicação.
 * Antes de publicar um post, confirme permissão da pessoa, que a peça é DRAUX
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
  wearingDrauxConfirmed: boolean;
  approved: boolean;
};

// Sem clientes ou marcações reais aprovadas por enquanto.
// Adicione novas entradas aqui após a curadoria. Não use os exemplos abaixo.
export const communityPosts: CommunityPost[] = [];

export const communityPreview = [
  { id: "preview-core", image: "/media/catalog-charcoal-man.webp", alt: "Referência editorial masculina com camiseta preta" },
  { id: "preview-sand", image: "/media/draux-signature-002-back-concept.svg", alt: "Arte conceitual da Signature 002 com estampa DRAUX" },
  { id: "preview-city", image: "/media/collection-man-editorial.webp", alt: "Fotografia editorial masculina em ambiente urbano" },
  { id: "preview-detail", image: "/media/detail-collar.webp", alt: "Detalhe de gola e tecido da coleção em estudo" },
] as const;

const instagramHandle = /^[a-z\d._]{1,30}$/i;

export function approvedCommunityPosts(posts: readonly CommunityPost[] = communityPosts) {
  return posts
    .filter(
      (post) =>
        post.approved &&
        post.permissionConfirmed &&
        post.wearingDrauxConfirmed &&
        Boolean(post.image.trim()) &&
        instagramHandle.test(post.handle.replace(/^@/, "")) &&
        Number.isFinite(Date.parse(post.publishedAt)),
    )
    .slice()
    .sort((a, b) => Date.parse(b.publishedAt) - Date.parse(a.publishedAt));
}
