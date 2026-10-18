import { createFileRoute, redirect } from "@tanstack/react-router";

// Endereço antigo preservado apenas para redirecionar links já compartilhados.
// Não existe catálogo feminino nesta fase da DRAUX.
export const Route = createFileRoute("/mulher")({
  beforeLoad: () => { throw redirect({ to: "/homem", replace: true }); },
  component: () => null,
});
