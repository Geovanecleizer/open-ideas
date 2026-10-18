import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { Footer, Header } from "../components/storefront";
import { products, formatPrice } from "../data/store";
import { useCart } from "../lib/cart";

export const Route = createFileRoute("/$page")({ component: DynamicInformationPage });
function DynamicInformationPage() {
  const { page } = Route.useParams();
  return <InformationPage page={page} />;
}

const pages: Record<string, { eyebrow: string; title: string; intro: string }> = {
  sobre: {
    eyebrow: "DRAUX / NOSSA PROPOSTA",
    title: "A forma define a presença.",
    intro:
      "A DRAUX nasce da atenção ao essencial: proporções amplas, tons precisos e detalhes que constroem uma identidade própria.",
  },
  "guia-de-medidas": {
    eyebrow: "DRAUX / TAMANHOS",
    title: "O caimento certo começa aqui.",
    intro:
      "Escolha com calma. As medidas finais de cada peça serão publicadas após a validação das amostras físicas.",
  },
  "entrega-e-trocas": {
    eyebrow: "DRAUX / INFORMAÇÕES",
    title: "Entrega e trocas.",
    intro: "As condições de frete, prazos e troca serão confirmadas antes da abertura da loja.",
  },
  contato: {
    eyebrow: "DRAUX / CONVERSA",
    title: "Vamos conversar.",
    intro:
      "A DRAUX está em fase de construção. O canal oficial de atendimento será disponibilizado antes das vendas.",
  },
  privacidade: {
    eyebrow: "DRAUX / LEGAL",
    title: "Privacidade.",
    intro: "Esta prévia não coleta dados para compra nem processa pagamentos.",
  },
  termos: {
    eyebrow: "DRAUX / LEGAL",
    title: "Termos da prévia.",
    intro:
      "Esta versão apresenta o conceito da loja. Produtos, preços e conteúdos ainda podem mudar.",
  },
  conta: {
    eyebrow: "DRAUX / SUA CONTA",
    title: "Sua conta.",
    intro: "O acesso de clientes será ativado quando a operação de vendas estiver pronta.",
  },
  finalizar: {
    eyebrow: "DRAUX / SACOLA",
    title: "Próxima etapa.",
    intro: "Esta é uma demonstração da loja. O pagamento ainda não está ativo.",
  },
};

