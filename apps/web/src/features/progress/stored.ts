/**
 * One value kept in the storage of the browser, for `useSyncExternalStore`.
 * Storage can be turned off: the course still works, and keeps nothing.
 */
export interface Stored<T> {
  readonly onServer: () => T;
  readonly read: () => T;
  readonly subscribe: (listener: () => void) => () => void;
  readonly write: (value: T) => void;
}

export const stored = <T>(
  key: string,
  parse: (text: string | null) => T,
  empty: T
): Stored<T> => {
  const listeners = new Set<() => void>();
  let cached: { readonly text: string | null; readonly value: T } = {
    text: null,
    value: empty,
  };
  const read = (): T => {
    let text: string | null = null;
    try {
      text = window.localStorage.getItem(key);
    } catch {
      // Storage is off.
    }
    if (text !== cached.text) {
      cached = { text, value: parse(text) };
    }
    return cached.value;
  };
  const write = (value: T): void => {
    try {
      window.localStorage.setItem(key, JSON.stringify(value));
    } catch {
      // Storage is off.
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
  return { onServer: () => empty, read, subscribe, write };
};
