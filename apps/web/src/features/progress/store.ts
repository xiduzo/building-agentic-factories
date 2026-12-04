import { useCallback, useSyncExternalStore } from "react";
import type { Progress } from "./progress";
import { completeStep, EMPTY, parse } from "./progress";

const KEY = "factories:progress";

const listeners = new Set<() => void>();
let cached: { readonly text: string | null; readonly value: Progress } = {
  text: null,
  value: EMPTY,
};

const read = (): Progress => {
  let text: string | null = null;
  try {
    text = window.localStorage.getItem(KEY);
  } catch {
    // Storage can be turned off. The course still works, without progress.
  }
  if (text !== cached.text) {
    cached = { text, value: parse(text) };
  }
  return cached.value;
};

const write = (progress: Progress): void => {
  try {
    window.localStorage.setItem(KEY, JSON.stringify(progress));
  } catch {
    // See `read`.
  }
  for (const listener of listeners) {
    listener();
  }
};

const subscribe = (listener: () => void): (() => void) => {
  listeners.add(listener);
  window.addEventListener("storage", listener);
  return () => {
    listeners.delete(listener);
    window.removeEventListener("storage", listener);
  };
};

const onServer = (): Progress => EMPTY;

/** The learner's progress in this browser, and the way to add to it. */
export const useProgress = (): {
  readonly complete: (lesson: string, step: string) => void;
  readonly progress: Progress;
} => {
  const progress = useSyncExternalStore(subscribe, read, onServer);
  const complete = useCallback((lesson: string, step: string) => {
    write(completeStep(read(), lesson, step));
  }, []);
  return { complete, progress };
};
