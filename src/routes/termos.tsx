import { createFileRoute } from "@tanstack/react-router";
import { InformationPage } from "./$page";
export const Route = createFileRoute("/termos")({
  component: () => <InformationPage page="termos" />,
});
