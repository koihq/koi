import { links } from "../copy";
import {
  type Cadence,
  firstCheck,
  firstPrompt,
  type Integration,
  installLead,
  koiAbout,
  whatItCanDo,
} from "./content";

/** Facts checked on Rakazo's own site and docs on 2026-12-11: integrations, routines, plugins. */

const routines: Record<Cadence, { when: string; since: string; saved: string; divider: string }> = {
  day: {
    when: "Every day at 9am",
    since: "since yesterday",
    saved: "Routine saved · Every day, 9:00",
    divider: "Tomorrow, 9:00",
  },
  week: {
    when: "Every Monday at 9am",
    since: "this week",
    saved: "Routine saved · Every Monday, 9:00",
    divider: "Monday, 9:00",
  },
  month: {
    when: "On the 1st of every month at 9am",
    since: "this month",
    saved: "Routine saved · 1st of the month, 9:00",
    divider: "December 1, 9:00",
  },
};

/** The routine a bot is asked to keep. Rakazo creates a routine when you ask for one in chat. */
export function routinePrompt(cadence: Cadence) {
  const { when, since } = routines[cadence];

  return `${when}, ask Koi what changed in my AI visibility ${since}. Tell me which questions I lost, who was named instead and which pages the engines cited.`;
}

const fixPrompt =
  "Prepare a Koi brief, apply its first action to my site's repository and open a pull request for me to review.";

// The scenes are Koi's own sketch of a bot's thread, not Rakazo's interface, so they carry no
// Rakazo title. A screen recording from Rakazo replaces each one once it exists (`recording`).
const bot = { title: "Your bot", placeholder: "Message your bot" };

const signIn = {
  title: "Sign in to Koi.",
  body: "Choose Allow. Your bot can read and change your brand, prompts and checks. It can't change what you pay.",
};

const giveItABot = {
  title: "Give it a bot.",
  body: "Open Koi in Integrations, choose Use in this bot, then send it the first job.",
  copy: { text: firstPrompt, label: "Copy prompt" },
};

export const content: Integration = {
  host: "rakazo",
  hostName: "Rakazo",
  heading: "Connect Koi to Rakazo",
  lead: "A Rakazo bot asks Koi who AI recommends instead of you, every week, on its own computer. Then it opens the fix for you to review.",
  cta: { kind: "badge", href: links.rakazoListing, label: "Koi on Rakazo" },
  installTitle: "Set it up in Rakazo.",
  surfacesLabel: "Where Rakazo runs",
  surfaces: [
    {
      name: "Rakazo Cloud",
      steps: [
        {
          title: "Connect Koi.",
          body: "In Rakazo, open Integrations, search for Koi and choose Connect.",
        },
        signIn,
        giveItABot,
      ],
    },
    {
      name: "Self-hosted",
      steps: [
        {
          title: "Add Koi from GitHub.",
          body: "In Integrations, choose +, then From GitHub. Paste the address, choose Preview, then Connect and Add skills.",
          copy: { text: links.github, label: "Copy address" },
        },
        signIn,
        giveItABot,
      ],
    },
  ],
  installLead,
  selfHosted: "Running Koi on your own server? Add its /mcp address as an MCP server instead.",
  jobsTitle: "Two jobs it does while you're away.",
  jobs: [
    {
      title: "The Monday check.",
      body: "A routine asks Koi what changed and reports in the chat you set it up in, Slack and Telegram included.",
      demo: "A bot saves a routine, reads the latest answers from Koi on the four engines and reports which questions were lost and who was named instead.",
      copyLabel: "Copy prompt",
      cadences: [
        { value: "day", label: "Every day", title: "The daily check." },
        { value: "week", label: "Every Monday", title: "The Monday check." },
        { value: "month", label: "Every month", title: "The monthly check." },
      ],
      thread: (cadence) => ({
        ...bot,
        ask: routinePrompt(cadence),
        saved: routines[cadence].saved,
        divider: routines[cadence].divider,
        steps: ["Read the latest answers from Koi", "Compared them with the last report"],
        enginesAt: 0,
        question: "Since the last report",
        report:
          "You lost 2 questions. For “Best AEO tool for agencies”, ChatGPT now names Peec AI and cites peec.ai. Gemini and AI Mode still name you on 9 of 12. Want me to prepare the fix?",
      }),
    },
    {
      title: "The fix, while you're away.",
      body: "It turns Koi's brief into a pull request on its own computer. You review the diff.",
      demo: "A bot prepares a Koi brief, edits the site's repository, opens a pull request and reports what changed.",
      copyLabel: "Copy prompt",
      thread: () => ({
        ...bot,
        ask: fixPrompt,
        steps: [
          "Prepared the brief: 3 actions",
          "Read tryprofound.com and peec.ai",
          "Added docs/compare/profound.md",
          "Opened pull request #41",
        ],
        question: "Pull request #41",
        report:
          "It adds a Profound comparison and answers self-hosting on /pricing. Koi asks the engines again tomorrow.",
      }),
    },
  ],
  disclosure: "We make Koi. Rakazo is made by Inbox Zero Inc. and has not reviewed this page.",
  checkedOn: "Rakazo's site",
  sources: [
    { label: "integrations", url: links.rakazoIntegrations },
    { label: "integration docs", url: "https://rakazo.com/docs/integrations/" },
    { label: "routines", url: "https://rakazo.com/docs/routines/" },
    { label: "plugins", url: "https://rakazo.com/docs/build-a-plugin/" },
  ],
  questions: [
    {
      q: "What is Rakazo?",
      a: "An open source platform for AI bots. Each bot has its own computer, connects to apps like GitHub and Slack, and runs routines on a schedule, in Rakazo's cloud or on your own server.",
    },
    {
      q: "Does Koi track what Rakazo answers?",
      a: "No. Koi asks ChatGPT, Gemini, Google AI Mode and Google AI Overviews. Rakazo is where your bot reads those answers and acts on them.",
    },
    {
      q: "What does the integration add?",
      a: `${koiAbout} The integration gives your bot Koi's MCP server and three skills: koi-setup, koi-brief and koi-fix.`,
    },
    {
      q: "Do I need an API key?",
      a: "No. You sign in to Koi once and choose Allow. Rakazo keeps the session encrypted and never sends it to the model.",
    },
    { q: "What can the bot do in Koi?", a: whatItCanDo },
    {
      q: "Koi doesn't show up in Integrations. What now?",
      a: "On a self-hosted Rakazo server, the app catalog depends on how it is set up. Add Koi from GitHub instead: Integrations, +, From GitHub, github.com/koihq/koi.",
    },
    {
      q: "Does it work with self-hosted Koi?",
      a: "Yes. Add your server's /mcp address as an MCP server in Rakazo and sign in there. Koi in Rakazo's catalog connects to Koi Cloud.",
    },
    {
      q: "What does it cost?",
      a: `${firstCheck} Rakazo is free to self-host and also sells hosted plans.`,
    },
  ],
  closing: "Give your bot the Monday check.",
};
