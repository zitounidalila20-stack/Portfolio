import { useEffect, useRef } from 'react';
import { CloseIcon, ExternalLinkIcon, GithubIcon } from './ui/Icons';
import { Button } from './ui/Button';
import { TechnologyBadge } from './ui/TechnologyBadge';

/**
 * Accessible modal dialog displaying detailed project overview, visual preview,
 * technologies/tools, and external links.
 */
export default function ProjectDetails({ project, onClose }) {
  const closeButtonRef = useRef(null);

  useEffect(() => {
    const onKeyDown = (event) => {
      if (event.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      document.body.style.overflow = '';
    };
  }, [onClose]);

  useEffect(() => {
    if (closeButtonRef.current) closeButtonRef.current.focus();
  }, []);

  if (!project) return null;

  const isFrontend = project.category === 'frontend';
  const typeLabel = isFrontend ? 'Frontend Implementation' : 'UI/UX Case Study';
  const badges = isFrontend ? project.tech : project.tools;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-labelledby="project-modal-title"
    >
      <div
        className="fixed inset-0 bg-black/75 backdrop-blur-sm transition-opacity"
        onClick={onClose}
      />
      <div
        className="relative z-10 w-full max-w-3xl max-h-[88vh] overflow-y-auto rounded-2xl border border-border bg-surface shadow-card"
        onClick={(event) => event.stopPropagation()}
      >
        <button
          ref={closeButtonRef}
          type="button"
          onClick={onClose}
          className="absolute top-4 right-4 z-20 rounded-lg border border-border bg-background/90 p-2 text-text-muted transition-colors hover:border-border-hover hover:text-text cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
          aria-label="Close project details"
        >
          <CloseIcon className="h-4 w-4" />
        </button>

        <div className="p-6 sm:p-8">
          <div className="flex flex-wrap items-center gap-2 pr-10">
            <span className="rounded-full border border-border bg-background px-3 py-1 text-[11px] font-medium text-text-subtle">
              {isFrontend ? 'Frontend Development' : 'UI/UX Design'}
            </span>
            <span className="rounded-full border border-accent/30 bg-accent/10 px-3 py-1 text-[11px] font-semibold text-accent">
              {typeLabel}
            </span>
          </div>

          <h3
            id="project-modal-title"
            className="mt-4 text-2xl font-extrabold tracking-tight text-text sm:text-3xl"
          >
            {project.title}
          </h3>
          {project.subtitle && (
            <p className="mt-1.5 text-sm font-semibold text-violet">
              {project.subtitle}
            </p>
          )}

          <div className="mt-6 aspect-[16/10] w-full overflow-hidden rounded-xl border border-border bg-background">
            <img
              src={project.image}
              alt={project.imageAlt}
              className="h-full w-full object-cover object-top"
              loading="eager"
              decoding="async"
            />
          </div>

          <p className="mt-6 text-base leading-relaxed text-text-muted">
            {project.longDescription || project.description}
          </p>

          {badges && badges.length > 0 && (
            <div className="mt-6 flex flex-wrap gap-2">
              {badges.map((badge) => (
                <TechnologyBadge key={badge}>{badge}</TechnologyBadge>
              ))}
            </div>
          )}

          <div className="mt-8 flex flex-wrap items-center gap-3 border-t border-border pt-6">
            {project.links.demo && (
              <Button variant="primary" size="medium" external showExternalIcon href={project.links.demo}>
                Live Demo
              </Button>
            )}
            {project.links.github && (
              <Button variant="secondary" size="medium" external href={project.links.github}>
                <GithubIcon className="h-4 w-4" />
                <span>View Source</span>
              </Button>
            )}
            {project.links.caseStudy && (
              <Button variant="primary" size="medium" external href={project.links.caseStudy}>
                <span>View on Behance</span>
                <ExternalLinkIcon className="h-4 w-4" />
              </Button>
            )}
            <Button variant="ghost" size="medium" onClick={onClose} className="ml-auto">
              Close
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
