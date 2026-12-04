import { Button } from "@factories/ui/components/button";
import { Volume2, VolumeX } from "lucide-react";
import { useCallback, useEffect, useRef } from "react";
import type { SoundName } from "react-isokit";
import {
  configureSound,
  playSound,
  primeSound,
  soundPreference,
  useSoundEnabled,
} from "react-isokit";
import type { Cue } from "./cues";
import { cuesOf } from "./cues";
import type { Factory } from "./factory";
import { admit, SILENT } from "./mixer";

// Sound is off until the reader turns it on. The choice is kept, and the
// browser still plays nothing before the reader touched the page.
configureSound({ defaultOn: false, storageKey: "factories:sound" });

/** All that sounds: the cues of the factory and what the reader does. */
export type Effect = Cue | "pointed" | "pressed" | "switched";

interface Sound {
  /** How loud it plays, from zero to one. */
  readonly level: number;
  readonly name: SoundName;
  /** How long it rings. */
  readonly seconds: number;
}

/**
 * Each sound and its own level. What happens all the time is quiet, what
 * the reader did or waits for is loud.
 */
const SOUNDS: Readonly<Record<Effect, Sound>> = {
  arrived: { level: 0.16, name: "notify", seconds: 0.3 },
  back: { level: 0.14, name: "roll", seconds: 0.2 },
  caught: { level: 0.22, name: "error", seconds: 0.35 },
  delivered: { level: 0.2, name: "done", seconds: 0.4 },
  escalated: { level: 0.24, name: "whoosh", seconds: 0.4 },
  finished: { level: 0.5, name: "complete", seconds: 0.7 },
  moved: { level: 0.08, name: "tick", seconds: 0.1 },
  pointed: { level: 0.1, name: "relay", seconds: 0.1 },
  pressed: { level: 0.35, name: "press", seconds: 0.1 },
  sent: { level: 0.45, name: "paper", seconds: 0.2 },
  settled: { level: 0.18, name: "latch", seconds: 0.2 },
  stepped: { level: 0.3, name: "tick", seconds: 0.1 },
  switched: { level: 0.35, name: "toggle", seconds: 0.1 },
};

let mix = SILENT;

/** Plays one sound at its own level, if sound is on. */
export function sound(effect: Effect): void {
  if (!soundPreference.get()) {
    return;
  }
  const { level, name, seconds } = SOUNDS[effect];
  const next = admit(mix, level, seconds, performance.now() / 1000);
  if (next === undefined) {
    return;
  }
  mix = next;
  // Sound is on here, so `defaultOn` keeps it on where the browser cannot
  // store the choice.
  configureSound({ defaultOn: true, volume: level });
  playSound(name);
}

/** Loudest first, so the mixer keeps the loudest cue of one change. */
const loudestFirst = (a: Cue, b: Cue): number =>
  SOUNDS[b].level - SOUNDS[a].level;

/** Plays what happened in the factory since the last change. */
export function useFactorySound(factory: Factory): void {
  const before = useRef(factory);
  useEffect(() => {
    for (const cue of cuesOf(before.current, factory).toSorted(loudestFirst)) {
      sound(cue);
    }
    before.current = factory;
  }, [factory]);
}

/** Turns the sound of the factory on and off. */
export function SoundSwitch() {
  const [on, setOn] = useSoundEnabled();
  const toggle = useCallback(() => {
    setOn(!on);
    if (!on) {
      sound("switched");
    }
  }, [on, setOn]);
  return (
    <Button
      aria-label={on ? "Turn the sound off" : "Turn the sound on"}
      aria-pressed={on}
      onClick={toggle}
      onPointerEnter={primeSound}
      size="icon-xs"
      variant="ghost"
    >
      {on ? <Volume2 /> : <VolumeX />}
    </Button>
  );
}
