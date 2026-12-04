import { LEVELS } from "@factories/curriculum/course";
import { useCallback, useState } from "react";
import type { Box3 } from "react-isokit";
import { Box, Plate, Press, project } from "react-isokit";

const SIDE = 170;
const THICK = 8;
/** Space between two plates of the exploded ladder. */
const STEP = 34;
const LEADER = 60;
const TEXT_GAP = 8;

const plateOf = (index: number): Box3 => ({
  d: SIDE,
  h: THICK,
  w: SIDE,
  x: 0,
  y: 0,
  z: index * STEP,
});

const FIT = [
  ...LEVELS.map((_, index) => plateOf(index)),
  [SIDE + 300, -150, LEVELS.length * STEP] as [number, number, number],
];

function Rung({
  index,
  onPress,
  picked,
}: {
  readonly index: number;
  readonly onPress: (index: number) => void;
  readonly picked: boolean;
}) {
  const level = LEVELS[index];
  const press = useCallback(() => onPress(index), [index, onPress]);
  if (level === undefined) {
    return null;
  }
  const plate = plateOf(index);
  // The right-hand corner of the plate, where the leader starts.
  const [cx, cy] = project(SIDE, 0, plate.z + THICK / 2);
  const end = cx + LEADER;
  return (
    <g className={picked ? "live" : ""}>
      <Press
        label={`Level ${level.number}: ${level.rung}`}
        onPress={press}
        sound={false}
      >
        <g>
          <Box {...plate} />
        </g>
      </Press>
      <path
        className={picked ? "ik-live" : "ik-detail"}
        d={`M${cx} ${cy}H${end}`}
      />
      <text className="fig-rung" x={end + TEXT_GAP} y={cy + 5}>
        <tspan className="fig-rung-number">{level.number}</tspan>
        {"  "}
        {level.rung}
      </text>
    </g>
  );
}

/**
 * Figure one on the home page: the ladder of the course, taken apart. A
 * reader presses a plate to pick a level.
 */
export function LadderFigure({
  onPick,
}: {
  readonly onPick?: (level: number) => void;
}) {
  const [picked, setPicked] = useState(0);
  const pick = useCallback(
    (index: number) => {
      setPicked(index);
      onPick?.(index);
    },
    [onPick]
  );
  const level = LEVELS[picked];
  return (
    <Plate
      aspect={1.15}
      credit={false}
      fig="FIG. 1"
      fit={FIT}
      label="The seven levels of the course as stacked plates. Press a plate to pick a level."
      name="The ladder, taken apart. Start at the bottom."
      readout={level ? `Level ${level.number}: ${level.rung}` : undefined}
    >
      {LEVELS.map((item, index) => (
        <Rung
          index={index}
          key={item.number}
          onPress={pick}
          picked={index === picked}
        />
      ))}
    </Plate>
  );
}
