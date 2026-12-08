import { cn } from "@factories/ui/lib/utils";
import { ArrowUpRight } from "lucide-react";
import type { ReactNode } from "react";

const WWW = /^www\./u;

/** The name of the site a link goes to, without "www". */
const siteOf = (url: string): string => {
  try {
    return new URL(url).hostname.replace(WWW, "");
  } catch {
    return url;
  }
};

/**
 * A link to a page of other people. It has a full underline and an arrow
 * that points out of the page, and it opens in a new tab, so the learner
 * keeps their place. The hint names the site and what we know of the page.
 */
export function OutsideLink({
  children,
  className,
  href,
  note,
}: {
  readonly children: ReactNode;
  readonly className?: string;
  readonly href: string;
  /** What we know of the page: the month it was true, the day we read it. */
  readonly note: string;
}) {
  return (
    <a
      className={cn(
        "decoration-muted-foreground hover:decoration-signal focus-visible:decoration-signal underline decoration-1 underline-offset-4 hover:decoration-2",
        className
      )}
      href={href}
      rel="noopener noreferrer"
      target="_blank"
      title={`${siteOf(href)}. ${note}. Opens in a new tab.`}
    >
      {children}
      {" "}
      <ArrowUpRight
        aria-hidden="true"
        className="text-muted-foreground inline size-[0.85em] align-baseline"
      />
      <span className="sr-only"> (opens another site in a new tab)</span>
    </a>
  );
}
