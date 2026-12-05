import { writeFile } from "node:fs/promises";
import { courseMarkdown } from "../packages/curriculum/src/export.ts";

/**
 * Writes the whole course to `COURSE.md` at the root of the repository.
 * The file is not in git: run `bun run course:md` to make it again.
 */
const target = new URL("../COURSE.md", import.meta.url);
const text = courseMarkdown();
await writeFile(target, text);
console.log(`Wrote COURSE.md (${text.split("\n").length} lines).`);
