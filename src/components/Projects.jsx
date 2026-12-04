import { useMemo, useState } from 'react';
import { Container } from './layout/Container';
import { Section } from './layout/Section';
import { SectionHeading } from './SectionHeading';
import ProjectFilter from './ProjectFilter';
import ProjectGrid from './ProjectGrid';
import ProjectDetails from './ProjectDetails';
import { getProjectsByCategory } from '../data/projects';

/**
 * Projects section featuring dynamic category filtering between
 * Frontend Development implementations and UI/UX Design case studies.
 */
export default function Projects() {
  const [activeFilter, setActiveFilter] = useState('all');
  const [selectedProject, setSelectedProject] = useState(null);

  const filteredProjects = useMemo(
    () => getProjectsByCategory(activeFilter),
    [activeFilter]
  );

  return (
    <Section id="projects" ariaLabelledBy="projects-heading" variant="surface">
      <Container>
        <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <SectionHeading
            id="projects-heading"
            eyebrow="Projects"
            title="Selected work."
            description="Frontend web implementations and UI/UX design case studies crafted with attention to usability and performance."
            className="max-w-lg"
          />

          <div className="self-start shrink-0 lg:self-auto">
            <ProjectFilter activeFilter={activeFilter} onChange={setActiveFilter} />
          </div>
        </div>

        <div className="mt-12" key={activeFilter}>
          <ProjectGrid projects={filteredProjects} onSelect={setSelectedProject} />
        </div>

        {selectedProject && (
          <ProjectDetails
            project={selectedProject}
            onClose={() => setSelectedProject(null)}
          />
        )}
      </Container>
    </Section>
  );
}
