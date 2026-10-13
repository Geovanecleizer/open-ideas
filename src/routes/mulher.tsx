import { createFileRoute } from "@tanstack/react-router";
import { CollectionPage } from "../components/collection-page";
export const Route = createFileRoute("/mulher")({
  component: () => <CollectionPage audience="mulher" />,
  head: () => ({
    meta: [
      { title: "Camisetas Mulher e Unissex | RUVOR" },
      { name: "description", content: "Explore camisetas de modelagem ampla nas coleções Mulher e Unissex da RUVOR. Catálogo e preços demonstrativos." },
    ],
  }),
});
