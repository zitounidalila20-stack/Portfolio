/**
 * Compact badge used to label technologies, frameworks, and design tools.
 */
export function TechnologyBadge({ children, className = '' }) {
  return (
    <span
      className={`inline-flex items-center rounded-md border border-border bg-surface px-2.5 py-1 text-xs font-medium text-text-subtle transition-colors ${className}`}
    >
      {children}
    </span>
  );
}

export default TechnologyBadge;
