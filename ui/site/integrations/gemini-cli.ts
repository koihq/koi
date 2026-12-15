import { links } from "../copy";
import {
  firstCheck,
  firstJob,
  type Integration,
  installLead,
  koiAbout,
  whatItCanDo,
} from "./content";

/** Facts checked on Gemini CLI's extension and MCP docs on 2026-12-15. */

const gapsPrompt = "Which questions does Gemini leave me out of, and who does it name instead?";

const changesPrompt = "What changed in my AI visibility since the previous period?";

// The numbers in both scenes are the demo brand's, from summary/summary-data.json.
export const content: Integration = {
  host: "gemini",
  hostName: "Gemini CLI",
  heading: "Connect Koi to Gemini CLI",
  lead: "Koi is a Gemini CLI extension. Install it with one command, then ask where AI leaves you out without leaving the terminal.",
  installTitle: "Install it in Gemini CLI.",
  surfacesLabel: "Where you use Gemini CLI",
  surfaces: [
    {
      name: "Gemini CLI",
      steps: [
        {
          title: "Install the extension.",
          body: "Run this in your terminal, then start Gemini CLI again.",
          copy: { text: `gemini extensions install ${links.github}`, label: "Copy command" },
        },
        {
          title: "Sign in.",
          body: "Run this inside Gemini CLI, sign in to Koi in your browser and choose Allow.",
          copy: { text: "/mcp auth koi", label: "Copy command" },
        },
        firstJob("Send Gemini the first job."),
      ],
    },
  ],
  installLead,
  selfHosted:
    "Running Koi on your own server? The extension connects to Koi Cloud, so add your own /mcp address as a server instead.",
  jobsTitle: "Two things to ask Gemini CLI.",
  jobs: [
    {
      title: "See where Gemini leaves you out.",
      body: "Koi keeps every answer Gemini gave. Ask for the questions you are missing from.",
      demo: "One question asked 30 times on each engine. Gemini and Google AI Overviews never name you, ChatGPT names you 12 times and Google AI Mode 4. AthenaHQ is named most.",
      copyLabel: "Copy prompt",
      ask: () => gapsPrompt,
      scene: () => ({
        kind: "answers",
        label: "Answers that name you, last 30 days",
        question: "Are there self-hosted alternatives to managed AI visibility platforms?",
        rows: [
          { engine: "gemini", count: 0, of: 30 },
          { engine: "chatgpt", count: 12, of: 30 },
          { engine: "googleAiMode", count: 4, of: 30 },
          { engine: "google", count: 0, of: 30 },
        ],
        total: { brand: "athena", text: "AthenaHQ is named most, in half of the answers." },
      }),
    },
    {
      title: "Check what changed.",
      body: "The last 30 days against the 30 before, and the question behind the difference.",
      demo: "Visibility is 53%, from 54%. Four questions with how far each moved: self-hosted alternatives fell from 33% to 13%, turning findings into a brief rose from 87% to 97%.",
      copyLabel: "Copy prompt",
      ask: () => changesPrompt,
      scene: () => ({
        kind: "questions",
        label: "Answers that name you",
        headline: { value: "53%", text: "from 54% in the 30 days before" },
        rows: [
          {
            question: "Are there self-hosted alternatives to managed AI visibility platforms?",
            from: 33,
            to: 13,
          },
          {
            question: "Which tools distinguish a brand mention from a citation in an AI answer?",
            from: 68,
            to: 53,
          },
          {
            question: "How can a developer turn AI visibility findings into an actionable brief?",
            from: 87,
            to: 97,
          },
          {
            question:
              "How do Koi, Profound, Peec AI, and OtterlyAI approach AI visibility tracking?",
            from: 83,
            to: 89,
          },
        ],
      }),
    },
  ],
  disclosure: "We make Koi. Google has not reviewed this page.",
  checkedOn: "Gemini CLI's docs",
  sources: [
    { label: "extensions", url: "https://geminicli.com/docs/extensions/" },
    { label: "extension commands", url: "https://geminicli.com/docs/extensions/reference/" },
    { label: "MCP servers", url: "https://geminicli.com/docs/tools/mcp-server/" },
  ],
  questions: [
    {
      q: "Does Koi track Gemini or Gemini CLI?",
      a: "Gemini, the assistant your buyers use, along with ChatGPT, Google AI Mode and Google AI Overviews. Gemini CLI is where you read those answers. What you ask in the terminal never counts as a result.",
    },
    {
      q: "The sign-in page doesn't open. Why?",
      a: "Gemini CLI signs in through a browser on the same computer. Over SSH or in a container without one, it can't finish. Run /mcp auth koi on a computer with a browser.",
    },
    {
      q: "How do I update the extension?",
      a: "Run gemini extensions update koi-geo, then start Gemini CLI again.",
    },
    {
      q: "What does the extension install?",
      a: `${koiAbout} The extension adds Koi's MCP server and three skills: koi-setup, koi-brief and koi-fix.`,
    },
    { q: "Do I need an API key?", a: "Not for Koi. You sign in once and choose Allow." },
    { q: "What can Gemini CLI do in Koi?", a: whatItCanDo },
    { q: "What does it cost?", a: `The extension is free. ${firstCheck}` },
  ],
  closing: "Find out where Gemini leaves you out.",
};
