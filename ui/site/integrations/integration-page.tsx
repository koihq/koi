import { Fragment, useState } from "react";
import { StatusTabs } from "@/components/blocks/status-tabs";
import { formatDay } from "../alternatives/parts";
import { copy, links } from "../copy";
import { JobScene } from "../demos/scenes/job-scene";
import { Faq } from "../layout";
import { TextLink } from "../legal/legal-page";
import { Crossing } from "../pond/crossing";
import type { Cadence, Integration, Job } from "./content";
import { CtaRow, Install, PromptCopy } from "./parts";
import { HostRecording } from "./recording";

const { integrations: words } = copy;

/**
 * What the page is, beside the host's logo with the shoal swimming under it. The picture runs the
 * full width of the window behind the words; on a phone it follows them.
 */
function Hero({ content }: { content: Integration }) {
  return (
    <header className="site-crossing-hero">
      <div className="mx-auto w-full max-w-340 px-4 sm:px-7">
        <div className="lg:max-w-[42%]">
          <h1 className="site-display">{content.heading}</h1>
          <p className="site-lead mt-6 max-w-150 text-muted-foreground">{content.lead}</p>
          <div className="mt-8">
            <CtaRow cta={content.cta} />
          </div>
        </div>
      </div>
      <Crossing host={content.host} />
    </header>
  );
}

/**
 * One job: its run-in copy and the prompt that starts it, beside what it ends with. That is the
 * host's own recording once there is one, and Koi's drawing of the result until then. Choosing how
 * often a routine runs rewrites the prompt, the title and the day in place.
 */
function JobTile({ job }: { job: Job }) {
  const [cadence, setCadence] = useState<Cadence>("week");
  const ask = job.ask(cadence);
  const title = job.cadences?.find((choice) => choice.value === cadence)?.title ?? job.title;

  return (
    <article className="site-tile">
      {/* The tile is a flex column like every bento tile, so the two columns are its one child. */}
      <div className="grid flex-1 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]">
        <div className="grid content-start gap-6 p-6 sm:p-7">
          <h3 className="site-tile-copy max-w-110">
            {title} <span className="text-muted-foreground">{job.body}</span>
          </h3>
          {job.cadences && (
            <StatusTabs
              label={words.cadenceLabel}
              value={cadence}
              options={job.cadences}
              onChange={setCadence}
            />
          )}
          <PromptCopy text={ask} label={job.copyLabel} />
        </div>
        {job.recording ? (
          <div className="site-product mt-auto min-w-0 ps-6 max-sm:pe-6 sm:ps-7 lg:ps-0 lg:pt-7">
            <HostRecording recording={job.recording} label={job.demo} />
          </div>
        ) : (
          <div
            role="img"
            aria-label={job.demo}
            className="site-product mt-auto min-w-0 ps-6 max-sm:pe-6 sm:ps-7 lg:ps-0 lg:pt-7"
          >
            <JobScene scene={job.scene(cadence)} />
          </div>
        )}
      </div>
    </article>
  );
}

function Jobs({ content }: { content: Integration }) {
  return (
    <section aria-labelledby="jobs" className="pb-28">
      <h2 id="jobs" className="site-heading max-w-180">
        {content.jobsTitle}
      </h2>
      <div className="mt-10 grid gap-4">
        {content.jobs.map((job) => (
          <JobTile key={job.title} job={job} />
        ))}
      </div>
    </section>
  );
}

/** Who wrote the page, when the facts were checked and where, and how to correct us. */
function Sources({ content, updated }: { content: Integration; updated: string }) {
  return (
    <p className="mt-16 max-w-180 text-body text-pretty text-muted-foreground">
      {`${content.disclosure} ${words.checked} ${formatDay(updated)} ${words.on} ${content.checkedOn}: `}
      {content.sources.map((source, index) => (
        <Fragment key={source.url}>
          <TextLink href={source.url}>{source.label}</TextLink>
          {index < content.sources.length - 1 ? ", " : ". "}
        </Fragment>
      ))}
      <TextLink href={links.correction}>{words.correct}</TextLink>
    </p>
  );
}

export function IntegrationPage({ content, updated }: { content: Integration; updated: string }) {
  return (
    <>
      <article>
        <Hero content={content} />
        <div className="mx-auto max-w-340 px-4 sm:px-7">
          <Install content={content} />
          <Jobs content={content} />
        </div>
      </article>
      <Faq items={content.questions} />
      <div className="mx-auto max-w-340 px-4 sm:px-7">
        <section className="pb-28">
          <h2 className="site-display max-w-200">{content.closing}</h2>
          <div className="mt-8">
            <CtaRow cta={content.cta} />
          </div>
          <Sources content={content} updated={updated} />
        </section>
      </div>
    </>
  );
}
