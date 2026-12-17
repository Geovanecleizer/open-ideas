# DRAUX | Prévia da coleção

A página inicial termina no título LATEST. O botão SHOP NOW abre /colecao com cinco peças. As vitrines da página inicial compartilham o catálogo de 21 referências. Os endereços antigos de produtos continuam disponíveis. A home anterior pode ser consultada em /?chapter=001.

## Fotografias

A prévia carrega as fotos públicas do catálogo de referência da LFDY consultado em 16/12/2026. URLs externas podem mudar. Para visualizar com fotos locais, copie o conteúdo da pasta images da versão offline para public/lookbook e defina VITE_DRAUX_LOCAL=true antes de iniciar o projeto. As imagens não estão versionadas.

Antes do uso comercial, substitua a mídia e os itens de referência pelos produtos da marca ou confirme a autorização de uso. Preços em euros e especificações são ilustrativos. A sacola não envia pedidos e não processa pagamentos. As páginas de prévia usam noindex.

## Vídeos de produto

A última posição de cada galeria aceita uma prévia temporária pelo botão Testar vídeo. Para colocar um vídeo fixo, salve um arquivo MP4 em public/videos, encontre o slug da peça em src/shop/catalog.json e preencha video com o caminho público, por exemplo /videos/moletom.mp4. Refaça o build. Prefira H.264 e áudio AAC.

## Validação

Use pnpm install --no-frozen-lockfile (o lockfile original diverge do manifesto), pnpm exec tsc --noEmit, pnpm test e pnpm build. Para desenvolvimento, use pnpm dev. O build é destinado ao ambiente Cloudflare da configuração Lovable. O comando vite preview da configuração original procura dist/server/server.js em vez de .output/server/index.mjs.
