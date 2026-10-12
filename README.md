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
- Imagens da campanha e do catálogo: `public/media/`.
- Favicon: `public/favicon.svg`.

As fontes da direção visual são **DM Sans** (interface, navegação, informação e preço) e **Instrument Serif** (acentos editoriais). A paleta combina creme, carvão, verde sálvia e areia.

## Antes de abrir as vendas

Esta versão é uma **prévia navegável**, não uma operação comercial. A sacola funciona localmente no navegador, mas o checkout mostra um aviso e não cobra nada. Os quatro produtos, preços, medidas e imagens demonstram a direção criativa e precisam ser conferidos com as peças físicas. É necessário cadastrar catálogo definitivo, estoque, frete, meios de pagamento, canais de atendimento e políticas comerciais reais. O vídeo do produto aparece automaticamente antes das fotos quando o campo `video` do produto receber um arquivo válido; sem vídeo, a galeria mostra apenas imagens. O hero aceita `heroVideoDesktop` e `heroVideoMobile` em `src/data/store.ts`; atualmente usa a imagem de campanha.

O bloco “Na Rua” está pronto para conteúdo de clientes, porém não inventa publicações ou perfis. Fotos e identificação de clientes devem ser adicionadas somente com autorização.

## Imagens

As sete imagens em `public/media/` foram geradas originalmente para esta prévia com o gerador de imagens da OpenAI. Direção dos prompts: campanha editorial de camisetas oversized em cidade brasileira; catálogo masculino e feminino em carvão, areia e off-white; look duplo urbano com peças identificáveis; macro de gola e textura. Sem nomes ou logotipos de marcas de referência. Se forem usadas comercialmente, confira se cada imagem representa fielmente o produto final.

## Referências criativas

O projeto combina uma abertura editorial forte, catálogo em fundo neutro, seleção de looks por pontos clicáveis, bloco para vídeo na página de produto e espaço futuro para fotos reais da comunidade. A composição e as imagens são próprias da RUVOR; não reproduzem os sites de referência.
