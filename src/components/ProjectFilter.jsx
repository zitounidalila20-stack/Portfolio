import { PROJECT_CATEGORIES } from '../data/projects';

/**
 * Segmented filter control to dynamically switch between Frontend Development,
 * UI/UX Design, and All Work.
 */
export default function ProjectFilter({ activeFilter, onChange }) {
  return (
    <div
      role="tablist"
      aria-label="Filter projects by category"
      className="inline-flex flex-wrap sm:flex-nowrap gap-1.5 rounded-xl border border-border bg-surface p-1.5"
    >
      {PROJECT_CATEGORIES.map((category) => {
        const active = activeFilter === category.key;
        return (
          <button
            key={category.key}
            type="button"
            role="tab"
            aria-selected={active}
            onClick={() => onChange(category.key)}
            className={`rounded-lg px-4 py-2 text-xs font-semibold whitespace-nowrap transition-all duration-200 cursor-pointer sm:text-sm ${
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
  );
}
