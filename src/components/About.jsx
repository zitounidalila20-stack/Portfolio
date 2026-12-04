import { Container } from './layout/Container';
import { Section } from './layout/Section';
import { SectionHeading } from './SectionHeading';
import { Button } from './ui/Button';
import { GithubIcon, LinkedinIcon } from './ui/Icons';

const PRINCIPLES = [
  {
    index: '01',
    title: 'Clean Architecture',
    description:
      'Writing modular, readable code across frontend components and backend APIs that scales without friction.',
  },
  {
    index: '02',
    title: 'Detail-Oriented UI',
    description:
      'Translating Figma layouts into pixel-accurate, accessible interfaces with deliberate spacing and hierarchy.',
  },
  {
    index: '03',
    title: 'Collaborative Mindset',
    description:
      'Communicating clearly with designers and engineers to ship reliable features on schedule.',
  },
  {
    index: '04',
    title: 'Continuous Growth',
    description:
      'Fast learner grounded in Computer Science fundamentals and eager to contribute in production teams.',
  },
];

const QUICK_FACTS = [
  { label: 'Location', value: 'Sétif, Algeria' },
  { label: 'Education', value: 'B.Sc. Computer Science' },
  { label: 'Focus', value: 'Full Stack & UI/UX' },
];


export default function About() {
  return (
    <Section id="about" ariaLabelledBy="about-heading" variant="surface">
      <Container>
        <div className="grid gap-14 lg:grid-cols-12 lg:gap-16 items-start">

          <div className="lg:col-span-7">
            <SectionHeading
              id="about-heading"
              eyebrow="About"
              title="Passionate builder, curious by nature."
            />

            <div className="mt-8 space-y-5 max-w-[58ch] text-base leading-[1.75] text-text-muted sm:text-lg">
              <p>
                I am a Full Stack Web Developer and Computer Science graduate
                from the University of Sétif, Algeria. From designing interfaces
                in Figma to architecting REST APIs and databases, I enjoy owning
                the full lifecycle of modern web products.
              </p>
              <p>
                For my capstone graduation project, I am engineered a complete
                flight reservation platform from the ground up. Today, Im
                looking to join a forward-thinking team where I can ship
                thoughtful software and grow alongside experienced engineers.
              </p>
            </div>

            {/* Key facts row */}
            <dl className="mt-10 grid grid-cols-1 gap-6 border-y border-border py-6 sm:grid-cols-3">
              {QUICK_FACTS.map((fact) => (
                <div key={fact.label}>
                  <dt className="text-xs font-semibold uppercase tracking-[0.14em] text-text-muted">
                    {fact.label}
                  </dt>
                  <dd className="mt-1.5 text-sm font-semibold text-text">
                    {fact.value}
                  </dd>
                </div>
              ))}
            </dl>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <Button
                href="https://github.com/zitounidalila20-stack"
                variant="secondary"
                size="medium"
                external
                showExternalIcon
              >
                <GithubIcon className="h-4 w-4" />
                <span>GitHub</span>
              </Button>
              <Button
                href="https://www.linkedin.com/in/dalila-zitouni-378243218"
                variant="outline"
                size="medium"
                external
                showExternalIcon
              >
                <LinkedinIcon className="h-4 w-4" />
                <span>LinkedIn</span>
              </Button>
            </div>
          </div>

          {/* Right structured principles column */}
          <div className="lg:col-span-5 space-y-4">
            {PRINCIPLES.map((item) => (
              <div
                key={item.index}
                className="group rounded-xl border border-border bg-background/85 p-5 transition-colors duration-200 hover:border-border-hover"
              >
                <div className="flex items-start gap-4">
                  <span className="mt-0.5 text-xs font-bold tracking-wider text-accent">
                    {item.index}
                  </span>
                  <div>
                    <h3 className="text-sm font-bold text-text">
                      {item.title}
                    </h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-text-muted">
                      {item.description}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </Container>
    </Section>
  );
}
