import type { Tone } from "./model.ts";

export interface ToneColours {
  readonly fill: string;
  readonly stroke: string;
}

/** Every colour and the font of a drawing. A lesson never names one. */
export interface Theme {
  readonly accent: string;
  readonly font: string;
  readonly ink: string;
  readonly muted: string;
  readonly paper: string;
  readonly tones: Readonly<Record<Tone, ToneColours>>;
}

const FONT = "ui-sans-serif, system-ui, sans-serif";

export const lightTheme: Theme = {
  accent: "#b04a22",
  font: FONT,
  ink: "#2b2620",
  muted: "#6f675b",
  paper: "#fbf8f1",
  tones: {
    amber: { fill: "#f1ddb0", stroke: "#9b6512" },
    blue: { fill: "#cddbe4", stroke: "#2c5674" },
    green: { fill: "#dde0bf", stroke: "#666b28" },
    neutral: { fill: "#e8e2d4", stroke: "#5d564b" },
    red: { fill: "#f0cbb9", stroke: "#b04a22" },
    violet: { fill: "#e1d3df", stroke: "#6c4870" },
  },
};

const tone = (name: Tone): ToneColours => ({
  fill: `var(--scene-${name}-fill)`,
  stroke: `var(--scene-${name}-stroke)`,
});

/**
 * A theme that reads CSS variables, so one drawing follows the page's light
 * or dark mode. The web app defines the variables.
 */
export const cssTheme: Theme = {
  accent: "var(--scene-accent)",
  font: "var(--scene-font, ui-sans-serif, system-ui, sans-serif)",
  ink: "var(--scene-ink)",
  muted: "var(--scene-muted)",
  paper: "var(--scene-paper)",
  tones: {
    amber: tone("amber"),
    blue: tone("blue"),
    green: tone("green"),
    neutral: tone("neutral"),
    red: tone("red"),
    violet: tone("violet"),
  },
};
