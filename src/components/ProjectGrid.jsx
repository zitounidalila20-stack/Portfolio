import ProjectCard from './ProjectCard';

/**
 * Responsive grid of project cards.
 */
export default function ProjectGrid({ projects, onSelect }) {
  if (projects.length === 0) {
    return (
      <div className="rounded-2xl border border-border bg-surface p-16 text-center">
        <p className="text-sm text-text-muted">No projects in this category yet.</p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3 lg:gap-7">
      {projects.map((project) => (
        <ProjectCard key={project.id} project={project} onSelect={onSelect} />
      ))}
    </div>
  );
}
