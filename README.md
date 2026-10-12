# RUVOR — loja virtual em prévia

Loja editorial de streetwear para a RUVOR, com coleções Homem e Mulher, páginas de produto, busca, filtros, sacola de demonstração, seção interativa “shop the look” e páginas institucionais. O projeto usa TanStack Start e mantém a estrutura compatível com o repositório conectado ao Lovable.

## Rodar

```bash
pnpm install
pnpm dev
```

Validação: `pnpm build`, `pnpm exec tsc --noEmit` e `pnpm test`.

## Onde trocar conteúdo

- Produtos, preços ilustrativos, cores, tamanhos e caminhos das imagens: `src/data/store.ts`.
- Textos e blocos da página inicial: `src/routes/index.tsx`.
- Layout, tipografia e responsividade: `src/styles.css`.
- Páginas informativas: `src/routes/$page.tsx`.
- Imagens e vídeos editoriais da campanha e do catálogo: `public/media/`.
- Fontes locais e licenças: `public/fonts/`.
- Favicon: `public/favicon.svg`.

As fontes da direção visual são **Archivo** (títulos e wordmark), **Manrope** (navegação, interface, informação e preço) e **Bodoni Moda** (acentos editoriais em itálico). Os arquivos estão no projeto para carregar mesmo quando o Google Fonts não estiver disponível. A paleta combina creme, carvão, verde sálvia e areia.

## Antes de abrir as vendas

Esta versão é uma **prévia navegável**, não uma operação comercial. A sacola funciona localmente no navegador, mas o checkout mostra um aviso e não cobra nada. Os quatro produtos, preços, medidas e imagens demonstram a direção criativa e precisam ser conferidos com as peças físicas. É necessário cadastrar catálogo definitivo, estoque, frete, meios de pagamento, canais de atendimento e políticas comerciais reais.

O banner e cada página de produto já têm vídeos MP4 curtos. São **animações editoriais criadas a partir das imagens**, não filmagens de peças físicas. Substitua-os por filmagens reais nas mesmas rotas ou altere os campos `heroVideoDesktop`, `heroVideoMobile` e `video` de cada produto em `src/data/store.ts`. A galeria mostra o vídeo antes das fotos, e os cards exibem o vídeo ao passar o cursor.

A faixa de texto em movimento está ativa. O contador de oferta fica oculto até existir uma promoção verdadeira: preencha `promotion.label` e `promotion.endsAt` (data e hora com fuso, por exemplo `-03:00`) e marque `promotion.enabled: true` em `src/data/store.ts`. Ele desaparece automaticamente ao chegar ao prazo; não há desconto ou urgência fictícia.

O bloco “Na Rua” está pronto para conteúdo de clientes, porém não inventa publicações ou perfis. Fotos e identificação de clientes devem ser adicionadas somente com autorização.

## Imagens

As imagens em `public/media/` foram geradas originalmente para esta prévia com o gerador de imagens da OpenAI. Direção dos prompts: campanha editorial de camisetas oversized em cidade brasileira; catálogo masculino e feminino em carvão, areia e off-white; modelos para as categorias; look duplo urbano com peças identificáveis; macro de gola e textura; quatro camisetas isoladas em fundo cinza (`packshot-*.webp`). Sem nomes ou logotipos de marcas de referência. Antes do uso comercial, confira se cada imagem representa fielmente o produto final.

## Refinamento visual — outubro de 2026

A Home separa os dois banners de categoria da vitrine, que contém exclusivamente produtos. As camisetas isoladas aparecem em quatro colunas no computador e duas no celular. O botão + abre uma compra rápida com seleção de cor, tamanho e quantidade; as amostras de cor dos cartões também atualizam foto, nome e link. O manifesto de abertura foi reduzido e a tipografia usa pesos e espaçamentos mais leves.

O componente `src/components/motion-media.tsx` mantém uma imagem independente abaixo de cada vídeo. Só revela o vídeo após o evento de reprodução, volta à imagem durante pausa/buffering e falhas, respeita movimento reduzido e oferece pausa manual. A seção “Feita para se mover” usa `product-core-sand.mp4`, conforme a escolha do projeto. A mídia do produto em destaque acompanha a cor selecionada.

Regressões cobertas: autoplay bloqueado, falha de vídeo, buffering, pausa manual, movimento reduzido, compra rápida, seleção de tamanho e funcionamento da sacola quando o navegador bloqueia armazenamento local.

## Referências criativas

O projeto combina uma abertura editorial forte, catálogo em fundo neutro, seleção de looks por pontos clicáveis, bloco para vídeo na página de produto e espaço futuro para fotos reais da comunidade. A composição e as imagens são próprias da RUVOR; não reproduzem os sites de referência.
