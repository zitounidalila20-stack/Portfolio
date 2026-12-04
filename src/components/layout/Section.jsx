/**
 * Shared section wrapper providing consistent vertical rhythm,
 * subtle background surface options, and border dividers.
 */
export function Section({
  id,
  children,
  className = '',
  variant = 'default',
  ariaLabelledBy,
}) {
  const bgClass =
    variant === 'surface'
      ? 'bg-surface/65 border-y border-border/70'
      : 'bg-transparent';

  return (
    <section
      id={id}
      aria-labelledby={ariaLabelledBy}
      className={`relative py-20 sm:py-24 lg:py-32 ${bgClass} ${className}`}
    >
      {children}
    </section>
  );
}

export default Section;
