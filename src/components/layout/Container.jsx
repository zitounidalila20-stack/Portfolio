/**
 * Shared centered container used across all sections.
 * Enforces consistent max-width and generous horizontal padding.
 */
export function Container({ children, className = '' }) {
  return (
    <div className={`mx-auto w-full max-w-6xl px-6 sm:px-10 lg:px-12 ${className}`}>
      {children}
    </div>
  );
}

export default Container;
