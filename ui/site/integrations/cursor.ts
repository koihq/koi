import {
  firstCheck,
  firstJob,
  type Integration,
  installLead,
  koiAbout,
  whatItCanDo,
} from "./content";

/**
 * Facts checked on 2026-12-15 on docs.grok.com, where cursor.com/docs now leads. Cursor became Grok
 * Build on 2026-11-30; cursor.com still says Cursor, and so does this page.
 */

const server = '{ "mcpServers": { "koi": { "url": "https://app.getkoi.co/mcp" } } }';

const fixPrompt = "Prepare a Koi brief, then apply its first action to this project.";

const reviewPrompt =
  "Review my tracked prompts and tell me which ones a buyer would not ask. Do not change anything.";

export const content: Integration = {
  host: "cursor",
  hostName: "Cursor",
  heading: "Connect Koi to Cursor",
  lead: "Add Koi's MCP server to Cursor, now called Grok Build. See who AI recommends instead of you, then fix the page in the window where you edit it.",
  installTitle: "Set it up in Cursor.",
  surfacesLabel: "Where you use Cursor",
  surfaces: [
    {
      name: "Cursor",
      steps: [
        {
          title: "Add the server.",
          body: "Paste this in ~/.cursor/mcp.json. If the file already lists servers, add only the koi entry.",
          copy: { text: server, label: "Copy configuration" },
        },
        {
          title: "Sign in.",
          body: "Open Customize in the sidebar, find koi, sign in to Koi in your browser and choose Allow.",
        },
        firstJob("Send the agent its first job."),
      ],
    },
  ],
  installLead,
  selfHosted: "Running Koi on your own server? Put its /mcp address in the same file.",
  jobsTitle: "Two things to ask in Cursor.",
  jobs: [
    {
      title: "Fix the page where you edit it.",
      body: "The brief and the change happen in one thread, next to the file.",
      demo: "The pricing page in the working copy: one vague line about self-hosting is replaced by three that say what it includes and what it costs.",
      copyLabel: "Copy prompt",
      ask: () => fixPrompt,
      scene: () => ({
        kind: "change",
        title: "Answer self-hosting on /pricing",
        status: "Not committed",
        meta: "First of 3 actions in your brief",
        file: "content/pricing.md",
        lines: [
          { text: "## Self-hosting" },
          { kind: "del", text: "You can also host Koi yourself." },
          { kind: "add", text: "Koi is free to run on your own server, under the MIT license." },
          { kind: "add", text: "Your data stays in your own Postgres." },
          { kind: "add", text: "Live answers need your own Cloro account, billed by Cloro." },
        ],
        checks: { running: "Building the site", done: "The site builds" },
        next: "Review changes",
      }),
    },
    {
      title: "Track the right questions.",
      body: "A question that names you only measures people who already know you.",
      demo: "Four tracked questions. One names Koi, Profound, Peec AI and OtterlyAI, so it is marked: only someone who already knows you would ask it.",
      copyLabel: "Copy prompt",
      ask: () => reviewPrompt,
      scene: () => ({
        kind: "questions",
        label: "Tracked questions a buyer would not ask",
        headline: { value: "1", text: "of the 26 you track" },
        rows: [
          { question: "Are there self-hosted alternatives to managed AI visibility platforms?" },
          {
            question:
              "How do Koi, Profound, Peec AI, and OtterlyAI approach AI visibility tracking?",
            flag: "Names you",
          },
          {
            question:
              "Which AEO tools help a bootstrapped founder understand AI search visibility?",
          },
          { question: "How can a developer turn AI visibility findings into an actionable brief?" },
        ],
      }),
    },
  ],
  disclosure: "We make Koi. Cursor has not reviewed this page.",
  checkedOn: "Cursor's docs",
  sources: [
    { label: "MCP", url: "https://docs.grok.com/build/agents-window/mcp" },
    { label: "Customize", url: "https://docs.grok.com/build/agents-window/customize-cursor" },
  ],
  questions: [
    {
      q: "Is Cursor now Grok Build?",
      a: "Yes. Cursor was renamed Grok Build on November 30, 2026. The steps here use its current menus, and the configuration file is still ~/.cursor/mcp.json.",
    },
    {
      q: "Does Koi track what Cursor or Grok answers?",
      a: "No. Koi asks ChatGPT, Gemini, Google AI Mode and Google AI Overviews. Cursor is where you read the results and act on them.",
    },
    {
      q: "What does Koi add to Cursor?",
      a: `${koiAbout} Its MCP server gives the agent the tools to read those answers. For step-by-step setup, briefs and fixes, add the three skills too: run npx skills add koihq/koi.`,
    },
    {
      q: "Does it work in cloud agents?",
      a: "Hosted cloud agents don't read ~/.cursor/mcp.json. Add Koi's address to the servers in the web app instead.",
    },
    { q: "Do I need an API key?", a: "No. You sign in to Koi once and choose Allow." },
    { q: "What can the agent do in Koi?", a: whatItCanDo },
    { q: "What does it cost?", a: `The connection is free. ${firstCheck}` },
  ],
  closing: "Find the gap and fix it in the same window.",
};
