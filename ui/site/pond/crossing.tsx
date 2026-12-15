import { type RefObject, useEffect, useRef } from "react";
import { type HostId, HostLogo } from "../logos";
import { type Current, type FishSpec, type Logo, PondEngine, type Slot } from "./engine";
import { zoneOf } from "./ponds";

/** Pixels between two rows, as a share of the space between two fish in a row. */
const ROW_ASPECT = 0.62;

/** Below this width the pond is a phone's, and its fish are smaller. */
const NARROW = 640;

/** Stable and scattered: seven in ten of the fish that swim under the logo come out orange. */
const comesOutNamed = (index: number) => {
  const value = Math.sin(index * 12.9898) * 43758.5453;

  return value - Math.floor(value) < 0.7;
};

/** Where a round logo sits in the water. */
function logoAt(element: HTMLElement | null, canvas: HTMLCanvasElement | null): Logo | null {
  const zone = zoneOf(element, canvas);

  return zone && { x: zone.x, y: zone.y, radius: zone.rx };
}

/**
 * The shoal in a current: staggered rows around the logo's middle, long enough that a fish leaving
 * on the right has the room to come back on the left unseen. Rows bend a little towards the logo,
 * not so much that fish touch, because the glass shows them. The greys are the two darkest, so the
 * eye goes to the logo and then to the orange.
 */
function crossing(pond: PondEngine, start: Logo, spacing: number) {
  const size = spacing * 0.68;
  const rowHeight = spacing * ROW_ASPECT;
  const columns = Math.ceil((pond.width + size * 1.8) / spacing);
  const entry = -size * 0.3;

  const path: Current["path"] = (x, y, logo) => {
    const away = y - logo.y;
    const near = Math.exp(-(((x - logo.x) / (logo.radius * 1.9)) ** 2));
    const reach = Math.exp(-((away / (logo.radius * 2.2)) ** 2));

    return logo.y + away * (1 - 0.2 * near * reach);
  };

  const specs: FishSpec[] = [];
  const slots: Slot[] = [];
  const rows = Math.ceil(pond.height / rowHeight);

  for (let row = -rows; row <= rows; row++) {
    const y = start.y + row * rowHeight;

    if (y < -size * 0.3 || y > pond.height + size * 0.3) {
      continue;
    }

    for (let column = 0; column < columns; column++) {
      const index = specs.length;

      slots.push({ x: entry + (column + (row % 2 ? 0.5 : 0)) * spacing, y });
      specs.push({ named: comesOutNamed(index), depth: index % 2, size });
    }
  }

  const current: Current = {
    speed: 0.5,
    lap: columns * spacing,
    path,
    passesUnder: (y, logo) => Math.abs(path(logo.x, y, logo) - logo.y) < logo.radius * 0.85,
  };

  return { specs, slots, current, step: Math.max(3, Math.round((size / 15) * 2) / 2) };
}

/**
 * Water with a shoal swimming under a logo. Orange means AI named you, here as everywhere on the
 * site: fish go in grey and some come out orange, never all of them, because nobody can promise
 * that. When `choice` changes, the shoal turns to wherever `under` is now.
 */
export function Water({
  under,
  choice,
  spacing,
}: {
  under: RefObject<HTMLElement | null>;
  choice: string;
  /** Pixels between two fish in a row, on a phone and on anything wider. */
  spacing: { narrow: number; wide: number };
}) {
  const canvas = useRef<HTMLCanvasElement>(null);
  const pond = useRef<PondEngine | null>(null);
  const seated = useRef(choice);
  const { narrow, wide } = spacing;

  useEffect(() => {
    if (!canvas.current) {
      return;
    }

    const form = (engine: PondEngine) => {
      const logo = logoAt(under.current, canvas.current);

      if (!logo) {
        return;
      }

      const gap = engine.width < NARROW ? narrow : wide;
      const { specs, slots, current, step } = crossing(engine, logo, gap);

      engine.setStep(step);
      engine.setCurrent(current, logo);
      engine.setShoal(specs, slots);
    };
    const engine = new PondEngine(canvas.current, { step: 4.5, onResize: form });

    pond.current = engine;
    form(engine);

    return () => {
      engine.destroy();
      pond.current = null;
    };
  }, [under, narrow, wide]);

  useEffect(() => {
    const logo = logoAt(under.current, canvas.current);

    if (seated.current === choice || !logo) {
      return;
    }

    seated.current = choice;
    pond.current?.steer(logo);
  }, [choice, under]);

  return <canvas ref={canvas} className="site-crossing-water" />;
}

const HOST_SPACING = { narrow: 74, wide: 104 };

/** One host's logo, large, on a round glass above the water: its own file, whole, in its colours. */
export function Crossing({ host }: { host: HostId }) {
  const glass = useRef<HTMLDivElement>(null);

  return (
    <div aria-hidden="true" className="site-crossing">
      <Water under={glass} choice={host} spacing={HOST_SPACING} />
      <div ref={glass} className="site-glass site-crossing-glass">
        <HostLogo host={host} size={256} decorative />
      </div>
    </div>
  );
}
