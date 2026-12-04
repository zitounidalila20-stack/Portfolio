export function SectionHeading({
  id,
  eyebrow,
  title,
  description,
  className = '',
}) {
  return (
    <div className={`max-w-2xl ${className}`}>
      {eyebrow && (
        <p className="mb-3 text-xs font-semibold uppercase tracking-[0.18em] text-accent">
          {eyebrow}
        </p>
      )}
      {title && (
        <h2
          id={id}
          className="text-3xl font-extrabold tracking-tight text-text sm:text-4xl lg:text-[2.75rem] lg:leading-[1.12]"
        >
          {title}
        </h2>
      )}
      {description && (
        <p className="mt-4 text-base leading-relaxed text-text-muted sm:text-lg">
          {description}
        </p>
      )}
    </div>
  );
}

export default SectionHeading;
