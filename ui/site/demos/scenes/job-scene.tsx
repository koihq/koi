import { Answers } from "./answers";
import { Brief } from "./brief";
import { Change } from "./change";
import { Questions } from "./questions";
import { Report } from "./report";
import type { Scene } from "./scene";
import "../demos.css";
import "./scenes.css";

/** A job's result, drawn for what it is: answers, a brief, a message, a change or a list. */
export function JobScene({ scene }: { scene: Scene }) {
  switch (scene.kind) {
    case "answers":
      return <Answers scene={scene} />;
    case "brief":
      return <Brief scene={scene} />;
    case "report":
      return <Report scene={scene} />;
    case "change":
      return <Change scene={scene} />;
    case "questions":
      return <Questions scene={scene} />;
  }
}
