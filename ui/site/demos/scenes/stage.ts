import { engineShortNames } from "../../copy";
import type { Engine } from "../../logos";

/**
 * Every job scene is one size, so the tiles of a page line up. Each plays once when it is first seen
 * and holds its ending, which is also its poster: the result, never a frame caught on the way.
 */
export const jobStage = {
  width: 836,
  height: 430,
  compact: { below: 600, width: 358, height: 470 },
  play: "once",
  theme: "dark",
  fidelity: "realistic",
} as const;

export const engineName = (engine: Engine) => engineShortNames[engine];
