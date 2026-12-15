import type { Engine, HostId } from "../../logos";
import type { Outcome } from "../parts";
import type { Rival } from "./brands";

/** What each engine answered: the brands it named, and whether you were one of them. */
export type AnswersScene = {
  kind: "answers";
  label: string;
  question: string;
  rows: (
    | { engine: Engine; named: Rival[]; you: Extract<Outcome, "cited" | "mentioned" | "miss"> }
    | { engine: Engine; count: number; of: number }
  )[];
  /** The line the picture adds up to, beside the brand it is about. */
  total: { brand: Rival; text: string };
};

/** A brief: ranked actions, the first one open on its evidence, beside the gap it closes. */
export type BriefScene = {
  kind: "brief";
  title: string;
  actions: [string, ...string[]];
  first: { term: string; text: string; engine?: Engine }[];
  gap: { label: string; of: number; rows: { brand: Rival | "koi"; count: number }[] };
};

/** A report posted in a team's chat, and the reply that starts the fix. */
export type ReportScene = {
  kind: "report";
  channel: string;
  when: string;
  from: { host: HostId; name: string; time: string };
  text: string;
  lost: { engine: Engine; question: string; now: Rival }[];
  ask: string;
  reply: { name: string; text: string };
};

/** A change to read: a pull request, or files the agent edited and did not commit. */
export type ChangeScene = {
  kind: "change";
  title: string;
  /** With a number it is a pull request; without, changes in the working copy. */
  number?: number;
  status: string;
  meta: string;
  file: string;
  lines: { text: string; kind?: "add" | "del" }[];
  checks: { running: string; done: string };
  next: string;
};

/** Tracked questions, each with how it moved or with what is wrong with it. */
export type QuestionsScene = {
  kind: "questions";
  label: string;
  headline: { value: string; text: string };
  rows: { question: string; from?: number; to?: number; flag?: string }[];
};

export type Scene = AnswersScene | BriefScene | ReportScene | ChangeScene | QuestionsScene;
