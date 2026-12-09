import { isChecked, LESSONS } from "@factories/curriculum/course";
import tailwindcss from "@tailwindcss/vite";
import { tanstackStart } from "@tanstack/react-start/plugin/vite";
import { varlockVitePlugin } from "@varlock/vite-integration";
import viteReact from "@vitejs/plugin-react";
import { defineConfig } from "vite";

export default defineConfig({
  // GitHub Pages serves the course under the repository name. CI sets
  // BASE_PATH; locally the course stays at the root.
  base: process.env.BASE_PATH ?? "/",
  server: {
    port: 3001,
  },
  resolve: {
    tsconfigPaths: true,
  },
  plugins: [
    varlockVitePlugin({ ssrInjectMode: "auto-load" }),
    tailwindcss(),
    tanstackStart({
      // The course is prerendered: the course map, Practice, the glossary,
      // the sources and every step of every lesson that is open to the
      // public. The list comes from the course itself.
      pages: [
        { path: "/" },
        { path: "/practice" },
        { path: "/glossary" },
        { path: "/sources" },
        ...LESSONS.filter((lesson) => isChecked(lesson.id)).flatMap((lesson) =>
          lesson.steps.map((_step, index) => ({
            path: `/learn/${lesson.id}/${index + 1}`,
          }))
        ),
      ],
      prerender: { crawlLinks: false, enabled: true },
    }),
    viteReact(),
  ],
});
