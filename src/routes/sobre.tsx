import { createFileRoute } from "@tanstack/react-router";
import { InformationPage } from "./$page";
export const Route = createFileRoute("/sobre")({
  component: () => <InformationPage page="sobre" />,
});
