import { comparisonEdit } from "../demos/scenes/comparison";
import { firstCheckDemo, firstCheckScene } from "../demos/scenes/first-check";
import {
  firstCheck,
  firstJob,
  firstPrompt,
  type Integration,
  installLead,
  koiAbout,
  whatItCanDo,
} from "./content";

/** Facts checked on OpenAI's plugin docs and Koi's marketplace file on 2026-12-15. */

const fixPrompt = "Apply the first action from my Koi brief to this repository.";

export const content: Integration = {
  host: "codex",
  hostName: "Codex",
  heading: "Connect Koi to Codex",
  lead: "Install the Koi plugin in Codex CLI. Ask who AI recommends instead of you, and Codex prepares the brief and changes your repository.",
  installTitle: "Install it in Codex.",
  surfacesLabel: "How you connect Koi",
  surfaces: [
    {
      name: "Plugin",
      steps: [
        {
          title: "Install the plugin.",
          body: "Add Koi's marketplace, then the plugin. Both run in your terminal.",
          copy: {
            text: "codex plugin marketplace add koihq/koi && codex plugin add koi-geo@koi",
            label: "Copy commands",
          },
        },
        {
          title: "Sign in.",
          body: "Start a new Codex session. Sign in to Koi in your browser when Codex asks, and choose Allow.",
        },
        firstJob("Send Codex the first job."),
      ],
    },
    {
      name: "MCP server only",
      steps: [
        {
          title: "Add the server.",
          body: "This gives Codex Koi's tools without the three skills.",
          copy: {
            text: "codex mcp add koi --url https://app.getkoi.co/mcp",
            label: "Copy command",
          },
        },
        {
          title: "Sign in.",
          body: "Sign in to Koi in your browser. If Codex didn't ask, run this.",
          copy: { text: "codex mcp login koi", label: "Copy command" },
        },
        firstJob("Send Codex the first job."),
      ],
    },
  ],
  installLead,
  selfHosted:
    "Running Koi on your own server? The plugin connects to Koi Cloud, so add your own /mcp address as a server instead.",
  jobsTitle: "Two things to ask Codex.",
  jobs: [
    {
      title: "It sets Koi up from your repo.",
      body: "Codex reads your project, drafts your buyers' questions and runs the first check.",
      demo: firstCheckDemo,
      copyLabel: "Copy prompt",
      ask: () => firstPrompt,
      scene: () => firstCheckScene,
    },
    {
      title: "It makes the fix.",
      body: "One action from the brief becomes a change you can review. Codex commits only if you ask.",
      demo: "A new comparison page in the working copy, line by line. The site builds, nothing is committed and it waits for your review.",
      copyLabel: "Copy prompt",
      ask: () => fixPrompt,
      scene: () => comparisonEdit,
    },
  ],
  disclosure: "We make Koi. OpenAI has not reviewed this page.",
  checkedOn: "OpenAI's docs",
  sources: [
    { label: "plugins", url: "https://learn.chatgpt.com/docs/plugins" },
    { label: "MCP in Codex", url: "https://learn.chatgpt.com/docs/extend/mcp" },
  ],
  questions: [
    {
      q: "Does Koi track what Codex answers?",
      a: "No. Koi tracks ChatGPT, along with Gemini, Google AI Mode and Google AI Overviews, because that is where buyers ask. Codex is where you read the results and act on them.",
    },
    {
      q: "Does the plugin work in the Codex IDE extension?",
      a: "No, the IDE extension doesn't support plugins. Install Koi in Codex CLI.",
    },
    {
      q: "Koi's tools don't show up. What now?",
      a: "Start a new session: Codex loads a plugin's skills and tools when a session starts. If they are still missing, run /plugins, open Koi's marketplace and check that the plugin is on.",
    },
    {
      q: "What does the plugin install?",
      a: `${koiAbout} The plugin installs Koi's MCP server and three skills: koi-setup, koi-brief and koi-fix.`,
    },
    { q: "Do I need an API key?", a: "No. You sign in to Koi once and choose Allow." },
    { q: "What can Codex do in Koi?", a: whatItCanDo },
    { q: "What does it cost?", a: `The plugin is free. ${firstCheck}` },
  ],
  closing: "Ask Codex who AI recommends instead of you.",
};
