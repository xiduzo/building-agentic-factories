import { Button } from "@factories/ui/components/button";
import { Link } from "@tanstack/react-router";
import { ArrowUpRight } from "lucide-react";
import { Logo } from "./logo";
import { ThemeToggle } from "./theme-toggle";

const LINKS = [
  { label: "Course", to: "/map" },
  { label: "Glossary", to: "/glossary" },
] as const;

const NIGHT_SHIFT = "https://xiduzo.github.io/nightshift/";
const REPOSITORY = "https://github.com/xiduzo/building-agentic-factories";

function GitHubMark() {
  return (
    <svg aria-hidden="true" fill="currentColor" viewBox="0 0 16 16">
      <path d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27.68 0 1.36.09 2 .27 1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.013 8.013 0 0 0 16 8c0-4.42-3.58-8-8-8z" />
    </svg>
  );
}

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
          className="flex-none"
          to="/"
        >
          <Logo />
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
            className="text-muted-foreground hidden md:inline-flex"
            nativeButton={false}
            render={
              <a href={NIGHT_SHIFT} rel="noopener noreferrer" target="_blank" />
            }
            size="sm"
            variant="ghost"
          >
            Build your own agentic factory
            <ArrowUpRight aria-hidden="true" />
            <span className="sr-only"> (opens another site in a new tab)</span>
          </Button>
          <Button
            aria-label="The course on GitHub (opens in a new tab)"
            className="text-muted-foreground"
            nativeButton={false}
            render={
              <a href={REPOSITORY} rel="noopener noreferrer" target="_blank" />
            }
            size="icon"
            variant="ghost"
          >
            <GitHubMark />
          </Button>
          <ThemeToggle />
        </nav>
      </div>
    </header>
  );
}
