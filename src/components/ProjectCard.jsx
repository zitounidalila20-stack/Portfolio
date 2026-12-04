import { Button } from './ui/Button';
import { TechnologyBadge } from './ui/TechnologyBadge';
import { ArrowRightIcon, ExternalLinkIcon, GithubIcon } from './ui/Icons';

const CATEGORY_LABELS = {
  frontend: 'Frontend Development',
  uiux: 'UI/UX Design',
};

export default function ProjectCard({ project, onSelect }) {
  const isFrontend = project.category === 'frontend';
  const badges = isFrontend ? project.tech : project.tools;

  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-2xl border border-border bg-background/90 transition-all duration-300 hover:border-border-hover hover:shadow-card">
      {/* Preview image button */}
      <button
        type="button"
        onClick={() => onSelect(project)}
        className="relative block aspect-16/10 w-full overflow-hidden border-b border-border bg-surface text-left cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-accent"
        aria-label={`View details for ${project.title}`}
      >
        <img
          src={project.image}
          alt={project.imageAlt}
          className="h-full w-full object-cover object-top transition-transform duration-500 ease-out group-hover:scale-[1.03]"
          loading="eager"
          decoding="async"
        />
        <div
          className="pointer-events-none absolute inset-0 bg-gradient-to-t from-background/50 via-transparent to-transparent"
          aria-hidden="true"
        />
        <span className="absolute top-3.5 left-3.5 rounded-full border border-border bg-background/85 px-3 py-1 text-[11px] font-medium text-text-subtle backdrop-blur-sm">
          {CATEGORY_LABELS[project.category]}
        </span>
        {project.featured && (
          <span className="absolute top-3.5 right-3.5 rounded-full border border-accent/40 bg-background/85 px-2.5 py-1 text-[11px] font-semibold text-accent backdrop-blur-sm">
            Featured
          </span>
        )}
      </button>

      {/* Card body */}
      <div className="flex flex-1 flex-col p-6">
        <p className="text-xs font-semibold uppercase tracking-[0.12em] text-violet">
          {project.subtitle}
        </p>

        <h3 className="mt-2 text-xl font-bold tracking-tight text-text">
          <button
            type="button"
            onClick={() => onSelect(project)}
            className="text-left transition-colors hover:text-accent cursor-pointer focus-visible:outline-none focus-visible:underline"
          >
            {project.title}
          </button>
        </h3>

        <p className="mt-3 text-sm leading-relaxed text-text-muted">
          {project.description}
        </p>

        {badges && badges.length > 0 && (
          <div className="mt-5 mb-5 flex flex-wrap gap-1.5">
            {badges.map((item) => (
              <TechnologyBadge key={item}>{item}</TechnologyBadge>
            ))}
          </div>
        )}

        {/* Footer links */}
        <div className="mt-auto flex flex-wrap items-center gap-2 border-t border-border/60 pt-5">
          {isFrontend && project.links.demo && (
            <Button
              href={project.links.demo}
              variant="primary"
              size="small"
              external
              showExternalIcon
              className="px-3 py-1.5"
            >
              Live Demo
            </Button>
          )}
          {isFrontend && project.links.github && (
            <Button
              href={project.links.github}
              variant="secondary"
              size="small"
              external
              className="px-3 py-1.5"
            >
              <GithubIcon className="h-3.5 w-3.5" />
              <span>GitHub</span>
            </Button>
          )}
          {!isFrontend && project.links.caseStudy && (
            <Button
              href={project.links.caseStudy}
              variant="primary"
              size="small"
              external
              className="px-3 py-1.5"
            >
              <span>Behance Case Study</span>
              <ExternalLinkIcon className="h-3.5 w-3.5" />
            </Button>
          )}
          <Button
            variant="ghost"
            size="small"
            onClick={() => onSelect(project)}
            className="ml-auto px-2.5 py-1.5"
          >
            <span>Details</span>
            <ArrowRightIcon className="h-3.5 w-3.5" />
          </Button>
        </div>
      </div>
    </article>
  );
}
