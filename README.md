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

## Chapter 001 — lançamento enxuto

A DRAUX apresenta **duas e somente duas propostas de camisetas**, ambas masculinas:

1. **DRAUX Essential 001** — preto washed, oversized boxy, wordmark DRAUX discreto, monograma D na manga e costas limpas.
2. **DRAUX Signature 002** — chumbo washed, mesma direção de silhueta, assinatura pequena na frente e composição DRAUX / PRESENÇA SEM EXCESSO. nas costas.

A vitrine principal contém **dois cards**, sem variantes areia/off-white, filtros de catálogo ou uma grade de quatro produtos. A Home mostra o vídeo preservado, o lançamento Chapter 001, as duas propostas e a narrativa da marca. As rotas `/colecao` e `/homem` apresentam a mesma seleção; `/produto/camiseta-essential-001` e `/produto/camiseta-signature-002` são as páginas das peças. Slugs antigos não são mais apresentados na vitrine.

**Arte conceitual:** `public/media/draux-{essential-001,signature-002}-{front,back}-concept.svg`. São ilustrações de design feitas para a organização do site, **não são fotos de peças produzidas**. A cor off-white fica fora desta fase e só deve retornar quando houver uma decisão de produção.

**Commerce:** valores e tamanhos continuam ilustrativos; há seleção em sacola demonstrativa sem checkout ativo. A chave local da sacola foi alterada para não misturar modelos legados com as duas peças do novo capítulo. Frete cortesia continua desativado enquanto não houver política real.

**Próximas etapas comerciais:** aprovar protótipos, validar caimento e gramatura, produzir fotografias de frente/costas e editorial com as peças físicas, confirmar valores, grade, estoque e logística. Revisar o vídeo hero legado, que ainda pode conter elementos RUVOR.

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

- `src/routes/index.tsx` — Home Chapter 001, vídeo preservado e apenas duas peças.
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

## Atualização de vitrine e compra no mobile

- **Foto no corpo:** já aparecia no hover de desktop; agora há também alternância por toque e deslize horizontal na foto de cada card. Imagens demonstrativas não devem ser apresentadas como prova física do tecido.
- **Compra rápida:** ao passar o mouse sobre o card aparece a régua de tamanhos realmente declarados no catálogo. No toque, o botão + revela os tamanhos; clicar no tamanho adiciona a peça à sacola demonstrativa. O modal Mais preserva ajustes de cor e quantidade.
- **Barra de compra móvel:** surge apenas após a seção de compra passar pela tela, desaparece perto do rodapé e contém miniatura, tamanho e botão funcional. Compartilha seleção de tamanho com a compra principal.
- **Grade da coleção:** editorial (duas colunas desktop) ou compacta (quatro), com 1/2 colunas no celular. Disponível em /homem e /colecao.
- **Frete cortesia:** o cálculo e a régua estão preparados em `src/lib/shipping.ts` e `src/data/store.ts`, porém **desativados**. Só ativar após definir política real, valor mínimo elegível, regiões abrangidas e checkout ativo; os preços e frete atuais não são propostas comerciais.

Valide `pnpm test`, `pnpm exec tsc --noEmit` e `pnpm build` após instalar as dependências. Testar interações por toque, tamanhos e comportamento do rodapé em aparelhos reais.
