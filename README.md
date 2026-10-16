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

O banner e cada página de produto já têm vídeos MP4 curtos. São **animações editoriais criadas a partir das imagens**, não filmagens de peças físicas. Substitua-os por filmagens reais nas mesmas rotas ou altere os campos `heroVideoDesktop`, `heroVideoMobile` e `video` de cada produto em `src/data/store.ts`. A galeria inclui o vídeo como uma das vistas e os cards exibem a foto da peça no corpo ao passar o cursor, preservando o packshot como imagem principal.

A faixa de texto em movimento está ativa, deslocando-se **da direita para a esquerda**. O contador de oferta fica oculto até existir uma promoção verdadeira: preencha `promotion.label` e `promotion.endsAt` (data e hora com fuso, por exemplo `-03:00`) e marque `promotion.enabled: true` em `src/data/store.ts`. Ele desaparece automaticamente ao chegar ao prazo; não há desconto ou urgência fictícia.

O bloco “Na Rua” está pronto para conteúdo de clientes, porém não inventa publicações ou perfis. Fotos e identificação de clientes devem ser adicionadas somente com autorização.

## Como inserir vídeos de produto e campanha

Todos os arquivos MP4 devem ficar em `public/media/`. No GitHub, abra a pasta, escolha **Add file → Upload files**, envie os vídeos e faça commit na branch `main`. Se mantiver os nomes existentes, basta substituir os arquivos; outros nomes exigem editar as referências no código.

| Exibição | Arquivo atual | Configuração |
| --- | --- | --- |
| Banner principal (desktop) | `hero-motion.mp4` | `shop.heroVideoDesktop` em `src/data/store.ts` |
| Banner principal (celular) | Sem arquivo específico | `shop.heroVideoMobile` em `src/data/store.ts` |
| Camiseta Core preta | `product-core-black.mp4` | `video` da cor e do produto em `src/data/store.ts` |
| Camiseta Core areia | `product-core-sand.mp4` | `video` da cor e do produto em `src/data/store.ts` |
| Camiseta Relaxed preta | `product-relaxed-black.mp4` | `video` da cor e do produto em `src/data/store.ts` |
| Camiseta Relaxed off-white | `product-relaxed-offwhite.mp4` | `video` da cor e do produto em `src/data/store.ts` |
| Seção "Feita para se mover" | `product-core-sand.mp4` | `shop.editorialVideo` em `src/data/store.ts` |

O banner usa o arquivo mobile em telas de até **700px** quando `heroVideoMobile` estiver definido; sem ele, utiliza o vídeo desktop. Por exemplo, envie `public/media/hero-mobile.mp4` e configure `heroVideoMobile: "/media/hero-mobile.mp4"`. As imagens de pôster permanecem visíveis quando o vídeo não pode ser reproduzido. Prefira MP4 H.264 compactado e imagens que correspondam às peças reais.

## Apresentação dos produtos — galeria frente/verso

A página `src/routes/produto/$slug.tsx` é compartilhada por **todos** os produtos Homem, Mulher e Unissex. A abertura mostra uma **foto frontal isolada**, ampliada em fundo neutro, seguindo o padrão de catálogo. A segunda miniatura exibe duas vistas lado a lado (**frente + peça no corpo**). Como o catálogo atual ainda não possui fotos reais do verso, não espelha a frente para simular as costas.

Para ativar **frente + verso** em uma cor:

1. Envie a foto verdadeira de costas (idealmente WEBP, fundo neutro) para `public/media/`, por exemplo `packshot-core-black-back.webp`.
2. Abra `src/data/store.ts`, encontre o produto e, dentro da entrada `colors` da cor correspondente, adicione:

```ts
{
  name: "Preto washed",
  hex: "#2c2a29",
  image: "/media/catalog-charcoal-man.webp",
  video: "/media/product-core-black.mp4",
  back: "/media/packshot-core-black-back.webp",
}
```

3. Repita para cada cor que tiver uma foto do verso. Se também houver um novo packshot frontal específico da cor, adicione `front: "/media/nome-do-frontal.webp"`.

A segunda vista muda automaticamente para **Frente + verso** e surge a miniatura “Verso” na galeria; a abertura continua pela frente isolada. A galeria inclui vídeo automático sem botão de pausa, além das fotos no corpo e imagens editoriais. O bloco “Mais de perto” apresenta até três vistas com cartões horizontais e navegação. Não adicionar imagens de costas de outra peça ou marca, pois isso pode representar incorretamente o produto vendido.

**Atenção:** estoque, composição, medidas, frete, checkout e dados de produtos continuam demonstrativos enquanto não forem confirmados com as peças físicas. O botão de compra adiciona à sacola de demonstração; não processa pagamento.

## Imagens

As imagens em `public/media/` foram geradas originalmente para esta prévia com o gerador de imagens da OpenAI. Direção dos prompts: campanha editorial de camisetas oversized em cidade brasileira; catálogo masculino e feminino em carvão, areia e off-white; modelos para as categorias; look duplo urbano com peças identificáveis; macro de gola e textura; quatro camisetas isoladas em fundo cinza (`packshot-*.webp`). Sem nomes ou logotipos de marcas de referência. Antes do uso comercial, confira se cada imagem representa fielmente o produto final.

