/**
 * The subject words of the course, read from GLOSSARY.md. That file is the
 * one place where a word gets its meaning; the glossary page shows it as it
 * is written there.
 */

export interface Term {
  /** The words not to use for it, as the file gives them. */
  readonly avoid: string;
  /** The term as an anchor on the page: "chat-app". */
  readonly id: string;
  readonly meaning: string;
  readonly name: string;
}

export interface Group {
  readonly terms: readonly Term[];
  readonly title: string;
}

const SUBJECT = "## The subject";
const SECTION = /^## /mu;
const GROUP = /^### (?<title>.+)$/u;
const TERM = /^\*\*.+:$/u;
const AVOID = /^_Avoid_: /u;
const STARS = /\*\*/gu;
const SPACES = /\s+/gu;
const BLANK_LINE = /\n\s*\n/u;

const idOf = (name: string): string => name.toLowerCase().replace(SPACES, "-");

/** One block of lines, from the line with the term to the blank line. */
const termOf = (lines: readonly string[]): Term => {
  const name = (lines[0] ?? "").replace(STARS, "").slice(0, -1);
  const rest = lines.slice(1);
  const cut = rest.findIndex((line) => AVOID.test(line));
  const meaning = cut === -1 ? rest : rest.slice(0, cut);
  const avoid = cut === -1 ? [] : rest.slice(cut);
  return {
    avoid: avoid.join(" ").replace(AVOID, ""),
    id: idOf(name),
    meaning: meaning.join(" "),
    name,
  };
};

/** The groups of subject words, in the order of the file. */
export const subjectGroups = (markdown: string): Group[] => {
  const start = markdown.indexOf(SUBJECT);
  if (start === -1) {
    return [];
  }
  const after = markdown.slice(start + SUBJECT.length);
  const end = after.search(SECTION);
  const body = end === -1 ? after : after.slice(0, end);
  const groups: { terms: Term[]; title: string }[] = [];
  for (const block of body.split(BLANK_LINE)) {
    const lines = block.trim().split("\n");
    const title = GROUP.exec(lines[0] ?? "")?.groups?.title;
    const last = groups.at(-1);
    if (title !== undefined) {
      groups.push({ terms: [], title });
    } else if (last !== undefined && TERM.test(lines[0] ?? "")) {
      last.terms.push(termOf(lines));
    }
  }
  return groups;
};
