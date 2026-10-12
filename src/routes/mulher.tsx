import { createFileRoute } from "@tanstack/react-router";
import { CollectionPage } from "../components/collection-page";
export const Route = createFileRoute("/mulher")({
  component: () => <CollectionPage audience="mulher" />,
});
