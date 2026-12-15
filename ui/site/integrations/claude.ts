import { links } from "../copy";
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

/** Facts checked on Claude's plugin and MCP docs on 2026-12-15, the Koi GEO listing on 2026-12-11. */

const briefPrompt = "Why does AI recommend my competitors instead of me? Prepare a Koi brief.";

const ask = firstJob("Send Claude the first job.");

// The scenes draw what each job ends with, in Koi's own look: they are not Claude's interface. A
// recording from Claude replaces each one once it exists.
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
          body: "Run /mcp, choose plugin:koi-geo:koi and sign in to Koi in your browser. Already connected Koi? Skip this step.",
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
      demo: firstCheckDemo,
      copyLabel: "Copy prompt",
      ask: () => firstPrompt,
      scene: () => firstCheckScene,
    },
    {
      title: "Claude writes the brief.",
      body: "In the Claude app or Cowork: what to change first, with the answers and pages behind it.",
      demo: "A Koi brief with three ranked actions. The first, a Koi and Profound comparison page, is open on its evidence: ChatGPT names Profound in 9 of 12 comparison answers and you in 2.",
      copyLabel: "Copy prompt",
      ask: () => briefPrompt,
      scene: () => ({
        kind: "brief",
        title: "Your Koi brief",
        actions: [
          "Publish a Koi and Profound comparison",
          "Answer self-hosting on /pricing",
          "Get listed on open source AEO lists",
        ],
        first: [
          {
            term: "Evidence",
            text: "ChatGPT cites Profound's comparison page.",
            engine: "chatgpt",
          },
          {
            term: "Do",
            text: "One page with both products, their prices and a link to each source.",
          },
          { term: "Done when", text: "It is linked from /pricing and can be indexed." },
        ],
        gap: {
          label: "Named in comparison answers",
          of: 12,
          rows: [
            { brand: "profound", count: 9 },
            { brand: "koi", count: 2 },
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
    { label: "MCP in Claude Code", url: "https://code.claude.com/docs/en/mcp" },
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
      q: "I don't see plugin:koi-geo:koi in /mcp. Why?",
      a: "You already have a Koi server at the same address, so Claude Code uses that one and hides the plugin's. Keep it: the plugin's skills work with it. To use the plugin's server instead, disable the other one in /mcp.",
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
