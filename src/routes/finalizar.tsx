import { createFileRoute } from "@tanstack/react-router";
import { InformationPage } from "./$page";
export const Route = createFileRoute("/finalizar")({
  component: () => <InformationPage page="finalizar" />,
});
