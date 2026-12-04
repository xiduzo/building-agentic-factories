import {
  Item,
  ItemActions,
  ItemContent,
  ItemDescription,
  ItemGroup,
  ItemTitle,
} from "@factories/ui/components/item";
import { cn } from "@factories/ui/lib/utils";
import type { CSSProperties } from "react";
import { useEffect, useMemo, useRef, useState } from "react";
import type { Job, Segment, Tone } from "./factory";
import { LAYERS, segments, status } from "./factory";

/** The height of one row, in pixels. Rows move by whole rows. */
export const ROW_PX = 64;
/** How long a row that left stays on screen while it scrolls away. */
const LEAVE_MS = 600;

const TONE_TEXT: Readonly<Record<Tone, string>> = {
  alarm: "text-alarm",
  busy: "text-busy",
  done: "text-done",
};
export const TONE_FILL: Readonly<Record<Segment, string>> = {
  alarm: "bg-alarm",
  busy: "bg-busy",
  done: "bg-done",
  passed: "bg-signal",
  pending: "bg-border",
};

interface Leaving {
  /** The row it held when it left. */
  readonly from: number;
  readonly item: Job;
}

/**
 * The requests that just left the list, kept for a moment so they can
 * scroll out instead of vanishing.
 */
function useLeaving(rows: readonly Job[]): readonly Leaving[] {
  const [leaving, setLeaving] = useState<readonly Leaving[]>([]);
  const previous = useRef(rows);
  useEffect(() => {
    const ids = new Set(rows.map((item) => item.id));
    const gone = previous.current.flatMap((item, from) =>
      ids.has(item.id) ? [] : [{ from, item }]
    );
    previous.current = rows;
    if (gone.length === 0) {
      return;
    }
    setLeaving((before) => [...before, ...gone]);
    // No cleanup: the timer must run even if the rows change again first.
    window.setTimeout(
      () =>
        setLeaving((before) =>
          before.filter((each) => !gone.some((g) => g.item.id === each.item.id))
        ),
      LEAVE_MS
    );
  }, [rows]);
  return leaving;
}

function RowBody({ item }: { readonly item: Job }) {
  const { text, tone } = status(item);
  return (
    <>
      <ItemContent className="min-w-0 gap-0.5">
        <ItemTitle className="block truncate text-sm font-normal">
          “{item.text}”
          {item.mine ? (
            <span className="text-busy ml-2 font-mono text-[10px]">you</span>
          ) : null}
        </ItemTitle>
        <ItemDescription
          className={cn("truncate font-mono text-xs", TONE_TEXT[tone])}
        >
          {text}
        </ItemDescription>
      </ItemContent>
      <ItemActions aria-hidden="true" className="gap-1">
        {segments(item).map((segment, index) => (
          <span
            className={cn("h-1 w-5 transition-colors", TONE_FILL[segment])}
            key={LAYERS[index]}
          />
        ))}
      </ItemActions>
    </>
  );
}

const ROW =
  "ticker-row absolute inset-x-0 top-0 h-16 flex-nowrap rounded-none border-b px-0";

/** One request in the list. */
function Row({
  item,
  leaving,
  place,
}: {
  readonly item: Job;
  readonly leaving: boolean;
  readonly place: number;
}) {
  return (
    <Item
      aria-hidden={leaving || undefined}
      className={cn(ROW, leaving && "leaving")}
      role={leaving ? undefined : "listitem"}
      size="sm"
      style={{ "--y": `${place * ROW_PX}px` } as CSSProperties}
    >
      <RowBody item={item} />
    </Item>
  );
}

/**
 * The requests in the factory, oldest on top. A new request scrolls in
 * from below; one that leaves scrolls out over the top and the rest move
 * up. The list keeps one height, a row per request the factory can hold,
 * so nothing around it moves.
 */
export function StatusTicker({
  capacity,
  jobs,
}: {
  readonly capacity: number;
  readonly jobs: readonly Job[];
}) {
  const places = useMemo(
    () => Array.from({ length: capacity }, (_, place) => place),
    [capacity]
  );
  const rows = useMemo(() => [...jobs].sort((a, b) => a.id - b.id), [jobs]);
  const leaving = useLeaving(rows);
  const shown = [
    ...rows.map((item, place) => ({ item, leaving: false, place })),
    ...leaving.map(({ from, item }) => ({
      item,
      leaving: true,
      // The top row scrolls out over the top; any other fades where it was.
      place: from === 0 ? -1 : from,
    })),
  ].sort((a, b) => a.item.id - b.item.id);
  return (
    <ItemGroup
      className="ticker relative gap-0 overflow-hidden"
      role="list"
      style={{ height: capacity * ROW_PX }}
    >
      {places.slice(rows.length).map((place) => (
        <div
          aria-hidden="true"
          className="ticker-free text-muted-foreground absolute inset-x-0 flex h-16 items-center border-b font-mono text-xs"
          key={`free-${place}`}
          style={{ top: place * ROW_PX }}
        >
          waiting for a request
        </div>
      ))}
      {shown.map((row) => (
        <Row
          item={row.item}
          key={row.item.id}
          leaving={row.leaving}
          place={row.place}
        />
      ))}
    </ItemGroup>
  );
}
