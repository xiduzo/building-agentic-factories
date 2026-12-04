import type { FactoryConfig } from "@factories/simulator/config";
import { DEFAULT_CONFIG, DIALS } from "@factories/simulator/config";
import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { useCallback } from "react";
import { Practice } from "@/features/practice/practice";

type PracticeSearch = Partial<FactoryConfig> & { readonly seed?: number };

const DEFAULT_SEED = 1;

const numberIn = (
  search: Record<string, unknown>,
  key: string
): number | undefined => {
  const value = Number(search[key]);
  return search[key] === undefined || Number.isNaN(value) ? undefined : value;
};

export const Route = createFileRoute("/practice")({
  component: PracticeRoute,
  head: () => ({ meta: [{ title: "Practice: break a factory" }] }),
  // Only the dials that differ from the default are in the address.
  validateSearch: (search: Record<string, unknown>): PracticeSearch => {
    const result: Record<string, number> = {};
    for (const key of [...DIALS.map((dial) => dial.key), "seed"]) {
      const value = numberIn(search, key);
      if (value !== undefined) {
        result[key] = value;
      }
    }
    return result;
  },
});

function PracticeRoute() {
  const { seed = DEFAULT_SEED, ...dials } = Route.useSearch();
  const navigate = useNavigate({ from: "/practice" });
  const config: FactoryConfig = { ...DEFAULT_CONFIG, ...dials };

  const onChange = useCallback(
    (next: FactoryConfig, nextSeed: number) => {
      const search: Record<string, number> = {};
      for (const dial of DIALS) {
        if (next[dial.key] !== DEFAULT_CONFIG[dial.key]) {
          search[dial.key] = next[dial.key];
        }
      }
      if (nextSeed !== DEFAULT_SEED) {
        search.seed = nextSeed;
      }
      navigate({ replace: true, resetScroll: false, search });
    },
    [navigate]
  );

  return <Practice config={config} onChange={onChange} seed={seed} />;
}
