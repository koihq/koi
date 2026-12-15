import type { Scene } from "../demos/scenes/scene";
import type { HostId } from "../logos";
import type { Question } from "../schema";

export type Cadence = "day" | "week" | "month";

/**
 * A screen recording of the job in the host's own app, from a demo account. When a job has one,
 * the page plays it in place of the scene. Import the files so Vite fingerprints them.
 */
export type Recording = {
  mp4: string;
  webm?: string;
  /** The last frame: what the job ends with. Shown before it plays and under reduced motion. */
  poster: string;
};

/** One thing a customer gives the agent to do, shown beside the prompt that starts it. */
export type Job = {
  /** Run-in title, ending with a period. */
  title: string;
  body: string;
  /** The scene's or the recording's accessible description. */
  demo: string;
  /** The prompt that starts it. A routine's names its schedule. */
  ask: (cadence: Cadence) => string;
  /** What it ends with, drawn. A routine's says when it ran. */
  scene: (cadence: Cadence) => Scene;
  copyLabel: string;
  /** A routine's choices, each with the title it gives the job. Only a scheduled job has them. */
  cadences?: { value: Cadence; label: string; title: string }[];
  recording?: Recording;
};

export type Step = {
  title: string;
  body: string;
  copy?: { text: string; label: string };
};

/** The last step everywhere: the first job to give the agent. */
export const firstJob = (body: string): Step => ({
  title: "Ask.",
  body,
  copy: { text: firstPrompt, label: "Copy prompt" },
});

/** One place the integration is installed: Claude Code or the Claude app, Rakazo's cloud or a server. */
export type Surface = { name: string; steps: Step[] };

/** Everything one integration page says. The shared page lays it out. */
export type Integration = {
  host: HostId;
  hostName: string;
  heading: string;
  lead: string;
  /** The host's own listing of Koi. Without one, the first action is the free check. */
  cta?: { kind: "badge" | "button"; href: string; label: string };
  installTitle: string;
  /** Names the choice between surfaces for assistive technology: "Where you use Claude". */
  surfacesLabel: string;
  /** One, or a choice of several. */
  surfaces: Surface[];
  installLead: string;
  /** The line under the steps for people who run Koi on their own server. */
  selfHosted: string;
  jobsTitle: string;
  jobs: [Job, Job];
  /** Who wrote the page, before any claim: the host has not reviewed it. */
  disclosure: string;
  /** Where the facts were checked, before the list of pages: "Rakazo's site". */
  checkedOn: string;
  sources: { label: string; url: string }[];
  questions: Question[];
  closing: string;
};

/** What the agent may do in Koi once it is connected. The same on every host. */
export const whatItCanDo =
  "It reads your brands, questions and competitors, the answers engines gave and the pages they cited. It changes questions, competitors and tracking when you ask. It can't buy a plan or change what you pay, and you can revoke it any time from the MCP page in Koi.";

export const koiAbout =
  "Koi asks ChatGPT, Gemini, Google AI Mode and Google AI Overviews the questions your buyers ask, every day.";

export const installLead =
  "One sign-in, no API key. You can revoke it any time from the MCP page in Koi.";

export const firstPrompt = "Set up Koi and tell me who AI recommends instead of my product.";

export const firstCheck =
  "The first Koi check is free and needs no card: 5 prompts, asked once on all four engines. Daily tracking starts with a 7-day trial.";
