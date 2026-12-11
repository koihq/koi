import { agentPrompt } from "../copy";
import { type Thread, ThreadDemo } from "./thread-demo";

// How the first check really goes. The prompt from the hero is sent, the agent asks for the one
// sign-in, the person approves it, and the agent does the rest in the thread: it reads the repo,
// drafts the questions, asks the engines and reports who was named instead. Plays once.

export const setupThread: Thread = {
  title: "Agent",
  ask: agentPrompt,
  consent: {
    title: "Allow your agent to use Koi?",
    body: "It can read and change your brand, prompts and checks. It can't change what you pay.",
    allow: "Allow",
    cancel: "Cancel",
    before: 0,
  },
  steps: [
    "Connected to Koi",
    "Found Koi in this repo",
    "Drafted 26 questions and 6 competitors",
    "Asked the four engines",
  ],
  enginesAt: 3,
  question: "Best AEO tool for developers",
  report:
    "ChatGPT and Google AI Mode name Profound and Peec AI, not you. ChatGPT cites tryprofound.com. Want a brief with the changes for this repo?",
};

export function SetupDemo() {
  return <ThreadDemo thread={setupThread} />;
}
