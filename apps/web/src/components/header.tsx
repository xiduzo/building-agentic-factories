import { Button } from "@factories/ui/components/button";
import { Link } from "@tanstack/react-router";
import { ThemeToggle } from "./theme-toggle";

const LINKS = [
  { label: "Course", to: "/map" },
  { label: "Practice", to: "/practice" },
] as const;

/**
 * The page header. It has the frame of every page, at most 1920px wide, so
 * the two line up.
 */
export default function Header() {
  return (
    <header className="bg-background sticky top-0 z-20 border-b">
      <div className="max-w-page mx-auto flex h-16 w-full items-center gap-6 px-6 sm:px-12 2xl:px-24">
        <Link
          aria-label="Building agentic factories, home"
          className="flex-none font-mono text-xs tracking-wide"
          to="/"
        >
          <span className="hidden sm:inline">building agentic factories</span>
          <span className="sm:hidden">baf</span>
        </Link>
        <nav
          aria-label="Main"
          className="ml-auto flex flex-none items-center gap-1"
        >
          {LINKS.map(({ to, label }) => (
            <Button
              className="text-muted-foreground"
              key={to}
              nativeButton={false}
              render={
                <Link activeProps={{ className: "text-foreground" }} to={to} />
              }
              size="sm"
              variant="ghost"
            >
              {label}
            </Button>
          ))}
          <Button
            className="text-muted-foreground"
            nativeButton={false}
            render={<Link to="/login" />}
            size="sm"
            variant="ghost"
          >
            Sign in
          </Button>
          <ThemeToggle />
        </nav>
      </div>
    </header>
  );
}
