import { createFileRoute, redirect } from "@tanstack/react-router";

// The newsroom held the previous brand's press articles; its old address leads home.
export const Route = createFileRoute("/newsroom")({
  beforeLoad: () => {
    throw redirect({ to: "/", statusCode: 301 });
  },
});
