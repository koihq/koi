import { ArrowRight01Icon } from "@hugeicons/core-free-icons";
import { HugeiconsIcon } from "@hugeicons/react";
import { useState } from "react";
import { StatusTabs } from "@/components/blocks/status-tabs";
import { buttonVariants } from "@/components/ui/button";
import badge from "../assets/badges/available-on-rakazo-dark.svg";
import { CopyButton } from "../clipboard";
import { copy, links } from "../copy";
import { ExternalIcon } from "../layout";
import { TextLink } from "../legal/legal-page";
import { HostLogo } from "../logos";
import type { Integration, Step } from "./content";

/** Nothing on this module plays: the scenes live with the page, so the index stays light. */

/** The host's own way in: Rakazo's badge, or a button to Koi GEO in Claude's directory. */
export function HostCta({ cta }: { cta: Integration["cta"] }) {
  if (cta.kind === "badge") {
    return (
      <a href={cta.href} className="site-badge">
        <img src={badge} alt={cta.label} width={180} height={54} className="block" />
      </a>
    );
  }

  return (
    <a
      href={cta.href}
      data-slot="button"
      className={buttonVariants({ variant: "outline", size: "cta", className: "gap-2" })}
    >
      <HostLogo host="claude" size={18} decorative />
      {cta.label}
      <ExternalIcon />
    </a>
  );
}

/** The host's way in, then the free check for people who have not tried Koi yet. */
export function CtaRow({ cta }: { cta: Integration["cta"] }) {
  return (
    <div className="flex flex-wrap items-center gap-x-4 gap-y-3">
      <HostCta cta={cta} />
      <a
        href={links.app}
        className="inline-flex items-center gap-1 rounded-control px-2 py-2 text-body text-muted-foreground transition-colors hover:text-foreground"
      >
        {copy.nav.start}
        <HugeiconsIcon icon={ArrowRight01Icon} className="size-4" aria-hidden="true" />
      </a>
    </div>
  );
}

/** Text to paste, shown whole, beside the button that copies it. */
export function PromptCopy({ text, label }: { text: string; label: string }) {
  return (
    <div className="site-prompt">
      <p className="min-w-0 flex-1 text-sm/relaxed font-normal text-pretty break-words select-all">
        {text}
      </p>
      <CopyButton text={text} label={label} />
    </div>
  );
}

/** Numbered steps for one place Koi is installed. Space groups them, not rules. */
export function Steps({ steps }: { steps: Step[] }) {
  return (
    <ol className="grid gap-6">
      {steps.map((step, index) => (
        <li key={step.title} className="grid grid-cols-[1.75rem_minmax(0,1fr)] gap-x-4">
          <span
            aria-hidden="true"
            className="grid size-7 place-items-center rounded-full bg-signal-pill text-xs tabular-nums"
          >
            {index + 1}
          </span>
          <div>
            <p className="text-body font-medium">{step.title}</p>
            <p className="mt-1 text-body text-pretty text-muted-foreground">{step.body}</p>
            {step.copy && (
              <div className="mt-3">
                <PromptCopy text={step.copy.text} label={step.copy.label} />
              </div>
            )}
          </div>
        </li>
      ))}
    </ol>
  );
}

/**
 * How to install, beside the heading, so nobody scrolls to find it. One place at a time: the pills
 * choose Claude Code or the app, Rakazo's cloud or a server. Without JavaScript every place shows,
 * each under its name, because the pills cannot switch them.
 */
export function InstallPanel({ content }: { content: Integration }) {
  const [active, setActive] = useState(content.surfaces[0].name);
  const names = content.surfaces.map(({ name }) => ({ value: name, label: name }));

  return (
    <section aria-labelledby="install" className="site-tile gap-6 p-6 sm:p-7">
      <h2 id="install" className="text-section font-medium">
        {content.installTitle}
      </h2>
      <div className="site-surface-tabs">
        <StatusTabs
          label={content.surfacesLabel}
          value={active}
          options={names}
          onChange={setActive}
        />
      </div>
      {content.surfaces.map((surface) => (
        <div
          key={surface.name}
          className="site-surface grid gap-4"
          data-active={surface.name === active || undefined}
        >
          <h3 className="site-surface-name text-body font-medium text-muted-foreground">
            {surface.name}
          </h3>
          <Steps steps={surface.steps} />
        </div>
      ))}
      <p className="text-xs/relaxed text-pretty text-muted-foreground">
        {`${content.installLead} ${content.selfHosted} `}
        <TextLink href={links.mcp}>{copy.integrations.guide}</TextLink>
        {copy.integrations.end}
      </p>
    </section>
  );
}