## Refinamento visual — outubro de 2026

A Home prioriza a campanha principal, uma faixa animada logo abaixo da navegação, a vitrine de produtos e uma seleção editorial sem repetir banners de Homem e Mulher. As camisetas isoladas aparecem em quatro colunas no computador e duas no celular. O botão + abre uma compra rápida com seleção de cor, tamanho e quantidade; as amostras de cor dos cartões também atualizam foto, nome e link. O manifesto de abertura foi reduzido e a tipografia usa pesos e espaçamentos mais leves.

O componente `src/components/motion-media.tsx` mantém uma imagem independente abaixo de cada vídeo. Só revela o vídeo após o evento de reprodução, volta à imagem durante pausa/buffering e falhas, respeita movimento reduzido e reproduz automaticamente sem controles manuais. A seção “Feita para se mover” usa `shop.editorialVideo`, definido em `src/data/store.ts`, apontando para o arquivo já presente `product-core-sand.mp4`. O arquivo `ruvor_editorial_candidato.mp4` não está no repositório e não deve ser referenciado até ser enviado a `public/media/` com autorização de uso comercial.

Regressões cobertas por testes: autoplay bloqueado, falha de vídeo, buffering, vídeo mobile, ausência de controle manual, movimento reduzido, compra rápida, seleção de tamanho e funcionamento da sacola quando o navegador bloqueia armazenamento local.

## Referências criativas

O projeto combina uma abertura editorial forte, catálogo em fundo neutro, seleção de looks por pontos clicáveis, bloco para vídeo na página de produto e espaço futuro para fotos reais da comunidade. A composição e as imagens são próprias da RUVOR; não reproduzem os sites de referência.


## Experiência de compra editorial V3

A página de produto compartilhada entre Homem, Mulher e Unissex oferece vista de frente/verso quando houver fotos reais, vista da peça no corpo, vídeo, miniaturas, seleção de tamanho e cor, seções detalhadas, características em carrossel, uma única seção de recomendações horizontais, sem repetir as mesmas camisetas em outro bloco. A barra de escolha de tamanho no celular fica oculta quando o painel de compra está visível. O catálogo demonstrativo contém apenas camisetas, sem inventar calças ou acessórios.

Nos cards da Home e das coleções, o packshot muda para uma fotografia com modelo ao passar o mouse (ou focar com teclado). Essa foto vem de `product.colors[].image`; a peça isolada vem de `product.packshot`. Em celulares, a foto do produto continua visível sem exigir hover. A faixa sob o menu corre continuamente **da direita para a esquerda**, sem controles manuais.

## Refinamento editorial — versão de outubro 2026

A Home foi simplificada para uma única mensagem curta no hero e produtos como foco. A faixa abaixo da navegação se desloca **da direita para a esquerda** em loop contínuo. Todas as páginas de produto abrem pela camiseta isolada, permitem navegar entre frente, combinação de vistas, modelo, detalhes e vídeo pelas miniaturas, além de setas de teclado ao focar a galeria. As setas de “Principais características” avançam proporcionalmente à largura disponível. O vídeo editorial continua apontando para um arquivo existente; nenhuma mídia de outra marca foi publicada.

## Atualização de clareza da vitrine

A faixa de mensagem abaixo do cabeçalho passa **da direita para a esquerda** e apresenta cores reais da prévia, sem repetir o slogan da hero. O bloco “Na Rua” usa foto editorial diferente da cena da seção de looks. Na página de produto, a seção “Complete seu look” foi removida porque duplicava o carrossel “Você também pode gostar”. A galeria mantém todas as vistas e vídeos automáticos sem controle manual, e a área de compra mantém o aviso de que não aceita pagamentos. Alterações diretamente no GitHub; nenhuma geração do Lovable foi invocada.

## Faixa animada sob o cabeçalho

A única faixa de anúncios aparece diretamente abaixo do menu; a barra superior estática foi retirada para evitar confusão. A faixa avança **da direita para a esquerda** em loop com duas cópias do mesmo texto e a animação única `ruvor-ticker-left-v7`. A faixa roda continuamente sem botões de pausa ou reprodução, inclusive quando a preferência de movimento reduzido está ativa. Para cumprir o comportamento solicitado, a animação do letreiro é uma exceção às transições reduzidas do restante do site. Alterações foram feitas somente via GitHub, sem usar o editor ou créditos do Lovable.

## Na Rua — galeria curada de marcações

A **Home** termina com uma prévia visual de **até quatro fotos de pessoas usando RUVOR**, em cards semelhantes a uma galeria de Instagram, exibindo o **@ do perfil**. O link “Ver a comunidade” abre `/na-rua`, que usa a mesma fonte de dados e mostra **todas** as publicações aprovadas, em ordem de data (mais recentes primeiro). No celular, a prévia tem rolagem horizontal; na página completa, as fotos ficam em uma grade responsiva.

