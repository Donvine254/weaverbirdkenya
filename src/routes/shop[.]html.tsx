import { createFileRoute, redirect } from "@tanstack/react-router";

export const Route = createFileRoute("/shop.html")({
  beforeLoad: () => {
    throw redirect({ to: "/products", statusCode: 301 });
  },
});
