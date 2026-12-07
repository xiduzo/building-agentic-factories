import { createFileRoute } from "@tanstack/react-router";
import { Glossary } from "@/features/glossary/glossary";

export const Route = createFileRoute("/glossary")({
  component: Glossary,
  head: () => ({
    meta: [
      { title: "Glossary · Building Agentic Factories" },
      {
        content:
          "The words of the course, the blocks that the figures draw for them, products that are an example, and pages that go deeper.",
        name: "description",
      },
    ],
  }),
});
