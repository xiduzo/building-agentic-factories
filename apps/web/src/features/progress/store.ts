import { useCallback, useSyncExternalStore } from "react";
import type { Progress } from "./progress";
import { completeStep, EMPTY, parse } from "./progress";
import { stored } from "./stored";

const store = stored("factories:progress", parse, EMPTY);

/** The learner's progress in this browser, and the way to add to it. */
export const useProgress = (): {
  readonly complete: (lesson: string, step: string) => void;
  readonly progress: Progress;
} => {
  const progress = useSyncExternalStore(
    store.subscribe,
    store.read,
    store.onServer
  );
  const complete = useCallback((lesson: string, step: string) => {
    store.write(completeStep(store.read(), lesson, step));
  }, []);
  return { complete, progress };
};
