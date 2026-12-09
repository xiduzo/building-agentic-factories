import { MODULES } from "@factories/curriculum/course";
import { FACTS } from "@factories/curriculum/facts";
import { OutsideLink } from "@/components/outside-link";
import { EXAMPLES } from "./figures";
import { COLLECTIONS, READING } from "./reading";
import type { Source } from "./sources";
import { sourceGroups } from "./sources";

/**
 * The sources page: every page of other people that the course stands on,
 * grouped by module, then the pages that go deeper and the products.
 */

const GROUPS = sourceGroups({
  collections: COLLECTIONS,
  examples: EXAMPLES,
  modules: MODULES,
  reading: READING,
  registry: FACTS,
});

function Item({ source }: { readonly source: Source }) {
  return (
    <li className="grid gap-0.5 border-t py-3">
      <OutsideLink
        className="text-signal font-medium break-words"
        href={source.url}
        note={`We read this page on ${source.read}`}
      >
        {source.title}
      </OutsideLink>
      <ul className="text-muted-foreground grid text-sm">
        {source.claims.map((claim) => (
          <li key={claim}>{claim}</li>
        ))}
      </ul>
    </li>
  );
}

export function Sources() {
  return (
    <main className="mx-auto w-full max-w-[820px] flex-1 px-6 pb-24">
      <header className="grid gap-3 pt-14 pb-10">
        <p className="text-signal font-mono text-xs tracking-widest uppercase">
          Sources
        </p>
        <h1 className="font-display text-4xl font-bold tracking-tight">
          The pages the course stands on
        </h1>
        <p className="text-muted-foreground max-w-prose text-pretty">
          Every number, date, price and product in the course comes from a page
          of other people. This list shows each page once for each module, with
          what the course takes from it. We read every page on the given day. A
          page can move or change after that day.
        </p>
        <nav
          aria-label="Groups of sources"
          className="flex flex-wrap gap-4 pt-2"
        >
          {GROUPS.map((group) => (
            <a
              className="text-sm font-medium underline underline-offset-2"
              href={`#${group.id}`}
              key={group.id}
            >
              {group.title}
            </a>
          ))}
        </nav>
      </header>
      {GROUPS.map((group) => (
        <section
          className="grid scroll-mt-24 pb-12"
          id={group.id}
          key={group.id}
        >
          <h2 className="font-display pb-4 text-3xl font-bold tracking-tight">
            {group.title}
          </h2>
          <ul className="grid border-b">
            {group.sources.map((source) => (
              <Item key={source.url} source={source} />
            ))}
          </ul>
        </section>
      ))}
    </main>
  );
}
