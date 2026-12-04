"use strict";
/**
 * The import boundaries (G1-G5 in AGENTS.md). Run with `bun run lint:arch`.
 * A rule here fails the commit; never loosen one to get green.
 */
const OURS = "^(packages|apps)/";
const TEST = "\\.test\\.tsx?$";

/** @type {import('dependency-cruiser').IConfiguration} */
module.exports = {
  forbidden: [
    {
      name: "g1-scene-is-pure",
      comment: "packages/scene imports nothing outside itself.",
      severity: "error",
      from: { path: "^packages/scene/src", pathNot: TEST },
      to: { pathNot: "^packages/scene/src" },
    },
    {
      name: "g1-simulator-is-pure",
      comment: "packages/simulator imports nothing outside itself.",
      severity: "error",
      from: { path: "^packages/simulator/src", pathNot: TEST },
      to: { pathNot: "^packages/simulator/src" },
    },
    {
      name: "g2-curriculum-imports-scene-and-zod",
      comment:
        "packages/curriculum imports only itself, packages/scene and zod.",
      severity: "error",
      from: { path: "^packages/curriculum/(src|lessons)", pathNot: TEST },
      to: {
        pathNot: [
          "^packages/curriculum/(src|lessons)",
          "^packages/scene/src",
          "node_modules/zod",
        ],
      },
    },
    {
      name: "g3-lessons-use-the-authoring-api",
      comment:
        "A lesson imports only define-lesson, facts, and the scene builders and kit.",
      severity: "error",
      from: { path: "^packages/curriculum/lessons" },
      to: {
        pathNot: [
          "^packages/curriculum/src/(define-lesson|facts)\\.ts$",
          "^packages/scene/src/(build|kit)\\.ts$",
        ],
      },
    },
    {
      name: "g4-web-imports-no-server-code",
      comment: "apps/web never imports the server, the database or auth.",
      severity: "error",
      from: { path: "^apps/web/src" },
      to: { path: ["^apps/server", "^packages/db", "^packages/auth/"] },
    },
    {
      name: "g5-the-course-runs-in-the-browser",
      comment:
        "Learn, Practice, Stage and Progress call no API: no oRPC client, no auth client, no API package.",
      severity: "error",
      from: { path: "^apps/web/src/features/(learn|practice|stage|progress)" },
      to: {
        path: [
          "^apps/web/src/utils/orpc",
          "^apps/web/src/lib/auth-client",
          "^packages/api",
          "node_modules/@orpc",
          "node_modules/better-auth",
        ],
      },
    },
    {
      name: "pure-packages-do-not-import-apps",
      comment: "A package never imports an app.",
      severity: "error",
      from: { path: "^packages/" },
      to: { path: "^apps/" },
    },
    {
      name: "no-circular",
      comment: "No circular imports.",
      severity: "error",
      from: { path: OURS },
      to: { circular: true },
    },
  ],
  options: {
    doNotFollow: { path: "node_modules" },
    exclude: { path: ["routeTree\\.gen\\.ts$", "/dist/", "\\.output/"] },
    tsPreCompilationDeps: true,
    tsConfig: { fileName: "tsconfig.depcruise.json" },
    enhancedResolveOptions: {
      exportsFields: ["exports"],
      conditionNames: ["import", "default", "types"],
      extensions: [".ts", ".tsx", ".js", ".mjs", ".json"],
    },
  },
};
