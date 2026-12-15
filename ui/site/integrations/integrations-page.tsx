import { PlusSignIcon } from "@hugeicons/core-free-icons";
import { HugeiconsIcon } from "@hugeicons/react";
import { useRef, useState } from "react";
import { copy, links } from "../copy";
import { TextLink } from "../legal/legal-page";
import { HostLogo } from "../logos";
import { Water } from "../pond/crossing";
import { firstJob, type Step } from "./content";
import { integrations } from "./list";
import { Steps } from "./parts";

const { integrations: words } = copy;

const SPACING = { narrow: 62, wide: 88 };

const OTHER = "any-other-agent";

/** An agent without a page of its own, from the facts in docs/mcp.md. */
const otherSteps: Step[] = [
  {
    title: "Install the skills.",
    body: "The command asks which agent to add them to.",
    copy: { text: "npx skills add koihq/koi", label: "Copy command" },
  },
  {
    title: "Connect the server.",
    body: "Add this address as a remote MCP server, then sign in to Koi.",
    copy: { text: "https://app.getkoi.co/mcp", label: "Copy address" },
  },
  firstJob("Send your agent the first job."),
];

const agents = [
  ...integrations.map(({ host, name, path }) => ({
    id: path,
    name,
    href: path,
    mark: <HostLogo host={host} size={96} decorative />,
  })),
  {
    id: OTHER,
    name: words.index.other,
    href: `#${OTHER}`,
    mark: <HugeiconsIcon icon={PlusSignIcon} className="size-6" aria-hidden="true" />,
  },
];

/**
 * Every agent on a round glass in the water, each a link to its page. Pointing at one, or reaching it
 * with the keyboard, turns the shoal to it, so the water answers before the click.
 */
function AgentGlasses({ active, onPoint }: { active: string; onPoint: (id: string) => void }) {
  const chosen = useRef<HTMLAnchorElement>(null);

  return (
    <div className="site-crossing site-crossing-agents">
      <Water under={chosen} choice={active} spacing={SPACING} />
      <nav aria-label={words.index.agentsLabel}>
        <ul className="site-agents">
          {agents.map(({ id, name, href, mark }) => (
            <li key={id} className="site-agent">
              <a
                ref={id === active ? chosen : undefined}
                href={href}
                className="site-glass"
                data-active={id === active || undefined}
                onPointerEnter={() => onPoint(id)}
                onFocus={() => onPoint(id)}
              >
                {mark}
                <span className="site-agent-name">{name}</span>
              </a>
            </li>
          ))}
        </ul>
      </nav>
    </div>
  );
}

export function IntegrationsPage() {
  const [active, setActive] = useState(agents[0].id);

  return (
    <article>
      <header className="site-crossing-hero">
        {/* The words' column spans the page above the water, so it lets clicks through to the links. */}
        <div className="pointer-events-none mx-auto w-full max-w-340 px-4 sm:px-7">
          <div className="pointer-events-auto lg:max-w-[42%]">
            <h1 className="site-display">{words.index.heading}</h1>
            <p className="site-lead mt-6 max-w-150 text-muted-foreground">{words.index.lead}</p>
            <div className="mt-8 hidden gap-2 lg:grid">
              {integrations.map(({ path, name, summary }) => (
                <p
                  key={path}
                  className="site-agent-line max-w-110 text-body text-pretty text-muted-foreground"
                  data-active={path === active || undefined}
                >
                  <span className="font-medium text-foreground">{`${name}. `}</span>
                  {summary}
                </p>
              ))}
            </div>
          </div>
        </div>
        <AgentGlasses active={active} onPoint={setActive} />
      </header>
      <section
        id={OTHER}
        aria-labelledby="other-title"
        className="mx-auto grid max-w-340 scroll-mt-8 gap-10 px-4 pt-16 pb-32 sm:px-7"
      >
        <div>
          <h2 id="other-title" className="site-heading">
            {words.index.otherTitle}
          </h2>
          <p className="mt-3 text-section font-normal text-pretty text-muted-foreground">
            {words.index.otherLead}
          </p>
        </div>
        <Steps steps={otherSteps} />
        <p className="max-w-180 text-body text-pretty text-muted-foreground">
          {`${words.index.selfHosted} `}
          <TextLink href={links.mcp}>{words.guide}</TextLink>
          {words.end}
        </p>
      </section>
    </article>
  );
}
