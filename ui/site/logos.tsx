import chatgpt from "./assets/logos/chatgpt.svg";
import chatgptDark from "./assets/logos/chatgpt-dark.svg";
import claude from "./assets/logos/claude.svg";
import cursor from "./assets/logos/cursor.svg";
import gemini from "./assets/logos/gemini.svg";
import github from "./assets/logos/github.svg";
import githubDark from "./assets/logos/github-dark.svg";
import google from "./assets/logos/google.svg";
import rakazo from "./assets/logos/rakazo.png";
import { engineNames, engineShortNames } from "./copy";

export type Engine = keyof typeof engineNames;

export const engineList: Engine[] = ["chatgpt", "gemini", "googleAiMode", "google"];

const engineArt: Record<Engine, { light: string; dark?: string }> = {
  chatgpt: { light: chatgpt, dark: chatgptDark },
  gemini: { light: gemini },
  googleAiMode: { light: google },
  google: { light: google },
};

function Art({
  light,
  dark,
  size,
  label,
}: {
  light: string;
  dark?: string;
  size: number;
  label: string;
}) {
  if (!dark) {
    return (
      <img
        src={light}
        alt={label}
        width={size}
        height={size}
        draggable={false}
        className="site-logo"
      />
    );
  }

  return (
    <span
      className="site-logo"
      {...(label ? { role: "img", "aria-label": label } : { "aria-hidden": true })}
    >
      <img src={light} alt="" width={size} height={size} draggable={false} data-theme-art="light" />
      <img src={dark} alt="" width={size} height={size} draggable={false} data-theme-art="dark" />
    </span>
  );
}

/** A real engine mark. The name is the accessible label, and decorative repeats pass `decorative`. */
export function EngineLogo({
  engine,
  size = 16,
  decorative = false,
}: {
  engine: Engine;
  size?: number;
  decorative?: boolean;
}) {
  const art = engineArt[engine];

  return (
    <Art
      light={art.light}
      dark={art.dark}
      size={size}
      label={decorative ? "" : engineNames[engine]}
    />
  );
}

/**
 * A mark with its short name, set as one word in running text. The full name is the accessible
 * label, so a screen reader hears "Google AI Mode" where the eye reads the G and "AI Mode".
 */
export function EngineChip({ engine, size = 18 }: { engine: Engine; size?: number }) {
  return (
    <span className="site-engine-chip" role="img" aria-label={engineNames[engine]}>
      <EngineLogo engine={engine} size={size} decorative />
      <span aria-hidden="true">{engineShortNames[engine]}</span>
    </span>
  );
}

export function GithubLogo({ size = 16 }: { size?: number }) {
  return <Art light={github} dark={githubDark} size={size} label="" />;
}

const agentArt = [
  { name: "Claude Code", light: claude },
  { name: "Codex", light: chatgpt, dark: chatgptDark },
  { name: "Cursor", light: cursor, invert: true },
];

/** The agents the prompt works with, overlapped like avatars. The button beside it names them. */
export function AgentStack({ size = 16 }: { size?: number }) {
  return (
    <span aria-hidden="true" className="flex -space-x-2">
      {agentArt.map((agent) => (
        <span key={agent.name} className="site-agent-mark">
          {agent.invert ? (
            <img
              src={agent.light}
              alt=""
              width={size}
              height={size}
              draggable={false}
              className="dark:invert"
            />
          ) : (
            <Art light={agent.light} dark={agent.dark} size={size} label="" />
          )}
        </span>
      ))}
    </span>
  );
}

export type HostId = "claude" | "rakazo";

const hosts: Record<HostId, { name: string; src: string }> = {
  claude: { name: "Claude", src: claude },
  rakazo: { name: "Rakazo", src: rakazo },
};

/** A host Koi runs in, as its own mark. The name is the label unless a word beside it says it. */
export function HostLogo({
  host,
  size = 16,
  decorative = false,
  className,
}: {
  host: HostId;
  size?: number;
  decorative?: boolean;
  className?: string;
}) {
  return (
    <img
      src={hosts[host].src}
      alt={decorative ? "" : hosts[host].name}
      width={size}
      height={size}
      draggable={false}
      className={className ?? "site-logo"}
    />
  );
}

export type AgentId = "codex" | "gemini" | "cursor";

/** The other agents the integrations index lists, each as its mark. The row's name labels it. */
export function AgentLogo({ agent, size = 16 }: { agent: AgentId; size?: number }) {
  if (agent === "cursor") {
    return (
      <img
        src={cursor}
        alt=""
        width={size}
        height={size}
        draggable={false}
        className="site-logo dark:invert"
      />
    );
  }

  return agent === "codex" ? (
    <Art light={chatgpt} dark={chatgptDark} size={size} label="" />
  ) : (
    <Art light={gemini} size={size} label="" />
  );
}