export function InformationPage({ page }: { page: string }) {
  const content = pages[page];
  const { items, subtotal } = useCart();
  if (!content)
    return (
      <>
        <Header />
        <main className="info-page">
          <span className="eyebrow">404</span>
          <h1>Página não encontrada.</h1>
          <Link to="/" className="button button-dark">
            Voltar ao início <ArrowRight size={18} />
          </Link>
        </main>
        <Footer />
      </>
    );
  return (
    <>
      <Header />
      <main className="info-page">
        <div className="info-hero">
          <span className="eyebrow">{content.eyebrow}</span>
          <h1>{content.title}</h1>
          <p>{content.intro}</p>
        </div>
        {page === "sobre" && (
          <section className="brand-identity-panel" aria-label="Identidade visual da DRAUX">
            <div className="brand-identity-panel__signature">
              <span className="eyebrow">DRAUX / IDENTIDADE</span>
              <img
                className="brand-identity-panel__wordmark"
                src="/brand/draux-wordmark-light.svg"
                alt="Logotipo DRAUX"
                width={742}
                height={160}
                loading="lazy"
              />
              <p>Traço preciso. Proporção livre. Presença sem excesso.</p>
            </div>
            <div className="brand-identity-panel__symbol">
              <img
                src="/brand/draux-monogram-light.svg"
                alt="Monograma D da DRAUX"
                width={170}
                height={160}
                loading="lazy"
              />
              <span>01 / ASSINATURA</span>
            </div>
          </section>
        )}
        {page === "sobre" && (
          <div className="info-split">
            <img src="/media/collection-man-editorial.webp" alt="Campanha DRAUX em cenário urbano" />
            <div>
              <span className="eyebrow">O QUE GUIA A MARCA</span>
              <h2>
                Design sem excesso.
                <br />
                <em>Presença por definição.</em>
              </h2>
              <p>
                O Chapter 001 apresenta duas propostas masculinas: Essential 001, de assinatura discreta, e Signature 002, com composição tipográfica nas costas. A modelagem e os materiais serão validados com protótipos antes de qualquer lançamento comercial.
              </p>
              <p>
                O projeto ainda está sendo preparado. Esta prévia mostra a direção criativa;
                detalhes de fabricação e disponibilidade virão depois.
              </p>
              <Link className="arrow-link" to="/homem">
                Explore as peças <ArrowUpRight size={18} />
              </Link>
            </div>
          </div>
        )}
        {page === "guia-de-medidas" && (
          <div className="info-content">
            <h2>Como medir sua camiseta</h2>
            <div className="measure-grid">
              <div>
                <b>01 / Comprimento</b>
                <p>Da parte mais alta do ombro até a barra.</p>
              </div>
              <div>
                <b>02 / Largura</b>
                <p>De uma lateral à outra, na altura do peito.</p>
              </div>
              <div>
                <b>03 / Manga</b>
                <p>Da costura do ombro até a ponta da manga.</p>
              </div>
            </div>
            <p className="info-callout">
              Tabela em centímetros: aguardando medidas reais das peças. Não use números genéricos
              para decidir sua compra.
            </p>
            <Link to="/contato" className="arrow-link">
              Precisa de ajuda? <ArrowUpRight size={18} />
            </Link>
          </div>
        )}
        {page === "entrega-e-trocas" && (
          <div className="info-content">
            <h2>Antes da abertura</h2>
            <p>
              Informaremos aqui os locais atendidos, opções e custos de frete, prazos estimados e o
              procedimento de troca e devolução conforme a legislação aplicável. Nenhum pedido pode
              ser concluído nesta versão.
            </p>
            <Link to="/contato" className="arrow-link">
              Fale com a marca <ArrowUpRight size={18} />
            </Link>
          </div>
        )}
        {page === "contato" && (
          <div className="info-content">
            <h2>Atendimento em preparação</h2>
            <p>
              O e-mail e o perfil social oficiais ainda não foram cadastrados. Até lá, acompanhe
              esta página para a abertura dos canais.
            </p>
          </div>
        )}
        {page === "privacidade" && (
          <div className="info-content">
            <h2>Dados nesta versão</h2>
            <p>
              A sacola de demonstração é guardada apenas no armazenamento local do seu navegador.
              Ela não envia pedidos à DRAUX. Esta prévia não pede nome, endereço ou dados de
              pagamento.
            </p>
            <p>Uma política completa será publicada antes do lançamento comercial.</p>
          </div>
        )}
        {page === "termos" && (
          <div className="info-content">
            <h2>Uso da prévia</h2>
            <p>
              As imagens de campanha foram criadas para demonstrar a direção visual. Produtos,
              preços, disponibilidade, composição e medidas são ilustrativos. A seleção na sacola
              não representa uma reserva ou pedido.
            </p>
          </div>
        )}
        {page === "conta" && (
          <div className="info-content">
            <h2>Acesso em breve</h2>
            <p>
              Quando a loja estiver pronta para vender, este espaço reunirá pedidos e dados de
              conta. Por enquanto, explore a coleção sem cadastro.
            </p>
            <Link to="/homem" className="button button-dark">
              Ver coleção <ArrowRight size={18} />
            </Link>
          </div>
        )}
        {page === "finalizar" && (
          <div className="info-content">
            <h2>Resumo da seleção</h2>
            {items.length ? (
              <>
                <div className="checkout-list">
                  {items.map((item) => {
                    const p = products.find((entry) => entry.id === item.productId);
                    return (
                      p && (
                        <div key={item.key}>
                          <span>
                            {p.name} · {item.color} · {item.size} × {item.quantity}
                          </span>
                          <strong>{formatPrice(p.price * item.quantity)}</strong>
                        </div>
                      )
                    );
                  })}
                </div>
                <div className="checkout-total">
                  <span>Subtotal ilustrativo</span>
                  <strong>{formatPrice(subtotal)}</strong>
                </div>
              </>
            ) : (
              <p>Sua sacola está vazia.</p>
            )}
            <p className="info-callout">
              Para receber pedidos reais, ainda será necessário conectar catálogo definitivo,
              estoque, frete e pagamento. Nenhum valor será cobrado aqui.
            </p>
            <Link to="/homem" className="button button-dark">
              Continuar explorando <ArrowRight size={18} />
            </Link>
          </div>
        )}
      </main>
      <Footer />
    </>
  );
}
