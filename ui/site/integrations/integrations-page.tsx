import type { ReactNode } from "react";
import mark from "../assets/koi-mark-64.png";
import { copy, links } from "../copy";
import { TextLink } from "../legal/legal-page";
import { AgentLogo, HostLogo } from "../logos";
import { integrations } from "./list";
import { PromptCopy } from "./parts";

type Row = {
  name: string;
  logo: ReactNode;
  line: string;
  /** A page of its own, or the one line that installs it. */
  action: { page: string } | { copy: string; label: string };
};

const pages = Object.fromEntries(integrations.map((entry) => [entry.host, entry]));

/** Every agent Koi works with, from the facts in docs/mcp.md. Hosts with a page link to it. */
const rows: Row[] = [
  {
    name: "Claude",
    logo: <HostLogo host="claude" size={32} decorative />,
    line: pages.claude.summary,
    action: { page: pages.claude.path },
  },
  {
    name: "Rakazo",
    logo: <HostLogo host="rakazo" size={32} decorative className="block rounded-lg" />,
    line: pages.rakazo.summary,
    action: { page: pages.rakazo.path },
  },
  {
    name: "Codex",
    logo: <AgentLogo agent="codex" size={32} />,
    line: "The same plugin, from Koi's marketplace. Complete the sign-in when Codex asks.",
    action: {
      copy: "codex plugin marketplace add koihq/koi && codex plugin add koi-geo@koi",
      label: "Copy commands",
    },
  },
  {
    name: "Gemini CLI",
    logo: <AgentLogo agent="gemini" size={32} />,
    line: "Koi as a Gemini CLI extension. Then run /mcp auth koi to sign in.",
    action: { copy: `gemini extensions install ${links.github}`, label: "Copy command" },
  },
  {
    name: "Cursor",
    logo: <AgentLogo agent="cursor" size={32} />,
    line: "Add Koi as an HTTP MCP server named koi, then sign in.",
    action: { copy: "https://app.getkoi.co/mcp", label: "Copy address" },
  },
  {
    name: "Other agents",
    logo: <img src={mark} alt="" width={32} height={32} className="block" />,
    line: "Install the skills, then connect the MCP server.",
    action: { copy: "npx skills add koihq/koi", label: "Copy command" },
  },
];

const { integrations: words } = copy;

export function IntegrationsPage() {
  return (
    <article className="mx-auto max-w-340 px-4 pt-32 pb-28 sm:px-7 sm:pt-40">
      <h1 className="site-display max-w-240">{words.index.heading}</h1>
      <p className="site-lead mt-6 max-w-180 text-muted-foreground">{words.index.lead}</p>
      <ul className="mt-16 grid max-w-220 gap-12">
        {rows.map((row) => (
          <li key={row.name} className="grid grid-cols-[2.5rem_minmax(0,1fr)] gap-x-5">
            <span className="pt-0.5">{row.logo}</span>
            <div>
              <h2 className="text-section font-medium">{row.name}</h2>
              <p className="mt-1 text-body text-pretty text-muted-foreground">{row.line}</p>
              <div className="mt-4">
                {"page" in row.action ? (
                  <TextLink href={row.action.page}>{words.index.setUp(row.name)}</TextLink>
                ) : (
                  <div className="max-w-130">
                    <PromptCopy text={row.action.copy} label={row.action.label} />
                  </div>
                )}
              </div>
            </div>
          </li>
        ))}
      </ul>
      <p className="mt-16 max-w-180 text-body text-pretty text-muted-foreground">
        {`${words.index.selfHosted} `}
        <TextLink href={links.mcp}>{words.guide}</TextLink>
        {words.end}
      </p>
    </article>
  );
}
