import { links } from "../copy";
import { setupThread } from "../demos/setup-demo";
import {
  firstCheck,
  firstPrompt,
  type Integration,
  installLead,
  koiAbout,
  whatItCanDo,
} from "./content";

/** Facts checked on Claude's plugin docs and the Koi GEO listing on 2026-12-11. */

const briefPrompt = "Why does AI recommend my competitors instead of me? Prepare a Koi brief.";

const ask = {
  title: "Ask.",
  body: "Send Claude the first job.",
  copy: { text: firstPrompt, label: "Copy prompt" },
};

// The scenes are Koi's own sketch of an agent's thread, not Claude's interface, so they keep the
// home page's "Agent" title. A recording from Claude replaces each one once it exists.
export const content: Integration = {
  host: "claude",
  hostName: "Claude",
  heading: "Connect Koi to Claude",
  lead: "Install the Koi GEO plugin in Claude Code, Cowork or the Claude app. Ask who AI recommends instead of you, and Claude prepares the brief and makes the fix.",
  cta: { kind: "button", href: links.claudePlugins, label: "Find Koi GEO in Claude" },
  installTitle: "Install it in Claude.",
  surfacesLabel: "Where you use Claude",
  surfaces: [
    {
      name: "Claude Code",
      steps: [
        {
          title: "Install Koi GEO.",
          body: "Run /plugin, open Discover, search for Koi GEO and install it.",
          copy: { text: "/plugin", label: "Copy command" },
        },
        {
          title: "Sign in.",
          body: "Run /mcp, choose koi and sign in to Koi in your browser.",
          copy: { text: "/mcp", label: "Copy command" },
        },
        ask,
      ],
    },
    {
      name: "Claude app and Cowork",
      steps: [
        {
          title: "Add Koi GEO.",
          body: "Open Customize, then Plugins. Search for Koi GEO and choose Add.",
        },
        {
          title: "Connect Koi.",
          body: "On the plugin's page, connect Koi, sign in and choose Allow. Claude can't change what you pay.",
        },
        ask,
      ],
    },
  ],
  installLead,
  selfHosted:
    "Running Koi on your own server? The plugin connects to Koi Cloud, so connect your own /mcp address instead.",
  jobsTitle: "Two things to ask Claude.",
  jobs: [
    {
      title: "Claude Code sets it up from your repo.",
      body: "It finds your product, drafts your buyers' questions and runs the first check.",
      demo: "A prompt is sent to an agent, which connects to Koi after a sign-in, runs the first check and reports who was named instead.",
      copyLabel: "Copy prompt",
      thread: () => ({ ...setupThread, ask: firstPrompt }),
    },
    {
      title: "Claude writes the brief.",
      body: "In the Claude app or Cowork: what to change first, with the answers and pages behind it.",
      demo: "An agent reads 30 days of answers from Koi and the pages ChatGPT cited, then writes a brief with three actions.",
      copyLabel: "Copy prompt",
      thread: () => ({
        title: setupThread.title,
        ask: briefPrompt,
        steps: [
          "Read 30 days of answers from Koi",
          "Read the pages ChatGPT cited",
          "Ranked what to change first",
        ],
        question: "Koi brief",
        report:
          "ChatGPT names Profound in 9 of 12 answers to your comparison questions and cites its comparison page. You have no page that answers them. Start here:",
        brief: {
          title: "3 actions",
          items: [
            "Publish a Koi vs Profound page",
            "Answer self-hosting on /pricing",
            "Get listed on open source AEO lists",
          ],
        },
      }),
    },
  ],
  disclosure: "We make Koi. Anthropic has not reviewed this page.",
  checkedOn: "Claude's docs",
  sources: [
    { label: "plugins", url: "https://claude.com/docs/plugins/overview" },
    { label: "plugins in Claude Code", url: "https://code.claude.com/docs/en/discover-plugins" },
  ],
  questions: [
    {
      q: "Does Koi track what Claude answers?",
      a: "No. Koi asks ChatGPT, Gemini, Google AI Mode and Google AI Overviews. Claude is where you read the results and act on them.",
    },
    {
      q: "Claude Code, Cowork or the Claude app?",
      a: "All three get the same plugin. Claude Code can also change your repository and open a pull request. In the app, Claude prepares the brief and the text.",
    },
    {
      q: "What does the plugin install?",
      a: `${koiAbout} The plugin installs Koi's MCP server and three skills: koi-setup, koi-brief and koi-fix.`,
    },
    {
      q: "Do I need an API key?",
      a: "No. You sign in to Koi once and choose Allow.",
    },
    { q: "What can Claude do in Koi?", a: whatItCanDo },
    {
      q: "Does it work with self-hosted Koi?",
      a: "The plugin connects to Koi Cloud. For your own server, add its /mcp address as a connector and install the skills with npx skills add koihq/koi.",
    },
    { q: "What does it cost?", a: `The plugin is free. ${firstCheck}` },
  ],
  closing: "Ask Claude who AI recommends instead of you.",
};
