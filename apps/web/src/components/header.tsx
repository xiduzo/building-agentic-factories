import { Button } from "@factories/ui/components/button";
import { cn } from "@factories/ui/lib/utils";
import { Link } from "@tanstack/react-router";
import type { ReactNode } from "react";
import { ThemeToggle } from "./theme-toggle";

const LINKS = [
  { label: "Course", to: "/map" },
  { label: "Practice", to: "/practice" },
] as const;

/**
 * The page header. A lesson puts where the learner is in the middle. On
 * the home page it is as wide as the hero, so the two line up.
 */
export default function Header({
  crumb,
  wide = false,
}: {
  readonly crumb?: ReactNode;
  readonly wide?: boolean;
}) {
  return (
    <header className="bg-background sticky top-0 z-20 border-b">
      <div
        className={cn(
          "mx-auto flex h-16 w-full items-center gap-6 px-6 sm:px-12",
          wide ? "max-w-[120rem] 2xl:px-24" : "max-w-[90rem]"
        )}
      >
        <Link
          aria-label="Building software factories, home"
          className="flex-none font-mono text-xs tracking-wide"
          to="/"
        >
          <span className="hidden sm:inline">building software factories</span>
          <span className="sm:hidden">bsf</span>
        </Link>
        {crumb === undefined ? null : (
          <div className="hidden min-w-0 flex-1 justify-center lg:flex">
            {crumb}
          </div>
        )}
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
