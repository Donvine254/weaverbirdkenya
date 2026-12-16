import { createFileRoute, redirect } from "@tanstack/react-router";

export const Route = createFileRoute("/service.html")({
  beforeLoad: () => {
    throw redirect({ to: "/services", statusCode: 301 });
  },
});