**Por enquanto não existem fotos de clientes validadas.** Para demonstrar o layout sem inventar consumidores, a vitrine usa quatro fotos de referência visual enviadas pelo usuário (`public/media/street-style-*.webp`). Todas estão marcadas **EXEMPLO VISUAL**, exibem o placeholder `@seu_perfil` e incluem aviso de que **as peças mostradas não comprovam uso de RUVOR**. O site não cria marcações reais fictícias.

### Como cadastrar fotos reais com @

1. Guarde a fotografia autorizada em `public/media/` (WebP otimizado recomendado). Tenha a confirmação de uso comercial/republicação e se certifique de que a pessoa realmente veste a peça RUVOR.
2. Em `src/data/community.ts`, adicione uma entrada à lista `communityPosts` com `id`, `image`, `alt`, `handle` (perfil real, sem @), `publishedAt` (ISO 8601), `caption` opcional e `postUrl` opcional do Instagram.
3. Marque `permissionConfirmed: true`, `wearingRuvorConfirmed: true` e `approved: true` **somente após verificar tudo**. Entradas incompletas não aparecem. Assim que houver pelo menos uma marcação aprovada, os exemplos desaparecem e as publicações reais começam a aparecer.
4. Em `src/data/store.ts`, configure `shop.instagramHandle` (sem @) e `shop.instagramUrl` com a **conta oficial confirmada**. Até isso acontecer, a Home pede para marcar “o perfil oficial da RUVOR”, sem inventar link de Instagram.

**Curadoria manual, não sincronização automática.** Marcar o perfil no Instagram não envia fotos automaticamente para o site. Publicação depende de seleção e autorização; a RUVOR poderá atualizar essa lista diretamente pelo GitHub sem utilizar créditos de geração do Lovable.

Exemplo de entrada futura (**dados abaixo são fictícios apenas para documentação e não são publicados**):

```ts
{
  id: "post-exemplo",
  image: "/media/foto-autorizada.webp",
  alt: "Pessoa com camiseta RUVOR preta em cenário urbano",
  handle: "perfil_real_autorizado",
  publishedAt: "2026-10-13T15:00:00-03:00",
  caption: "Camiseta preta na rua",
  postUrl: "https://www.instagram.com/p/ID_DA_PUBLICACAO/",
  permissionConfirmed: true,
  wearingRuvorConfirmed: true,
  approved: true,
}
```


## Auditoria técnica de navegação e filtros — outubro de 2026

- O botão **Explorar coleção** da sacola vazia agora aponta para a Home com a âncora `/#colecao`, mesmo quando aberto em outras páginas.
- Os filtros por cor de Homem/Mulher deixam de repetir a mesma variação de camiseta. O card já abre na cor filtrada, inclusive foto de produto e botão de compra rápida.
- Cada página de coleção e cada página de produto passa a emitir título e descrição próprios, mantendo explícito que se trata de uma prévia demonstrativa.
- O CSS da faixa foi consolidado em uma implementação da direita para a esquerda, sem definições anteriores que invertiam a direção.
- A galeria social, as informações de medidas, estoque, frete e checkout permanecem demonstrativas enquanto não houver conteúdo e dados reais autorizados. Nenhum perfil social, preço definitivo ou integração de pagamento foi inventado.

Alterações feitas diretamente no GitHub; a sincronização Lovable e os testes de navegador dependem de validação separada. Nenhuma geração do Lovable foi invocada.


## Peça em Destaque — Camiseta Core (Home)

A Home tem uma seção de **mini PDP** logo após "Explore a coleção", inspirada na apresentação editorial do vídeo de referência Prestige, sem copiar sua identidade. Inclui galeria grande, miniaturas clicáveis, setas, navegação por teclado, mudança de cor, tamanhos, quantidade, `Adicionar à sacola` e `Ver todos os detalhes` com rota da cor selecionada. Reutiliza a sacola local demonstrativa, que **não realiza pagamentos**.

**Três cores apresentadas:** `Preto washed`, `Off-white`, `Chumbo`. A cor areia continua no catálogo anterior, mas não faz parte da vitrine especial. A Camiseta Core tem agora dois registros **conceituais** adicionais com URLs próprias: `/produto/camiseta-core-offwhite` e `/produto/camiseta-core-chumbo`. Todos os preços continuam ilustrativos, **sem estoque confirmado** para as cores novas.

### Mídias digitais criadas

Foram criados 12 desenhos vetoriais SVG otimizados (sem imagens externas) em `public/media/` para testar composição e troca de ângulos:

- `core-conceito-preto-washed-costas.svg` e `core-conceito-preto-washed-lateral.svg`;
- `core-conceito-offwhite-{frente,costas,lateral,no-corpo}.svg` e `detail-core-offwhite-concept.svg`;
- `core-conceito-chumbo-{frente,costas,lateral,no-corpo}.svg` e `detail-core-chumbo-concept.svg`.

