import type { NodePart } from "@factories/scene/model";
import { Link } from "@tanstack/react-router";
import { Plate } from "react-isokit";
import { OutsideLink } from "@/components/outside-link";
import { boundsOf, PartBody } from "@/features/stage/parts";
import GLOSSARY from "../../../../../GLOSSARY.md?raw";
import type { Example } from "./figures";
import { BLOCKS, EXAMPLES, EXTRAS } from "./figures";
import { subjectGroups } from "./parse";
import type { Reading } from "./reading";
import { COLLECTIONS, READING } from "./reading";

/**
 * The glossary page: each subject word of the course with its meaning, the
 * block that the figures draw for it, products that are an example, and
 * pages of other people that go deeper.
 */

const GROUPS = subjectGroups(GLOSSARY);

const LABEL =
  "text-muted-foreground font-mono text-[11px] font-bold uppercase tracking-wider";

/** One block of the kit, alone on its pad. */
function Block({
  name,
  part,
}: {
  readonly name: string;
  readonly part: NodePart;
}) {
  return (
    <Plate
      aspect={0.8}
      credit={false}
      fit={boundsOf(part)}
      label={`The block that the figures draw for: ${name}.`}
      pad={0.06}
      role="img"
    >
      <g className="fig-part">
        <PartBody node={part} />
      </g>
    </Plate>
  );
}

function Examples({ examples }: { readonly examples: readonly Example[] }) {
  return (
    <div className="grid gap-1 pt-1">
      <p className={LABEL}>In real use, as of {examples[0]?.asOf}</p>
      <ul className="grid gap-0.5 text-sm">
        {examples.map((example) => (
          <li key={example.source.url}>
            <OutsideLink
              className="text-signal font-medium"
              href={example.source.url}
              note={`As of ${example.asOf}`}
            >
              {example.value}
            </OutsideLink>
            <span className="text-muted-foreground">: {example.note}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

/** Pages that go deeper, each with its maker and what it gives. */
function ReadMore({ pages }: { readonly pages: readonly Reading[] }) {
  return (
    <div className="grid gap-1 pt-1">
      <p className={LABEL}>Read more</p>
      <ul className="grid gap-1 text-sm">
        {pages.map((page) => (
          <li key={page.url}>
            <OutsideLink
              className="text-signal font-medium"
              href={page.url}
              note={`We read this page on ${page.read}`}
            >
              {page.title}
            </OutsideLink>
            <span className="text-muted-foreground">
              , {page.by}: {page.note}
            </span>
          </li>
        ))}
      </ul>
    </div>
  );
}

/** One word: its block or an empty place, then its name and meaning. */
function Entry({
  examples,
  id,
  meaning,
  name,
  pages,
  part,
}: {
  readonly examples?: readonly Example[] | undefined;
  readonly id: string;
  readonly meaning: string;
  readonly name: string;
  readonly pages?: readonly Reading[] | undefined;
  readonly part?: NodePart | undefined;
}) {
  return (
    <li
      className="grid scroll-mt-24 grid-cols-[72px_1fr] items-center gap-x-5 border-t py-5 sm:grid-cols-[112px_1fr] sm:gap-x-8"
      id={id}
    >
      <div>{part === undefined ? null : <Block name={name} part={part} />}</div>
      <div className="grid gap-1.5">
        <h3 className="font-display text-xl font-bold">{name}</h3>
        <p className="text-[15px] leading-relaxed text-pretty">{meaning}</p>
        {examples === undefined ? null : <Examples examples={examples} />}
        {pages === undefined ? null : <ReadMore pages={pages} />}
      </div>
    </li>
  );
}

export function Glossary() {
  return (
    <main className="mx-auto w-full max-w-[820px] flex-1 px-6 pb-24">
      <header className="grid gap-3 pt-14 pb-10">
        <p className="text-signal font-mono text-xs tracking-widest uppercase">
          Glossary
        </p>
        <h1 className="font-display text-4xl font-bold tracking-tight">
          The words of the course
        </h1>
        <p className="text-muted-foreground max-w-prose text-pretty">
          The course uses one word for each thing. A word with a block next to
          it is drawn as that block in the figures. The lessons name no
          products; this page does. Products change faster than the words, so
          each list of examples shows the month in which we read the pages.
          Below many words is a list with the name Read more: pages of other
          people that go deeper than the course.
        </p>
        <nav aria-label="Groups of words" className="flex flex-wrap gap-4 pt-2">
          {GROUPS.map((group) => (
            <a
              className="text-sm font-medium underline underline-offset-2"
              href={`#${group.terms[0]?.id ?? ""}`}
              key={group.title}
            >
              {group.title}
            </a>
          ))}
          <a
            className="text-sm font-medium underline underline-offset-2"
            href="#more-blocks"
          >
            More blocks
          </a>
          <a
            className="text-sm font-medium underline underline-offset-2"
            href="#go-further"
          >
            Go further
          </a>
        </nav>
      </header>
      {GROUPS.map((group) => (
        <section className="grid pb-12" key={group.title}>
          <h2 className="font-display pb-4 text-3xl font-bold tracking-tight">
            {group.title}
          </h2>
          <ul className="grid border-b">
            {group.terms.map((term) => (
              <Entry
                examples={EXAMPLES[term.name]}
                id={term.id}
                key={term.id}
                meaning={term.meaning}
                name={term.name}
                pages={READING[term.name]}
                part={BLOCKS[term.name]}
              />
            ))}
          </ul>
        </section>
      ))}
      <section className="grid scroll-mt-24 pb-12" id="more-blocks">
        <h2 className="font-display text-3xl font-bold tracking-tight">
          More blocks
        </h2>
        <p className="text-muted-foreground max-w-prose pt-2 pb-4 text-pretty">
          These blocks are in the figures too. A line between two blocks is a
          link: work or text goes from the one to the other. A dot that moves on
          a link is a packet: a message, a ticket, a piece of work. A block in
          red has a fault.
        </p>
        <ul className="grid border-b">
          {EXTRAS.map((extra) => (
            <Entry
              id={`block-${extra.part.id}`}
              key={extra.part.id}
              meaning={extra.meaning}
              name={extra.name}
              part={extra.part}
            />
          ))}
        </ul>
      </section>
      <section className="grid scroll-mt-24" id="go-further">
        <h2 className="font-display text-3xl font-bold tracking-tight">
          Go further
        </h2>
        <p className="text-muted-foreground max-w-prose pt-2 pb-4 text-pretty">
          These collections are about no one word. Each of them leads to many
          more pages. We opened and read every page on this list, but a page can
          move or change after that day.
        </p>
        <div className="border-t border-b py-5">
          <ReadMore pages={COLLECTIONS} />
        </div>
        <p className="text-muted-foreground max-w-prose pt-6 text-pretty">
          Every page the course stands on is on one list, grouped by module:{" "}
          <Link
            className="text-foreground font-medium underline underline-offset-4"
            to="/sources"
          >
            all sources
          </Link>
          .
        </p>
      </section>
    </main>
  );
}
