import type { Act } from "../../kit/act";
import { States } from "../../kit/motion/States";
import { Check } from "../../kit/parts/Check";
import { Stage } from "../../kit/stage";
import { GithubLogo } from "../../logos";
import type { ChangeScene } from "./scene";
import { jobStage } from "./stage";

// The change itself, line by line, then what checked it and who it waits for. A pull request carries
// GitHub's mark and a number; an edit in the working copy carries neither.

type S = { lines: number; checking: boolean; checked: boolean; next: boolean };

const initial: S = { lines: 0, checking: false, checked: false, next: false };

export function Change({ scene }: { scene: ChangeScene }) {
  const count = scene.lines.length;
  const added = scene.lines.filter((line) => line.kind === "add").length;
  const removed = scene.lines.filter((line) => line.kind === "del").length;

  const script = async (a: Act<S>) => {
    await a.wait(600);

    for (let lines = 1; lines <= count; lines++) {
      a.put({ lines });
      await a.wait(230);
    }

    await a.wait(300);
    a.put({ checking: true });
    await a.wait(1100);
    a.mark("checked");
    a.put({ checking: false, checked: true });
    await a.wait(600);
    a.put({ next: true });
    await a.wait(1600);
  };

  return (
    <Stage
      {...jobStage}
      initial={initial}
      poster={{ lines: count, checking: false, checked: true, next: true }}
      script={script}
      className="koi-demo ks"
    >
      {(s) => (
        <div className="ks-sheet">
          <div className="ks-change__head">
            {scene.number !== undefined && <GithubLogo size={24} />}
            <div className="ks-title">
              {scene.title}
              {scene.number !== undefined && <span>{` #${scene.number}`}</span>}
            </div>
          </div>
          <div className="ks-change__meta">
            <span className="ks-pill" data-open={scene.number !== undefined || undefined}>
              {scene.status}
            </span>
            {scene.meta}
          </div>

          <div className="ks-file">
            <div className="ks-file__name">
              {scene.file}
              <span className="ks-file__count">
                <span data-kind="add">{`+${added}`}</span>
                {removed > 0 && <span data-kind="del">{`−${removed}`}</span>}
              </span>
            </div>
            <div className="ks-file__lines">
              {scene.lines.map((line, index) => (
                <div
                  key={line.text}
                  className="ks-line"
                  data-kind={line.kind}
                  data-on={s.lines > index || undefined}
                >
                  <span>{line.kind === "add" ? "+" : line.kind === "del" ? "−" : ""}</span>
                  {line.text}
                </div>
              ))}
            </div>
          </div>

          <div className="ks-change__foot">
            <span className="ks-change__check" data-on={s.checking || s.checked || undefined}>
              <Check size={16} on={s.checked} pending={s.checking} />
              <States
                value={s.checked ? "done" : "running"}
                align="start"
                states={{ running: scene.checks.running, done: scene.checks.done }}
              />
            </span>
            <span className="ks-change__next" data-on={s.next || undefined}>
              {scene.next}
            </span>
          </div>
        </div>
      )}
    </Stage>
  );
}
