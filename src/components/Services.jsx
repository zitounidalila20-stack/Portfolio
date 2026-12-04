import { Container } from './layout/Container';
import { Section } from './layout/Section';
import { SectionHeading } from './SectionHeading';
import { TechnologyBadge } from './ui/TechnologyBadge';
import { CodeIcon, PenToolIcon, ServerIcon } from './ui/Icons';
import { SERVICES } from '../data/services';

const SERVICE_ICONS = {
  code: CodeIcon,
  server: ServerIcon,
  pentool: PenToolIcon,
};

export default function Services() {
  return (
    <Section id="services" ariaLabelledBy="services-heading">
      <Container>
        <SectionHeading
          id="services-heading"
          eyebrow="Services"
          title="What I can do for you."
          description="End-to-end digital product support — from shaping interface concepts in Figma to shipping reliable full-stack code."
        />

        <div className="mt-14 grid grid-cols-1 gap-6 md:grid-cols-3">
          {SERVICES.map((service) => {
            const Icon = SERVICE_ICONS[service.icon] || CodeIcon;
            return (
              <div
                key={service.title}
                className="group flex h-full flex-col rounded-2xl border border-border bg-surface/75 p-7 transition-all duration-200 hover:border-border-hover hover:bg-surface"
              >
                <div className="flex items-center justify-between">
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-border bg-background text-accent transition-colors group-hover:border-accent/40 group-hover:bg-accent/10">
                    <Icon className="h-5 w-5" />
                  </div>
                  <span className="text-xs font-bold tracking-[0.16em] text-text-muted">
                    {service.number}
                  </span>
                </div>

                <h3 className="mt-6 text-xl font-bold tracking-tight text-text">
                  {service.title}
                </h3>

                <p className="mt-3 flex-1 text-sm leading-relaxed text-text-muted">
                  {service.description}
                </p>

                <div className="mt-6 flex flex-wrap gap-1.5 border-t border-border/70 pt-5">
                  {service.skills.map((skill) => (
                    <TechnologyBadge key={skill}>{skill}</TechnologyBadge>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </Container>
    </Section>
  );
}
