import type { AnswersScene } from "./scene";

/** The first check, as every agent that runs it shows it. */
export const firstCheckScene: AnswersScene = {
  kind: "answers",
  label: "What your buyers ask",
  question: "Best AEO tool for developers",
  rows: [
    { engine: "chatgpt", named: ["profound", "peec"], you: "miss" },
    { engine: "gemini", named: ["profound", "otterly"], you: "mentioned" },
    { engine: "googleAiMode", named: ["profound", "peec"], you: "miss" },
    { engine: "google", named: ["otterly"], you: "cited" },
  ],
  total: { brand: "profound", text: "Profound is named in 3 of 4 answers. You are in 2." },
};

export const firstCheckDemo =
  "One buyer question on the four engines, with the brands each one names and whether you are in the answer. Profound is named in three of four, you in two.";
