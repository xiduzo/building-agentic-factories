import { useCallback, useSyncExternalStore } from "react";
import { stored } from "@/features/progress/stored";
import type { Work } from "./work";
import { EMPTY, parse } from "./work";

const store = stored("factories:work", parse, EMPTY);

/** The learner's own work in this browser, and the way to change it. */
export const useWork = (): {
  readonly change: (next: (work: Work) => Work) => void;
  readonly work: Work;
} => {
  const work = useSyncExternalStore(
    store.subscribe,
    store.read,
    store.onServer
  );
  const change = useCallback((next: (held: Work) => Work) => {
    store.write(next(store.read()));
  }, []);
  return { change, work };
};