**Importante:** os SVGs são **ilustrações conceituais**, não fotografias geradas da peça física, e estão identificados no próprio arquivo e na interface. A foto frontal, o vídeo editorial e a imagem no corpo do preto washed usam a mídia já existente. Para apresentar os produtos como reais, substituir cada SVG por fotografia autorizada do item produzido, com frente, costas, lateral, peça no corpo e close de acabamento. Só configurar `back` em `Product.colors` quando existir fotografia real das costas. Os campos `conceptBack` e `conceptSide` só existem para ângulos provisórios identificados como conceito.

### Evolução para o lançamento

1. Receber fotografias físicas das três cores e validar tecido, composição, tamanhos, caimento e estoque.
2. Substituir os arquivos ilustrativos por fotografias ou vídeos reais e retirar os rótulos "conceito" quando comprovadamente adequado.
3. Integrar checkout, estoque, frete, formas de pagamento e políticas finais com dados comerciais reais.
4. Rodar `pnpm test` e `pnpm build`, além de validar a Home e as páginas de produto no Lovable, em desktop e celular.

A implementação foi feita pelo **GitHub** sem acionar geração, publicação ou créditos do Lovable.

## Revisão da estrutura, 13 de outubro de 2026

O critério da revisão foi reduzir a repetição visual, especialmente para quem descobre a RUVOR no Instagram e chega por um link de produto. A Home foi reorganizada nesta ordem:

1. Hero RUVOR e faixa contínua sob o menu;
2. “Explore a coleção”, com **quatro peças representativas** (Core Preto, Core Areia, Relaxed Off-white e Relaxed Preto);
3. “Peça em Destaque”, mini página da Camiseta Core com cores e vistas ilustrativas;
4. “Do feed para o site”, dois looks editoriais selecionáveis com **Ver peça no site** e compartilhamento nativo do link;
5. “Na Rua”, área de comunidade ainda identificada como prévia, e rodapé.

Os blocos “Feita para se mover” e “Vista do seu jeito” foram retirados **somente da Home**. A seção **Point / O look em movimento** foi restaurada por ter uma função interativa própria: dois pontos sobre o look abrem as peças correspondentes. As coleções, produtos, galeria, guia de medidas e comunidade foram preservados.

### Bloco de venda pensado para redes

O componente `src/components/social-shop.tsx` exibe uma publicação editorial **do próprio site**, estilizada para a linguagem das redes, vinculada ao produto correto. Não representa publicação, anúncio pago, selo de verificação ou engajamento real do Instagram. Seu botão **Ver peça no site** abre a página detalhada; no celular, o botão compartilhar aciona a folha de compartilhamento quando suportada e, em outros navegadores, tenta copiar o link da peça. A estrutura não requer o @ do Instagram para funcionar. Uma futura campanha deve usar links da própria página do produto, com domínio oficial e parâmetros UTM definidos quando houver campanha real.

### Faixa

O arquivo `src/styles.css` continha dois bloqueios conflitantes que tornavam o letreiro estático em dispositivos com redução de movimento: `animation: none !important` e `animation: none`. Esses bloqueios foram retirados especificamente do letreiro; a faixa usa `ruvor-ticker-left-v8` e uma duração explícita, inclusive sob configurações globais antigas de redução de movimento, seguindo o pedido do proprietário. O movimento contínuo sem pausa opcional apresenta uma questão de acessibilidade a ser reconsiderada antes do lançamento público definitivo.

### Ainda dependente de dados externos e testes

- O @ e o link oficial do Instagram devem ser confirmados antes de conectar o perfil.
- O checkout, a logística, as medidas, o estoque e os preços definitivos continuam **demonstrativos**.
- “Na Rua” exige fotos autorizadas com prova de uso das peças; as quatro fotos atuais são exemplos rotulados.
- A inspeção de código e da captura fornecida pelo usuário não substitui um teste real no navegador. Executar `pnpm test`, `pnpm build` e testar a Home em 375px, 768px e 1440px antes de considerar a entrega visual encerrada.
- Nenhum prompt ou crédito de geração do Lovable foi acionado nesta edição, feita apenas no GitHub.

## Atualização — Point restaurado e criativos para redes (13/10/2026)

**Nome mantido: RUVOR.** A Home preserva quatro cards demonstrativos e a mini PDP, mas agora também inclui **Point / O look em movimento**, com a imagem `look-city.webp` e dois pontos acessíveis que alternam entre Camiseta Core preta e Relaxed off-white. O bloco **“Vista do seu jeito” permanece excluído** por ser repetitivo; o guia de medidas continua disponível nas páginas de produto. A seção “Feita para se mover” também permanece fora da Home.

A seção **“Viu no feed? Encontre aqui.”** agora possui **dois formatos lado a lado em desktop**: um modelo de publicação vertical, com cabeçalho, foto da camiseta, carrossel de três vistas, indicadores, ações, salvar e botão **Ver no site**; e um criativo de catálogo maior, com a mesma camiseta isolada, informações do produto, CTA **Comprar agora**, barra de ações e navegação entre peças. O mobile empilha os cards em uma coluna, com controles adequados para toque. Todas as fotos de produto são mídias RUVOR existentes (`packshot-core-black.webp`, `packshot-relaxed-offwhite.webp` e as fotos complementares). A troca de peça sincroniza os dois exemplos e seus links para a PDP correta.

