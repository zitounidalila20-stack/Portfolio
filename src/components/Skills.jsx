import { useMemo, useState } from 'react';
import { Container } from './layout/Container';
import { Section } from './layout/Section';
import { SectionHeading } from './SectionHeading';
import { SkillCard } from './SkillCard';
import { SKILL_CATEGORIES, getSkillsByCategory } from '../data/skills';

/**
 * Skills section with clean category navigation and dynamic filtering
 * across compact technology cards.
 */
export default function Skills() {
  const [activeCategory, setActiveCategory] = useState('All');

  const visibleSkills = useMemo(
    () => getSkillsByCategory(activeCategory),
    [activeCategory]
  );

  return (
    <Section id="skills" ariaLabelledBy="skills-heading">
      <Container>
        <SectionHeading
          id="skills-heading"
          eyebrow="Skills"
          title="Tools of my trade."
          description="Technologies and design tools I use to take web applications from early wireframes to production."
        />

        <div className="mt-8">
          <div
            role="tablist"
            aria-label="Filter skills by category"
            className="inline-flex flex-wrap gap-1.5 rounded-xl border border-border bg-surface p-1.5"
          >
            {SKILL_CATEGORIES.map((category) => {
              const active = activeCategory === category.key;
              return (
                <button
                  key={category.key}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setActiveCategory(category.key)}
                  className={`rounded-lg px-3.5 py-2 text-xs font-semibold transition-all duration-200 cursor-pointer whitespace-nowrap sm:text-sm ${
                    active
                      ? 'bg-accent text-text shadow-sm'
                      : 'text-text-muted hover:bg-surface-hover hover:text-text'
                  }`}
                >
                  {category.label}
                </button>
              );
            })}
          </div>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-3.5 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
          {visibleSkills.map((skill) => (
            <SkillCard key={skill.name} skill={skill} />
          ))}
        </div>
      </Container>
    </Section>
  );
}
