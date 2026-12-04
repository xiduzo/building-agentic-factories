import { Button } from "@factories/ui/components/button";
import { Link } from "@tanstack/react-router";

export default function Footer() {
  return (
    <footer className="border-foreground border-t">
      <div className="text-muted-foreground max-w-page mx-auto flex w-full flex-wrap items-center gap-4 px-6 py-6 text-sm sm:px-12 2xl:px-24">
        <p>Building Agentic Factories, a working title. Free and open.</p>
        <nav aria-label="Footer" className="ml-auto flex gap-1 font-mono">
          <Button
            nativeButton={false}
            render={<Link to="/map" />}
            size="xs"
            variant="link"
          >
            Course map
          </Button>
          <Button
            nativeButton={false}
            render={<Link to="/practice" />}
            size="xs"
            variant="link"
          >
            Practice
          </Button>
        </nav>
      </div>
    </footer>
  );
}