**Transparência:** a seção é uma **simulação visual criada para o site**, não incorpora a API do Instagram, não utiliza identidade de anúncio realmente patrocinado, nem simula selo de verificação, curtidas ou comentários publicados. Curtir/salvar demonstram estado local; comentar explica que não há publicação real; compartilhar usa o compartilhamento nativo do navegador ou copia o link se disponível. Os botões de compra levam à PDP demonstrativa da RUVOR, sem cobrança.

**Validação pendente:** rodar `pnpm test` e `pnpm build`, além de conferir visualmente em desktop e celular no preview do Lovable. O site continua com catálogo, preços e sacola demonstrativos. A implementação foi realizada exclusivamente pelo GitHub, sem usar créditos de geração do Lovable.

## Home orientada a campanha, vídeo e Instagram — 13/10/2026

A ordem da Home foi simplificada para evitar excesso de camisetas repetidas:

1. **Hero em vídeo** e primeira faixa de mensagens sob o cabeçalho;
2. **Explore a coleção**, agora com apenas **três peças de referência** (Core Preto, Core Areia e Relaxed Off-white). Não foram excluídos produtos do catálogo completo;
3. **Faixa contínua** em carvão escuro com textos de posicionamento da marca;
4. **“Viu no feed? Encontre aqui.”** — dois exemplos de criativos no mesmo ambiente grafite/azulado da referência (modelo de post vertical + catálogo/anúncio horizontal), usando packshots RUVOR, com off-white inicialmente em destaque para melhor contraste. Os botões abrem a página da peça escolhida. A simulação não é uma integração de anúncios reais com Instagram;
5. **Point / O look em movimento** continua com dois hotspots funcionais sobre a fotografia;
6. **Editorial de movimento** com dois vídeos curtos já existentes em `public/media/`: `product-core-sand.mp4` e `product-relaxed-black.mp4`. A Hero continua usando `hero-motion.mp4`;
7. **Segunda faixa contínua** em verde sálvia, antes da seção Na Rua;
8. **Na Rua** (comunidade em prévia, conteúdo real depende de autorização) e rodapé.

O componente `FeaturedCoreSection` foi **retirado apenas da Home**, conforme pedido. Seus arquivos, páginas de produto, testes e conceitos de cor permanecem no repositório para reutilização futura. Nenhum produto ou mídia foi apagado.

A nova seção `src/components/home-editorial.tsx` centraliza as duas faixas adicionais e o editorial. As faixas duplicam exatamente os grupos de texto, usam `@keyframes ruvor-brand-ribbon-left` e viajam **da direita para a esquerda**. O cabeçalho usa sua faixa anterior. Os vídeos utilizam `MotionMedia` com autoplay silencioso e poster de fallback; podem pausar quando estão fora da tela, em aba oculta ou quando o dispositivo solicita menos movimento.

A experiência desktop mostra os dois exemplos sociais lado a lado e os filmes em duas colunas; no celular, ambos os exemplos e filmes são empilhados para leitura e toque. Foram acrescentados testes de interface e regressão, mas **não foi executado o build, Vitest nem a inspeção no navegador do Lovable nesta sessão**. O checkout permanece demonstrativo e o @ Instagram só deve ser configurado após confirmação do usuário.

Todas as alterações são feitas pelo GitHub, sem acionar créditos de geração do Lovable.


## Revisão de posicionamento: vídeo e Instagram em três colunas (13/10/2026)

A faixa de comunicação agora é renderizada no `Header` **antes da barra de navegação com o logo RUVOR** (em todas as rotas) e permanece visível no topo durante a rolagem. O scroll da faixa continua da direita para a esquerda. A posição da barra de navegação foi ajustada para não cobri-la, também no celular.

Na Home, imediatamente após a Hero existente, foi incluído um **banner horizontal de vídeo real** (`shop.editorialVideo`, hoje `/media/product-core-sand.mp4`) com imagem de fallback. Não é mais uma imagem estática disfarçada de banner; o comportamento é o mesmo de `MotionMedia`: autoplay silencioso e looping enquanto a mídia está visível e o navegador permite reprodução. Acessibilidade: quando o visitante solicita redução de movimento, a reprodução é interrompida e o poster permanece, conforme o componente já existente.

Os filtros de **Explore a coleção** foram reordenados visualmente para **Homem → Mulher → Todos**, mantendo `Todos` selecionado por padrão para exibir três peças na primeira visita.

O bloco **Viu no feed? Encontre aqui.** substituiu a coluna textual pela **filmagem do look selecionado**, mantendo à direita o modelo de publicação vertical com carrossel e o criativo de catálogo com botão de produto. O off-white usa `product-relaxed-offwhite.mp4`; ao mudar para o preto washed, o vídeo também muda para `product-core-black.mp4`. Não há mensagens de patrocínio reais, API do Instagram ou alegação de conta verificada. Os CTAs abrem o catálogo demonstrativo.

