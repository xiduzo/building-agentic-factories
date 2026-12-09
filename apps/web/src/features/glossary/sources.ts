import type { Module } from "@factories/curriculum/course";
import type { FactRegistry } from "@factories/curriculum/facts";
import type { Example } from "./figures";
import type { Reading } from "./reading";

/**
 * Every page of other people that the course stands on, in groups: the
 * sources of the facts per module, the pages that go deeper and the
 * product pages of the glossary. A page is in a group once.
 */

/** One page, with what the course takes from it. */
export interface Source {
  /** What the course takes from the page, one line for each fact. */
  readonly claims: readonly string[];
  /** The day we read the page, as YYYY-MM-DD. */
  readonly read: string;
  /** The title, or where the page is when we have no title. */
  readonly title: string;
  readonly url: string;
}

export interface SourceGroup {
  readonly id: string;
  readonly sources: readonly Source[];
  readonly title: string;
}

const WWW = /^www\./u;
const END_SLASH = /\/$/u;

/** The site and the path of a page, without "https://" and "www". */
export const placeOf = (url: string): string => {
  try {
    const { hostname, pathname } = new URL(url);
    return `${hostname.replace(WWW, "")}${pathname}`.replace(END_SLASH, "");
  } catch {
    return url;
  }
};

/** The facts of one module, one entry for each page they come from. */
const factSources = (
  registry: FactRegistry,
  prefix: string
): readonly Source[] => {
  const byUrl = new Map<string, { claims: string[]; read: string }>();
  for (const [factId, entry] of Object.entries(registry)) {
    if (!factId.startsWith(prefix)) {
      continue;
    }
    const known = byUrl.get(entry.source.url);
    if (known === undefined) {
      byUrl.set(entry.source.url, {
        claims: [entry.value],
        read: entry.source.read,
      });
    } else if (!known.claims.includes(entry.value)) {
      known.claims.push(entry.value);
    }
  }
  return [...byUrl].map(([url, { claims, read }]) => ({
    claims,
    read,
    title: placeOf(url),
    url,
  }));
};

const unique = <T>(items: readonly T[], urlOf: (item: T) => string): T[] => [
  ...new Map(items.map((item) => [urlOf(item), item])).values(),
];

/** The groups of the sources page, in the order the page shows them. */
export const sourceGroups = ({
  collections,
  examples,
  modules,
  reading,
  registry,
}: {
  readonly collections: readonly Reading[];
  readonly examples: Readonly<Record<string, readonly Example[]>>;
  readonly modules: readonly Module[];
  readonly reading: Readonly<Record<string, readonly Reading[]>>;
  readonly registry: FactRegistry;
}): SourceGroup[] => {
  const perModule = modules.map((module) => ({
    id: `module-${module.id}`,
    sources: factSources(registry, `m${module.id.slice(0, 2)}.`),
    title: module.title,
  }));
  const deeper = unique(
    [...Object.values(reading).flat(), ...collections],
    (page) => page.url
  );
  const products = unique(
    Object.values(examples).flat(),
    (example) => example.source.url
  );
  return [
    ...perModule,
    {
      id: "read-more",
      sources: deeper.map((page) => ({
        claims: [`${page.by}: ${page.note}`],
        read: page.read,
        title: page.title,
        url: page.url,
      })),
      title: "Pages that go deeper",
    },
    {
      id: "products",
      sources: products.map((example) => ({
        claims: [example.note],
        read: example.source.read,
        title: example.value,
        url: example.source.url,
      })),
      title: "Products in the glossary",
    },
  ].filter((group) => group.sources.length > 0);
};
