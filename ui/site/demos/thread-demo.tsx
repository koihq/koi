import { useMemo } from "react";
import type { Act } from "../kit/act";
import { Field } from "../kit/controls/Field";
import { Collapse } from "../kit/motion/Collapse";
import { Popover } from "../kit/motion/Popover";
import { Stream } from "../kit/motion/Stream";
import { Check } from "../kit/parts/Check";
import { Stage } from "../kit/stage";
import { EngineLogo, engineList } from "../logos";
import { Frame } from "./parts";
import "./demos.css";

// An agent's thread, from the message it is sent to what it reports. The person sends `ask`, the
// host may confirm it (a saved routine) and skip ahead in time, the agent works through its steps,
// stopping once for an approval when there is one, then streams its report and, for a brief, the
// actions it ranked. Plays once; the poster is the finished thread.

export type Consent = {
  title: string;
  body: string;
  allow: string;
  cancel: string;
  /** The step the person approves: it completes when they allow it. */
  before: number;
};

export type Thread = {
  /** The window's title: the agent or the host it runs in. */
  title: string;
  /** The message sent, word for word the text the page lets you copy. */
  ask: string;
  placeholder?: string;
  /** The host's confirmation under the message, such as a saved routine. */
  saved?: string;
  /** A skip ahead in time before the work starts. Shown with `saved`. */
  divider?: string;
  consent?: Consent;
  steps: string[];
  /** The step that shows the four engine marks. */
  enginesAt?: number;
  /** The report's small heading. */
  question: string;
  report: string;
  brief?: { title: string; items: string[] };
};

type S = {
  sent: boolean;
  saved: boolean;
  started: boolean;
  consent: boolean;
  step: number;
  engines: number;
  words: number;
  brief: boolean;
};

const initial: S = {
  sent: false,
  saved: false,
  started: false,
  consent: false,
  step: 0,
  engines: 0,
  words: 0,
  brief: false,
};

const REST = { wide: { x: 700, y: 330 }, compact: { x: 310, y: 300 } };

/** What the script depends on. Text can change in place without replaying the scene. */
type Shape = {
  steps: number;
  saved: boolean;
  consentAt?: number;
  enginesAt?: number;
  words: number;
  brief: boolean;
};

function shapeOf(thread: Thread): Shape {
  return {
    steps: thread.steps.length,
    saved: Boolean(thread.saved),
    consentAt: thread.consent?.before,
    enginesAt: thread.enginesAt,
    words: thread.report.split(" ").length,
    brief: Boolean(thread.brief),
  };
}

function posterOf(shape: Shape): S {
  return {
    sent: true,
    saved: shape.saved,
    started: true,
    consent: false,
    step: shape.steps,
    engines: engineList.length,
    words: shape.words,
    brief: shape.brief,
  };
}

function scriptFor(shape: Shape) {
  return async (a: Act<S>) => {
    await a.wait(800);
    a.mark("send");
    a.put({ sent: true });
    await a.wait(900);

    if (shape.saved) {
      a.put({ saved: true });
      await a.wait(1000);
    }

    a.put({ started: true });

    for (let index = 0; index < shape.steps; index++) {
      if (shape.consentAt === index) {
        a.mark("consent");
        a.put({ consent: true });
        await a.wait(1100);
        await a.move({ at: "allow", x: 0.8, y: 0.6 });
        await a.wait(200);
        await a.click();
        a.put({ consent: false, step: index + 1 });
        a.move(REST[a.layout]);
        continue;
      }

      // Right after an approval the next step is already under way.
      await a.wait(index - 1 === shape.consentAt ? 800 : 850);

      if (shape.enginesAt === index) {
        a.mark("engines");
        await a.stagger(
          engineList.map((_, engine) => engine),
          (engine) => a.put({ engines: engine + 1 }),
          260,
        );
        await a.wait(500);
      }

      a.put({ step: index + 1 });
    }

    await a.wait(500);
    a.mark("report");

    for (let word = 1; word <= shape.words; word++) {
      a.put({ words: word });
      await a.wait(40);
    }

    if (shape.brief) {
      await a.wait(300);
      a.mark("brief");
      a.put({ brief: true });
    }

    await a.wait(1800);
  };
}

export function ThreadDemo({ thread }: { thread: Thread }) {
  const shape = shapeOf(thread);
  const key = JSON.stringify(shape);

  // A new script restarts the scene, so it changes only when the scene's shape does, never when a
  // word of the text does.
  const script = useMemo(() => scriptFor(JSON.parse(key) as Shape), [key]);

  return (
    <Stage
      width={836}
      height={430}
      compact={{ below: 600, width: 358, height: 470 }}
      initial={initial}
      poster={posterOf(shape)}
      script={script}
      play="once"
      theme="dark"
      fidelity="realistic"
      cursor={thread.consent ? { at: REST } : undefined}
      className="koi-demo ku"
    >
      {(s, _rect, layout) => (
        <Frame layout={layout} title={thread.title} className="ku-window">
          <div className="ku-body">
            <div className="ku-thread">
              <Collapse open={s.sent} reveal="drop" from="below">
                <div className="ku-me">{thread.ask}</div>
              </Collapse>

              {thread.saved && (
                <Collapse open={s.saved}>
                  <div className="ku-saved">
                    <Check size={14} on />
                    <span>{thread.saved}</span>
                  </div>
                  {thread.divider && <div className="ku-divider">{thread.divider}</div>}
                </Collapse>
              )}

              <div className="ku-steps">
                {thread.steps.map((step, index) => (
                  <Collapse key={step} open={s.started && s.step >= index}>
                    <div className="ku-step">
                      <Check size={16} on={s.step > index} pending={s.step === index} />
                      <span>{step}</span>
                      {index === thread.enginesAt && (
                        <span className="ku-engines">
                          {engineList.map((engine, engineIndex) => (
                            <span
                              key={engine}
                              className="ku-engine"
                              data-on={s.engines > engineIndex || undefined}
                            >
                              <EngineLogo engine={engine} size={14} decorative />
                            </span>
                          ))}
                        </span>
                      )}
                    </div>
                  </Collapse>
                ))}
              </div>

              <Collapse open={s.words > 0}>
                <div className="ku-report">
                  <div className="ku-report__q">{thread.question}</div>
                  <Stream className="ku-report__a" text={thread.report} count={s.words} />
                </div>
              </Collapse>

              {thread.brief && (
                <Collapse open={s.brief}>
                  <div className="ku-brief">
                    <div className="ku-brief__title">{thread.brief.title}</div>
                    <ol className="ku-brief__items">
                      {thread.brief.items.map((item) => (
                        <li key={item}>{item}</li>
                      ))}
                    </ol>
                  </div>
                </Collapse>
              )}
            </div>

            <Field
              className="ku-composer"
              value={s.sent ? "" : thread.ask}
              placeholder={thread.placeholder ?? "Ask your agent"}
            />
          </div>

          {thread.consent && (
            <>
              <div className="ku-scrim" data-on={s.consent || undefined} />
              <Popover show={s.consent} origin="center" className="ku-signin">
                <div className="ku-signin__title">{thread.consent.title}</div>
                <div className="ku-signin__body">{thread.consent.body}</div>
                <div className="ku-signin__actions">
                  <span className="ku-signin__cancel">{thread.consent.cancel}</span>
                  <span className="ku-signin__allow" data-target="allow" data-cursor="pointer">
                    {thread.consent.allow}
                  </span>
                </div>
              </Popover>
            </>
          )}
        </Frame>
      )}
    </Stage>
  );
}