O bloco **Fora do feed. Dentro da rua.** (`MovingEditorial`) foi retirado da Home por decisão explícita do usuário. A área **Point**, as faixas de texto secundárias e **Na Rua** foram preservadas. O código de `home-editorial.tsx` mantém apenas o componente de faixas e o banner de vídeo.

A versão desktop da seção social divide a largura em três colunas; telas intermediárias usam vídeo à esquerda e os dois criativos empilhados à direita, enquanto o celular apresenta vídeo, post e anúncio na vertical. Os testes estáticos/de interface foram atualizados, mas build e verificação visual em navegador precisam ser executados separadamente.

**Sincronização Lovable:** conforme `AGENTS.md`, commits na branch conectada ao projeto sincronizam com o editor Lovable. Nenhuma geração, chamada à IA ou uso de créditos do Lovable foi feito para esta alteração. Sincronização visual e eventual publicação externa são etapas a verificar, não garantias desta edição via GitHub.


## Nova direção visual da Home — 13/10/2026

A Home foi reformulada para **priorizar a Hero em vídeo**, separar **cinco looks de Homem** e **cinco looks de Mulher** (sem alterar estoque nem afirmar que são dez produtos distintos), incluir uma transição editorial entre os dois grupos e trazer a área social à mesma paleta neutra do site.

- **Hero:** agora utiliza diretamente `<video src={shop.heroVideoDesktop} autoPlay muted loop playsInline>` com `campaign-hero.webp` somente como poster/fallback. O clipe `/media/hero-motion.mp4` já existia, mas o antigo `MotionMedia` podia pausar quando havia preferência por redução de movimento. O vídeo agora é a mídia principal da Hero, não o banner abaixo dela. A reprodução automática continua dependente das permissões e configurações de cada navegador.
- **Removido da Home:** o banner `VideoCampaignBanner` com inscrição RUVOR / 001, bem como as duas faixas animadas secundárias `BrandRibbon`. A faixa superior do cabeçalho foi preservada.
- **Duas seleções separadas:** uma prateleira **Homem** com 5 looks e outra **Mulher** com 5 looks, usando variantes Core e Relaxed do catálogo de prévia. Os looks são **curadoria visual com alguma sobreposição**, não dez SKUs exclusivos nem comprovação de estoque. Todas as páginas de produto continuam com etiquetas de conceitos quando aplicável.
- **Transição central:** seção de manifesto “O mesmo ritmo. Infinitas formas.” com fotografia editorial já existente.
- **Faixa estática institucional:** RUVOR / Moda autoral / Belo Horizonte / Cultura de rua / Colaborações abertas. **Não há logotipos nem alegações de patrocínio da Adidas, Nike ou terceiros**. Patrocinadores só podem ser divulgados depois de parceria confirmada e autorização de uso de marca. O próprio usuário pode apresentar propostas a possíveis empresas parceiras.
- **Instagram:** foi reformulada `SocialShopSection` com vídeo editorial à esquerda, prévia de publicação no centro e card de catálogo à direita. Retirados o logotipo artificial imitando a palavra Instagram, a aparência de conta verificada e o “patrocinado” não confirmado. Cores agora acompanham o sistema de design: `#F6F5F1` (chumbo claro), `#292E29` (grafite), `#D8DDD2` (sálvia), `#BCA792` (areia). Os cliques de compartilhar e os links de produto estão conectados à prévia. Curtir/salvar são locais, sem alegação de engajamento real.
- **Responsividade:** cinco produtos em linha no desktop largo, três no tablet e dois no celular; a área social vira duas colunas no tablet e uma no celular.
- **Point e Na Rua:** mantidos.
- **Dependências de lançamento:** fotos reais, medidas, preços definitivos, estoque, política de envio, checkout e autorização para posts de clientes ainda são pendências.

**Validação:** GitHub foi a única interface alterada. O `AGENTS.md` informa sincronização de commits conectados com o Lovable, mas a publicação efetiva e o visual no navegador não foram verificados por esta edição. Os testes foram atualizados; ainda é necessário rodar `pnpm test` e `pnpm build` em um ambiente de execução disponível. Nenhum crédito de IA do Lovable foi utilizado.


## Direção aprovada: lançamento masculino, vídeo e scroll editorial (15/10/2026)

**Implementado somente na Home e navegação pública**, sem reescrever o histórico do Lovable:

