import type { Act } from "../../kit/act";
import { States } from "../../kit/motion/States";
import { Stage } from "../../kit/stage";
import type { QuestionsScene } from "./scene";
import { jobStage } from "./stage";

// The tracked questions, read one after another. Either each shows how far it moved, or one of them
// stays lit with what is wrong with it while the rest step back.

type S = { rows: number; settled: boolean };

const initial: S = { rows: 0, settled: false };

export function Questions({ scene }: { scene: QuestionsScene }) {
  const count = scene.rows.length;

  const script = async (a: Act<S>) => {
    await a.wait(500);

    for (let rows = 1; rows <= count; rows++) {
      a.put({ rows });
      await a.wait(280);
    }

    await a.wait(700);
    a.mark("settled");
    a.put({ settled: true });
    await a.wait(2000);
  };

  return (
    <Stage
      {...jobStage}
      initial={initial}
      poster={{ rows: count, settled: true }}
      script={script}
      className="koi-demo ks"
    >
      {(s) => (
        <div className="ks-sheet">
          <div className="ks-label">{scene.label}</div>
          <div className="ks-headline">
            <span>{scene.headline.value}</span>
            {scene.headline.text}
          </div>

          <div className="ks-questions" data-settled={s.settled || undefined}>
            {scene.rows.map(({ question, from, to, flag }, index) => (
              <div
                key={question}
                className="ks-question"
                data-on={s.rows > index || undefined}
                data-flag={flag !== undefined || undefined}
              >
                <span className="ks-question__text">{question}</span>
                {flag !== undefined && <span className="ks-pill ks-question__flag">{flag}</span>}
                {from !== undefined && to !== undefined && (
                  <span className="ks-move" data-down={to < from || undefined}>
                    <span className="ks-move__track">
                      <span
                        className="ks-move__bar"
                        style={{ transform: `scaleX(${(s.settled ? to : from) / 100})` }}
                      />
                      <span className="ks-move__was" style={{ left: `${from}%` }} />
                    </span>
                    <States
                      className="ks-move__value"
                      value={s.settled ? "now" : "before"}
                      align="end"
                      states={{ before: `${from}%`, now: `${to}%` }}
                    />
                  </span>
                )}
              </div>
            ))}
          </div>
        </div>
      )}
    </Stage>
  );
}
