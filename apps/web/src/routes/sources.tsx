import { createFileRoute } from "@tanstack/react-router";
import { Sources } from "@/features/glossary/sources-page";

export const Route = createFileRoute("/sources")({
  component: Sources,
  head: () => ({
    meta: [
      { title: "Sources · Building Agentic Factories" },
      {
        content:
          "Every page the course stands on, grouped by module, with what the course takes from it.",
        name: "description",
      },
    ],
  }),
});
