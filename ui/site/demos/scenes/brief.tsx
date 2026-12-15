import type { Act } from "../../kit/act";
import { Collapse } from "../../kit/motion/Collapse";
import { Stage } from "../../kit/stage";
import { EngineLogo } from "../../logos";
import { brandName, Coin } from "./brands";
import type { BriefScene } from "./scene";
import { jobStage } from "./stage";

// The brief lands as a ranked list, its first action opens on the evidence, and a card in front of it
// shows the gap that action closes.

type S = { actions: number; open: boolean; gap: boolean };

const initial: S = { actions: 0, open: false, gap: false };

export function Brief({ scene }: { scene: BriefScene }) {
  const count = scene.actions.length;

  const script = async (a: Act<S>) => {
    await a.wait(400);

    for (let actions = 1; actions <= count; actions++) {
      a.put({ actions });
      await a.wait(260);
    }

    await a.wait(700);
    a.mark("open");
    a.put({ open: true });
    await a.wait(900);
    a.mark("gap");
    a.put({ gap: true });
    await a.wait(1900);
  };

  return (
    <Stage
      {...jobStage}
      initial={initial}
      poster={{ actions: count, open: true, gap: true }}
      script={script}
      className="koi-demo ks"
    >
      {(s) => (
        <>
          <div className="ks-sheet">
            <div className="ks-title">{scene.title}</div>
            <div className="ks-actions">
              {scene.actions.map((action, index) => (
                <div key={action} className="ks-action" data-on={s.actions > index || undefined}>
                  <span className="ks-action__rank">{index + 1}</span>
                  <div className="ks-action__body">
                    <div className="ks-action__title">{action}</div>
                    {index === 0 && (
                      <Collapse open={s.open}>
                        <div className="ks-facts">
                          {scene.first.map(({ term, text, engine }) => (
                            <div key={term} className="ks-fact">
                              <span className="ks-fact__term">{term}</span>
                              <span>
                                {engine && <EngineLogo engine={engine} size={15} decorative />}
                                {text}
                              </span>
                            </div>
                          ))}
                        </div>
                      </Collapse>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="ks-gap" data-on={s.gap || undefined}>
            <div className="ks-label">{scene.gap.label}</div>
            {scene.gap.rows.map(({ brand, count: named }) => (
              <div key={brand} className="ks-gap__row">
                <Coin brand={brand} className="size-7" />
                <span className="ks-gap__name">{brandName(brand)}</span>
                <span className="ks-gap__count">{`${named} of ${scene.gap.of}`}</span>
                <span className="ks-gap__track">
                  <span
                    className="ks-gap__bar"
                    style={{ transform: `scaleX(${s.gap ? named / scene.gap.of : 0})` }}
                  />
                </span>
              </div>
            ))}
          </div>
        </>
      )}
    </Stage>
  );
}
