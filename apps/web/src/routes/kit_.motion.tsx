import { createFileRoute } from "@tanstack/react-router";
import { MotionSheet } from "@/features/stage/motion-sheet";

export const Route = createFileRoute("/kit_/motion")({
  component: MotionSheet,
  head: () => ({
    meta: [
      { title: "The kit: motion" },
      {
        content: "A debug page: every block of the kit, with its motion.",
        name: "description",
      },
    ],
  }),
});
