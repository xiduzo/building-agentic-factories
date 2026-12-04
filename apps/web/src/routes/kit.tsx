import { createFileRoute } from "@tanstack/react-router";
import { KitSheet } from "@/features/stage/kit-sheet";

export const Route = createFileRoute("/kit")({
  component: KitSheet,
  head: () => ({
    meta: [
      { title: "The kit: blocks" },
      {
        content: "Every isometric block the figures of the course use.",
        name: "description",
      },
    ],
  }),
});
