import { ArrowRight01Icon } from "@hugeicons/core-free-icons";
import { HugeiconsIcon } from "@hugeicons/react";
import { useState } from "react";
import { StatusTabs } from "@/components/blocks/status-tabs";
import { buttonVariants } from "@/components/ui/button";
import badge from "../assets/badges/available-on-rakazo-dark.svg";
import { CopyButton } from "../clipboard";
import { copy, links } from "../copy";
import { ExternalIcon, LinkButton } from "../layout";
import { TextLink } from "../legal/legal-page";
import { HostLogo } from "../logos";
import type { Integration, Step } from "./content";

/** Nothing in this module plays: the scenes live with the host pages, so the index stays light. */

/** The host's own way in: Rakazo's badge, or a button to Koi GEO in Claude's directory. */
function HostCta({ cta }: { cta: NonNullable<Integration["cta"]> }) {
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

/**
 * The host's way in, then the free check for people who have not tried Koi yet. A host that does not
 * list Koi has its install steps right below, so the free check comes first.
 */
export function CtaRow({ cta }: { cta: Integration["cta"] }) {
  if (!cta) {
    return <LinkButton href={links.app}>{copy.nav.start}</LinkButton>;
  }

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

/**
 * Numbered steps for one place Koi is installed: side by side on shared rows, so what there is to
 * copy lines up whatever the words above it take. Stacked on a phone.
 */
export function Steps({ steps }: { steps: Step[] }) {
  return (
    <ol className="grid gap-x-12 gap-y-10 lg:grid-cols-3 lg:gap-y-3">
      {steps.map((step, index) => (
        <li key={step.title} className="grid gap-3 lg:row-span-3 lg:grid-rows-subgrid">
          <span
            aria-hidden="true"
            className="grid size-7 place-items-center rounded-full bg-signal-pill text-xs tabular-nums"
          >
            {index + 1}
          </span>
          <div>
            <p className="text-section font-medium">{step.title}</p>
            <p className="mt-1 text-body text-pretty text-muted-foreground">{step.body}</p>
          </div>
          {step.copy && (
            <div className="pt-2">
              <PromptCopy text={step.copy.text} label={step.copy.label} />
            </div>
          )}
        </li>
      ))}
    </ol>
  );
}

/**
 * How to install, right under the logo, so nobody scrolls far to find it. One place at a time: the
 * pills choose Claude Code or the app, Rakazo's cloud or a server. Without JavaScript every place
 * shows, each under its name, because the pills cannot switch them.
 */
export function Install({ content }: { content: Integration }) {
  const [active, setActive] = useState(content.surfaces[0].name);
  const names = content.surfaces.map(({ name }) => ({ value: name, label: name }));

  return (
    <section aria-labelledby="install" className="grid gap-10 pt-16 pb-32">
      <div className="flex flex-wrap items-center justify-between gap-x-8 gap-y-5">
        <h2 id="install" className="site-heading">
          {content.installTitle}
        </h2>
        {names.length > 1 && (
          <div className="site-surface-tabs">
            <StatusTabs
              label={content.surfacesLabel}
              value={active}
              options={names}
              onChange={setActive}
            />
          </div>
        )}
      </div>
      {content.surfaces.map((surface) => (
        <div
          key={surface.name}
          className="site-surface grid gap-6"
          data-active={surface.name === active || undefined}
        >
          {names.length > 1 && (
            <h3 className="site-surface-name text-section font-medium">{surface.name}</h3>
          )}
          <Steps steps={surface.steps} />
        </div>
      ))}
      <p className="max-w-180 text-body text-pretty text-muted-foreground">
        {`${content.installLead} ${content.selfHosted} `}
        <TextLink href={links.mcp}>{copy.integrations.guide}</TextLink>
        {copy.integrations.end}
      </p>
    </section>
  );
}
