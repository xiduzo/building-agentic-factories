import { cn } from "@factories/ui/lib/utils";

/**
 * The mark: one block, one face lit. The faces take the brand tokens, so the
 * mark follows the theme. `public/favicon.svg` draws the same three faces.
 */
export function LogoMark({ className }: { className?: string }) {
  return (
    <svg
      aria-hidden="true"
      className={cn("size-7 flex-none", className)}
      viewBox="0 0 96 96"
    >
      <path
        d="M48 0l48 24-48 24-48-24z"
        style={{ fill: "var(--brand-top, #eceef1)" }}
      />
      <path
        d="M0 24l48 24v48l-48-24z"
        style={{ fill: "var(--brand-side, #1a1a1a)" }}
      />
      <path
        d="M48 48l48-24v48l-48 24z"
        style={{ fill: "var(--brand, #e8501e)" }}
      />
    </svg>
  );
}

/** The mark and the mono wordmark, set on two lines. */
export function Logo({ className }: { className?: string }) {
  return (
    <span className={cn("flex items-center gap-3", className)}>
      <LogoMark />
      <span className="hidden font-mono text-[11px] leading-[14px] sm:block">
        agentic
        <br />
        factories
      </span>
    </span>
  );
}
