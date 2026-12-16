import { createFileRoute, redirect } from "@tanstack/react-router";

export const Route = createFileRoute("/index.php")({
  beforeLoad: () => {
    throw redirect({ to: "/", statusCode: 301 });
  },
});
