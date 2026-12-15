import type { Act } from "../../kit/act";
import slack from "../../kit/brands/slack.svg";
import { Collapse } from "../../kit/motion/Collapse";
import { Stage } from "../../kit/stage";
import { EngineLogo, HostLogo } from "../../logos";
import { Frame } from "../parts";
import { brandName, Coin } from "./brands";
import type { ReportScene } from "./scene";
import { engineName, jobStage } from "./stage";

// The report arrives in the team's chat while nobody is looking: the day, the message, each question
// lost and who is named now. Somebody answers, and the fix starts from there. How often it runs only
// changes words, so choosing another schedule never replays the scene.

type S = { posted: boolean; lost: number; ask: boolean; replied: boolean };

const initial: S = { posted: false, lost: 0, ask: false, replied: false };

export function Report({ scene }: { scene: ReportScene }) {
  const count = scene.lost.length;

  const script = async (a: Act<S>) => {
    await a.wait(500);
    a.put({ posted: true });
    await a.wait(900);

    for (let lost = 1; lost <= count; lost++) {
      a.put({ lost });
      await a.wait(600);
    }

    a.put({ ask: true });
    await a.wait(1300);
    a.mark("reply");
    a.put({ replied: true });
    await a.wait(1800);
  };

  return (
    <Stage
      {...jobStage}
      initial={initial}
      poster={{ posted: true, lost: count, ask: true, replied: true }}
      script={script}
      className="koi-demo ks"
    >
      {(s, _rect, layout) => (
        <Frame layout={layout} className="ks-window">
          <div className="ks-chat">
            <div className="ks-chat__channel">
              <img src={slack} alt="" width={16} height={16} />
              {scene.channel}
            </div>

            <div className="ks-chat__thread">
              <div className="ks-chat__day">{scene.when}</div>

              <Collapse open={s.posted} reveal="drop" from="below">
                <div className="ks-message">
                  <span className="ks-message__face">
                    <HostLogo host={scene.from.host} size={26} decorative />
                  </span>
                  <div className="ks-message__body">
                    <div className="ks-message__from">
                      {scene.from.name}
                      <span>{scene.from.time}</span>
                    </div>
                    <div>{scene.text}</div>
                    {scene.lost.map(({ engine, question, now }, index) => (
                      <Collapse key={question} open={s.lost > index}>
                        <div className="ks-lost">
                          <div className="ks-lost__q">{question}</div>
                          <div className="ks-lost__now">
                            <EngineLogo engine={engine} size={15} decorative />
                            {`${engineName(engine)} now names`}
                            <Coin brand={now} className="size-5" />
                            <b>{brandName(now)}</b>
                          </div>
                        </div>
                      </Collapse>
                    ))}
                    <Collapse open={s.ask}>
                      <div className="ks-message__ask">{scene.ask}</div>
                    </Collapse>
                  </div>
                </div>
              </Collapse>

              <Collapse open={s.replied} reveal="drop" from="below">
                <div className="ks-message">
                  <span className="ks-message__face" data-person="">
                    {scene.reply.name.charAt(0)}
                  </span>
                  <div className="ks-message__body">
                    <div className="ks-message__from">{scene.reply.name}</div>
                    <div>{scene.reply.text}</div>
                  </div>
                </div>
              </Collapse>
            </div>
          </div>
        </Frame>
      )}
    </Stage>
  );
}
