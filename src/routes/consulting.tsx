import { createFileRoute, redirect } from "@tanstack/react-router";
export const Route = createFileRoute("/consulting")({
  beforeLoad: () => {
    throw redirect({ to: "/engineering-services", statusCode: 301 });
  },
});