1. **Topo** com 10 px de respiro no desktop, 14 px de margem lateral e cantos superiores de 24 px na faixa de anúncios (15 px no celular); a barra de navegação acompanha a largura. Não há arredondamento no rodapé ou no restante do site.
2. **Hero com vídeo** do repositório: `public/media/hero-motion.mp4`, já presente e utilizado no componente da Hero, com poster `campaign-hero.webp`.
3. **Três banners de campanha** imediatamente após a Hero: Cores da estreia (vídeo real disponível `product-core-black.mp4`), Caimento e detalhes (close de gola) e Peça de estreia (packshot digital conceito Off-white com fundo editorial).
4. **Sticky text em duas fotografias**: Preto Washed (foto de modelo masculino) e Off-white (ilustração digital identificada como conceito). O texto permanece perto da base da janela de rolagem enquanto a imagem se move por trás. Implementação via `position: sticky` sem dependência GSAP; em dispositivos com preferência por movimento reduzido, a fixação é desativada.
5. **Coleção masculina na Home** com quatro variantes Core e duas imagens editoriais complementares — seis quadros na grade, mas **não seis SKUs fabricados**. As peças off-white e chumbo continuam explicitamente conceituais, com preços e estoque ainda ilustrativos. Os packshots agora mudam para imagem no corpo no hover, quando disponível.
6. **Point e Na Rua** mantidos; Point agora usa duas imagens masculinas e alterna Core Preto/Areia.
7. **Social commerce menor** com vídeo editorial da Camiseta Core Areia `product-core-sand.mp4` e botão direto para a PDP, sem imitar um anúncio real no Instagram.
8. **Menu principal** prioriza Camisetas, Sobre e Na Rua. A rota `/mulher` e as informações anteriores da coleção feminina continuam no código, mas **não são promovidas na Home ou navegação** até a expansão futura.

### Vídeo enviado anteriormente: situação real

O repositório contém apenas os cinco vídeos `hero-motion.mp4`, `product-core-black.mp4`, `product-core-sand.mp4`, `product-relaxed-black.mp4` e `product-relaxed-offwhite.mp4`. O vídeo `ruvor_editorial_candidato.mp4`, gerado anteriormente na conversa, **não está no repositório**. Esta edição reutiliza três dos clipes confirmados, mas **não afirma ter publicado aquele vídeo específico**. Para integrá-lo, será necessário primeiro enviar o binário ao GitHub (e validar sua autorização de uso, otimização e direitos de imagem/som).

### Lançamento real

O site continua **uma prévia**, sem checkout ativo. Antes de vender, ainda precisam ser confirmados estoque, medidas, acabamento final, produção, envio, preços reais e fotografias do produto. Testes `pnpm test`, `pnpm build` e revisão visual Lovable/desktop/mobile devem ser executados antes de considerar o deploy verificado. Nenhum crédito de geração da IA do Lovable foi utilizado nesta edição.


## Correção de layout solicitada — 15/10/2026

**Motivo:** a implementação anterior divergia do mockup aprovado; uma tentativa de arredondar apenas o ticker gerou margens laterais indesejadas. O site de prévia Lovable não pôde ser capturado num navegador nesta revisão (URL com recibo retorna erro de acesso pelo mecanismo de pesquisa). A comparação é baseada no mockup anexado e no código de `main`, não em uma alegação de inspeção visual do site renderizado.

**O que muda nesta atualização:**
- **Desfaz o arredondamento:** faixa e navegação voltam ao alinhamento de ponta a ponta, sem respiro externo, largura de 100% e cantos retos, também no celular.
- Troca o ticker de informações repetidas por **faixa institucional preta e estática**. A imagem de referência mostrava promessas de frete/trocas; não anunciamos políticas ou descontos ainda não confirmados.
- Aproxima as proporções do mockup: logo à esquerda, navegação mais enxuta, Hero em vídeo, dois banners compactos, um destaque maior da camiseta e dois painéis de cor com textos presos à rolagem.
- Faz o catálogo da Home ter **seis cartões de camiseta**, não quatro produtos mais dois cards editoriais. Adiciona Verde Oliva e Marrom como **estudos digitais claramente identificados**. As duas variantes possuem páginas de prévia e não significam peças fabricadas/estoque disponível; adiciona logo RUVOR discretamente ao peito de suas ilustrações e às imagens conceituais off-white/chumbo.
- O bloco `Na Rua` da Home apresenta cinco imagens editoriais e uma observação explícita de que **não são fotos de clientes**. A rota de curadoria/consentimento `/na-rua` permanece preservada.
- O `Point` interativo e o vídeo de produto menor continuam disponíveis. Nenhuma integração paga de Instagram nem checkout real foi ativada.

**Dois vídeos recebidos como anexos**: `9c4f5b595bc546fab1f269a18f8538b4...mp4` (30s, 1080p) e `1d73f33c791c43038844042a575be220...mp4` (29s, 720p) foram visualmente revisados. Ambos exibem campanhas de uma **outra empresa, Brooklyn Cloth**, inclusive identidade e logo. Servem como referências de ritmo/edição, **não foram publicados como suposta campanha RUVOR**; é necessária autorização de uso e, preferencialmente, um clipe original da RUVOR antes de trocar a Hero. A Home continua usando `/media/hero-motion.mp4` e os vídeos de produto RUVOR existentes. O vídeo `ruvor_editorial_candidato.mp4` não integra este commit porque ele também contém imagens da campanha de outro fabricante.

**Não foram usados créditos de geração do Lovable.** O GitHub `main` sincroniza alterações com o projeto conectado, mas a publicação e o visual no preview devem ser verificados. Antes de abrir vendas, confirmar preços, estoque, fotos reais, frete, trocas e checkout.


