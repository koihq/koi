import type { HostId } from "../logos";
import type { Integration } from "./content";

type IntegrationEntry = {
  path: string;
  host: HostId;
  name: string;
  title: string;
  description: string;
  /** The integration in one line, for the index and llms.txt. */
  summary: string;
  updated: string;
  content: () => Promise<Integration>;
};

/**
 * One page per host Koi runs in. Each page's text loads on demand, so the footer that links them
 * never downloads their scenes. `updated` changes with every edit to a page's text or facts.
 */
export const integrations: IntegrationEntry[] = [
  {
    path: "/integrations/claude",
    host: "claude",
    name: "Claude",
    title: "Koi for Claude: the Koi GEO plugin for Claude Code",
    description:
      "Install Koi GEO in Claude Code, Cowork or the Claude app. Ask who ChatGPT, Gemini and Google AI recommend instead of you, then let Claude make the fix.",
    summary: "The Koi GEO plugin for Claude Code, Cowork and the Claude app.",
    updated: "2026-12-11",
    content: async () => (await import("./claude")).content,
  },
  {
    path: "/integrations/rakazo",
    host: "rakazo",
    name: "Rakazo",
    title: "Connect Koi to Rakazo: AI visibility for your bots",
    description:
      "A Rakazo bot asks Koi who ChatGPT, Gemini and Google AI recommend instead of you, every week, then opens the fix as a pull request for you to review.",
    summary: "A bot on its own computer runs the weekly check and opens the fix.",
    updated: "2026-12-11",
    content: async () => (await import("./rakazo")).content,
  },
];

/** Every agent Koi works with, on one page. */
export const integrationsPage = {
  path: "/integrations",
  name: "All integrations",
  title: "Koi integrations: Claude, Rakazo, Codex, Cursor",
  description:
    "Connect Koi to the agent you already use: Claude Code, Claude, Rakazo, Codex, Cursor and Gemini CLI. One sign-in, no API key.",
  updated: "2026-12-11",
};

/** What the footer's Integrations column links to. */
export const integrationLinks = [...integrations, integrationsPage];
