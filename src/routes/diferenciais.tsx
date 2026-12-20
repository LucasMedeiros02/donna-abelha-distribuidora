import { createFileRoute, redirect } from "@tanstack/react-router";

// A página "Diferenciais" foi incorporada a "A empresa"; o endereço antigo apenas encaminha.
export const Route = createFileRoute("/diferenciais")({
  beforeLoad: () => {
    throw redirect({ to: "/empresa", hash: "diferenciais", statusCode: 301 });
  },
});
