import { Container } from './layout/Container';
import { Section } from './layout/Section';
import { SectionHeading } from './SectionHeading';
import { JOURNEY } from '../data/journey';

/**
 * Structured editorial timeline highlighting academic background and engineering milestones.
 */
export default function Journey() {
  return (
    <Section id="journey" ariaLabelledBy="journey-heading" variant="surface">
      <Container>
        <div className="grid gap-14 lg:grid-cols-12 lg:gap-16 items-start">
          <div className="lg:col-span-5">
            <SectionHeading
              id="journey-heading"
              eyebrow="Journey"
              title="The path so far."
              description="From computer science foundations at the University of Sétif to building full-stack applications and design case studies."
            />
          </div>

          <div className="lg:col-span-7">
            <ol className="relative space-y-8 border-l border-border pl-7 sm:pl-9">
              {JOURNEY.map((item) => {
                const isProject = item.type === 'project';
                return (
                  <li key={`${item.year}-${item.title}`} className="relative">
                    <span
                      className={`absolute -left-[33px] sm:-left-[41px] top-1.5 flex h-3 w-3 items-center justify-center rounded-full ring-4 ring-surface ${
                        isProject ? 'bg-emerald' : 'bg-accent'
                      }`}
                      aria-hidden="true"
                    />

                    <div className="flex flex-wrap items-center gap-3">
                      <span className="text-sm font-bold tracking-tight text-accent">
                        {item.year}
                      </span>
                      <span className="rounded-md border border-border bg-background px-2.5 py-0.5 text-[11px] font-semibold uppercase tracking-wider text-text-muted">
                        {item.badge}
                      </span>
                    </div>

                    <h3 className="mt-2 text-lg font-bold tracking-tight text-text">
                      {item.title}
                    </h3>
                    <p className="mt-0.5 text-sm font-medium text-text-subtle">
                      {item.org}
                    </p>
                    {item.detail && (
                      <p className="mt-2.5 max-w-[54ch] text-sm leading-relaxed text-text-muted">
                        {item.detail}
                      </p>
                    )}
                  </li>
                );
              })}
            </ol>
          </div>
        </div>
      </Container>
    </Section>
  );
}
