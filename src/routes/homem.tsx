import { createFileRoute } from "@tanstack/react-router";
import { CollectionPage } from "../components/collection-page";
export const Route = createFileRoute("/homem")({
  component: () => <CollectionPage audience="homem" />,
  head: () => ({
    meta: [
      { title: "Camisetas Homem e Unissex | RUVOR" },
      { name: "description", content: "Explore camisetas de modelagem ampla nas coleções Homem e Unissex da RUVOR. Catálogo e preços demonstrativos." },
    ],
  }),
});
