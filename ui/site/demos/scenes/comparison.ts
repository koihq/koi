import type { ChangeScene } from "./scene";

const page: Pick<ChangeScene, "file" | "lines"> = {
  file: "docs/compare/profound.md",
  lines: [
    { kind: "add", text: "# Koi or Profound?" },
    { kind: "add", text: "Koi is open source. Run it yourself, or use Koi Cloud." },
    { kind: "add", text: "Profound sells Enterprise plans at a custom price." },
    { kind: "add", text: "Pick Profound if you need more than four engines." },
    { kind: "add", text: "Source: tryprofound.com/pricing" },
  ],
};

/** The comparison page from the brief, as a pull request. */
export const comparisonPullRequest: ChangeScene = {
  kind: "change",
  title: "Add a Koi and Profound comparison",
  number: 41,
  status: "Open",
  meta: "1 commit into main",
  ...page,
  checks: { running: "Running checks", done: "All checks passed" },
  next: "Review changes",
};

/** The same page in the working copy, for an agent that edits and leaves the commit to you. */
export const comparisonEdit: ChangeScene = {
  kind: "change",
  title: "Koi and Profound comparison",
  status: "Not committed",
  meta: "1 new file",
  ...page,
  checks: { running: "Building the site", done: "The site builds" },
  next: "Review changes",
};
