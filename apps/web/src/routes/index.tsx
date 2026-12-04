import { createFileRoute } from "@tanstack/react-router";
import { Hero } from "@/features/home/hero";

export const Route = createFileRoute("/")({
  component: Home,
});

/**
 * The home page is one hero: we are not selling a product, so the figure
 * does the explaining.
 */
function Home() {
  return (
    <main className="w-full">
      <Hero />
    </main>
  );
}