## Reestruturação fiel ao mockup editorial — 15/10/2026

Esta revisão substitui **a Home em React**, não apenas adiciona overrides ao CSS legado.

### Mudanças
- **`src/components/home-v2.tsx`** organiza a Home em apenas cinco regiões correspondentes ao mockup aprovado: (1) Hero cinematográfica com MP4 e poster, (2) dois banners menores + um banner largo de camiseta, (3) PRETO WASHED / OFF-WHITE com movimento de texto vinculado ao scroll, (4) seis cores da coleção e (5) prévia fotográfica da seção Na Rua.
- **`src/styles/home-v2.css`** tem todos os estilos de layout da Home com namespace `rv2-`, evitando as muitas regras históricas conflitantes em `src/styles.css`. A folha é carregada pela rota inicial `src/routes/index.tsx`. Layout desktop e mobile separado por breakpoints; produto em 6/3/2 colunas.
- **Hero:** vídeo `/media/product-core-black.mp4`, existente no GitHub, com `catalog-charcoal-man.webp` como poster caso o arquivo não possa ser reproduzido. A mídia em movimento **não é idêntica ao modelo de gorro do mockup**, pois a fotografia/filmagem original daquele modelo não está disponível como arquivo individual.
- **Três banners:** o primeiro usa o vídeo `/media/product-core-sand.mp4`, o segundo usa `/media/detail-collar.webp` e o terceiro usa uma **fotografia de produto disponível** (`/media/packshot-relaxed-offwhite.webp`), no lugar do SVG vetor usado anteriormente. Nenhuma camisa ou logo de outra marca foi adicionado.
- **Sticky scroll:** os painéis têm altura real acima de 1 viewport para permitir deslocamento de texto com CSS `position: sticky`; a posição é refinada por um valor `--rv2-progress` atualizado por listener de scroll passivo, com `requestAnimationFrame`. O movimento é desativado para quem prefere menos animação.
- **Catálogo:** seis cards de cores com URLs individuais, packshot e efeito de troca para o corpo no hover (disponível também por foco de teclado). As cores que são apenas estudos visuais continuam rotuladas como conceito. Os dados de produto e checkout demonstrativos **não foram promovidos a venda real**.
- **Na Rua:** pequena faixa editorial com cinco imagens existentes no repositório. São imagens de prévia, não postagens de clientes autorizados.
- **Point e bloco social:** mantidos na rota `/na-rua`, abaixo de sua galeria, em vez de tornar a Home mais longa e visualmente repetitiva. Todos os links para os produtos são preservados.

### Limitações importantes

O mockup é uma imagem de **direção de arte**. O GitHub tem fotos `catalog-charcoal-man.webp`, `catalog-sand-man.webp`, `packshot-relaxed-offwhite.webp` e demais arquivos de prévia; ele **não contém** como arquivos separados a fotografia do modelo com gorro, os cinco retratos urbanos nem o céu/textura da campanha aprovada. Esta alteração aproxima *composição, hierarquia e interatividade*, mas **não pode afirmar correspondência pixel a pixel** sem a produção/aquisição de mídia correta e uma comparação por screenshots dos dois layouts.

A revisão usa apenas o GitHub. Sem chamadas de geração do Lovable e sem consumir créditos Lovable. Apesar do sync informado em `AGENTS.md`, build/testes locais e a prévia renderizada do Lovable ainda precisam ser verificados.


## Vídeo da capa principal — arquivo do proprietário (16/10/2026)

O vídeo recebido com o nome `video capa RUVOR.mp4` tinha 54.218.927 bytes (29,49 s; H.264, 2560×1440, AAC), acima do limite de 25 MiB do upload pelo site do GitHub. Foi otimizado para **1920×1080, H.264, 30 fps, AAC**, 29,47 s e **9.862.442 bytes (9,4 MiB)**, mantendo o áudio no arquivo. A Hero continua reproduzindo em `autoplay muted loop playsInline` e não exibe controles.

**ATENÇÃO — upload manual ainda necessário:** o MP4 binário não pode ser transferido pela conexão GitHub desta conversa. Baixe `hero-ruvor-otimizado.mp4` do arquivo entregue na conversa e carregue em `public/media/hero-ruvor-otimizado.mp4` na branch **main** via GitHub → Add file → Upload files → Commit changes. Certifique-se de que o nome seja exatamente esse (mesmas letras, hífens e extensão). A atualização de código já define o novo arquivo como `shop.heroVideoDesktop`; **se ele ainda estiver ausente**, `CinematicHero` recua automaticamente para `/media/product-core-black.mp4`. Quando o arquivo estiver na pasta, ele será selecionado na próxima navegação/reload, sem novo ajuste de código nem uso de créditos do Lovable.

É importante confirmar os direitos de uso comercial de todos os trechos, modelos, música e logos inseridos no vídeo antes de publicá-lo como campanha oficial RUVOR. O fato de conter a palavra RUVOR na abertura não estabelece propriedade sobre filmagens ou trilha.
