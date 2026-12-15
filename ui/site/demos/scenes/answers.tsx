import type { Act } from "../../kit/act";
import { Stage } from "../../kit/stage";
import { EngineLogo } from "../../logos";
import { OutcomeDot } from "../parts";
import { brandName, Coin } from "./brands";
import type { AnswersScene } from "./scene";
import { engineName, jobStage } from "./stage";

// The same question on the four engines. The answers come back one by one, each as the brands it
// named; the payoff is the line they add up to.

const OUTCOMES = { cited: "You're cited", mentioned: "You're mentioned", miss: "You're not in it" };

type S = { asked: boolean; done: number; total: boolean };

const initial: S = { asked: false, done: 0, total: false };

export function Answers({ scene }: { scene: AnswersScene }) {
  const count = scene.rows.length;

  const script = async (a: Act<S>) => {
    await a.wait(350);
    a.put({ asked: true });
    await a.wait(800);

    for (let done = 1; done <= count; done++) {
      a.put({ done });
      await a.wait(480);
    }

    await a.wait(350);
    a.mark("total");
    a.put({ total: true });
    await a.wait(1600);
  };

  return (
    <Stage
      {...jobStage}
      initial={initial}
      poster={{ asked: true, done: count, total: true }}
      script={script}
      className="koi-demo ks"
    >
      {(s, _rect, layout) => (
        <div className="ks-sheet">
          <div className="ks-label">{scene.label}</div>
          <div className="ks-title">{scene.question}</div>

          <div className="ks-answers" data-on={s.asked || undefined}>
            {scene.rows.map((row, index) => (
              <div key={row.engine} className="ks-answer" data-on={s.done > index || undefined}>
                <span className="ks-answer__engine">
                  <EngineLogo engine={row.engine} size={24} decorative />
                  {engineName(row.engine)}
                </span>
                {"named" in row ? (
                  <>
                    <span className="ks-answer__named">
                      {row.named.map((brand) => (
                        <span key={brand} className="ks-brand">
                          <Coin
                            brand={brand}
                            className={layout === "compact" ? "size-6" : "size-8"}
                          />
                          {brandName(brand)}
                        </span>
                      ))}
                    </span>
                    <span className="ks-answer__you" data-outcome={row.you}>
                      <OutcomeDot outcome={row.you} size={12} />
                      {OUTCOMES[row.you]}
                    </span>
                  </>
                ) : (
                  <>
                    <span className="ks-answer__ticks">
                      {Array.from({ length: row.of }, (_, tick) => (
                        <span
                          // biome-ignore lint/suspicious/noArrayIndexKey: the ticks never move
                          key={tick}
                          className="ks-tick"
                          data-on={(s.done > index && tick < row.count) || undefined}
                          style={{ transitionDelay: `${tick * 14}ms` }}
                        />
                      ))}
                    </span>
                    <span
                      className="ks-answer__you"
                      data-outcome={row.count > 0 ? "cited" : "miss"}
                    >
                      {`${row.count} of ${row.of}`}
                    </span>
                  </>
                )}
              </div>
            ))}
          </div>

          <div className="ks-total" data-on={s.total || undefined}>
            <Coin brand={scene.total.brand} className="size-8" />
            {scene.total.text}
          </div>
        </div>
      )}
    </Stage>
  );
}
