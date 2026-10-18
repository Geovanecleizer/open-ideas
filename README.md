# DRAUX — prévia editorial de streetwear masculino

Este projeto apresenta a **DRAUX**, uma marca brasileira de streetwear premium em desenvolvimento. O catálogo, preços e fotos atuais são demonstrativos. **Não há checkout real** nem confirmação de estoque.

## Direção visual e histórico

A página inicial foi restaurada a partir da versão Git `e39d70a92bead67c548b9efcb561d214e70f49c1` (13/10/2026), mantendo a estrutura editorial original. As alterações foram preparadas em uma branch separada para revisão antes de incorporar ao site principal.

A marca anterior exibida no código era RUVOR; a identidade pública foi atualizada para DRAUX. A seção feminina foi removida da navegação, da Home, das buscas e do catálogo demonstrativo. O endereço antigo `/mulher` apenas redireciona para `/homem`, preservando links externos antigos.

O vídeo principal mais recente foi preservado **sem alterar seus bytes**:
- `public/media/hero-ruvor-otimizado.mp4` (nome técnico legado do arquivo);
- `src/data/store.ts`: `shop.heroVideoDesktop`;
- fallback para `/media/hero-motion.mp4` em caso de erro.

**Atenção:** o vídeo e alguns arquivos de mídia vieram da fase RUVOR e podem conter elementos visuais da marca antiga. Antes de publicar DRAUX, revise cada quadro do vídeo e as fotos e substitua os materiais que exibirem outra identidade.

## Como executar

```bash
pnpm install
pnpm dev
```

Validação recomendada:

```bash
pnpm exec tsc --noEmit
pnpm test
pnpm build
```

## Estrutura

- `src/routes/index.tsx` — Home restaurada, hero em vídeo e seções editoriais.
- `src/data/store.ts` — dados do catálogo masculino e fontes de vídeo.
- `src/components/storefront.tsx` — cabeçalho, navegação, sacola e rodapé.
- `src/components/social-shop.tsx` — demonstração editorial inspirada em redes sociais, não posts reais.
- `src/styles.css` — identidade visual e responsividade.
- `public/brand/` — logotipo DRAUX desenhado em SVG, monograma, variantes claras/escuras e prancha visual; veja `public/brand/README.md`.
- `public/media/` — fotos, estudos digitais e vídeos.
- `src/routes/$page.tsx` — páginas institucionais.

O site é uma **prévia**, não uma loja operacional. Antes de vender, confirme fichas técnicas, medidas, estoque, preços, meios de pagamento, frete, atendimento, políticas comerciais, autorização de uso de mídia e registro de marca.

Nenhuma alteração no GitHub publica automaticamente o site: a publicação depende do serviço de hospedagem conectado e de sua configuração.

## Microinterações editoriais

O menu móvel agora ocupa a tela e troca imagens editoriais conforme o link em foco/hover, com Escape, foco contido e rolagem bloqueada durante a abertura. O cabeçalho realça a separação ao rolar, o contador da sacola sinaliza alterações e as amostras de cor antecipam a imagem ao passar o mouse (a seleção definitiva continua por clique). Seções abaixo da dobra ganham entrada suave com IntersectionObserver; todas as transições respeitam `prefers-reduced-motion`. Não foi adicionado cálculo de frete grátis porque a loja ainda é uma prévia sem regras logísticas reais.
