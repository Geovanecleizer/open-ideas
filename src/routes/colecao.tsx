import { createFileRoute } from "@tanstack/react-router";
import { Store } from "../shop/Store";
export const Route = createFileRoute("/colecao")({
  component: () => <Store page="shop" />,
  head: () => ({
    meta: [
      { title: "Shop now | DRAUX" },
      { name: "robots", content: "noindex" },
      { name: "description", content: "Cinco peças da seleção de streetwear. Prévia da DRAUX." },
    ],
  }),
});
