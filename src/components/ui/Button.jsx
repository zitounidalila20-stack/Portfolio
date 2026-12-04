import { ExternalLinkIcon } from './Icons';

/**
 * Reusable button component supporting primary, outline, ghost, and link variants.
 */
export function Button({
  children,
  variant = 'primary',
  size = 'medium',
  href,
  onClick,
  type = 'button',
  className = '',
  disabled = false,
  external = false,
  showExternalIcon = false,
}) {
  const Comp = href ? 'a' : 'button';

  const base =
    'inline-flex items-center justify-center gap-2 rounded-lg font-semibold tracking-tight transition-all duration-200 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-background disabled:opacity-50 disabled:pointer-events-none';

  const variants = {
    primary:
      'bg-accent text-text hover:bg-accent-hover shadow-[0_1px_2px_rgba(0,0,0,0.25),0_0_0_1px_rgba(104,101,245,0.4)] hover:shadow-[0_8px_24px_-6px_rgba(104,101,245,0.45)]',
    outline:
      'border border-accent/60 bg-transparent text-text hover:border-accent hover:bg-accent/10',
    secondary:
      'border border-border bg-surface text-text hover:border-border-hover hover:bg-surface-hover',
    ghost:
      'text-text-muted hover:text-text hover:bg-surface-hover',
    link:
      'text-accent hover:text-accent-hover underline underline-offset-4',
  };

  const sizes = {
    small: 'px-4 py-2 text-xs',
    medium: 'px-5 py-2.5 text-sm',
    large: 'px-6 py-3.5 text-sm sm:text-base',
  };

  return (
    <Comp
      href={href}
      onClick={onClick}
      type={href ? undefined : type}
      disabled={href ? undefined : disabled}
      target={external ? '_blank' : undefined}
      rel={external ? 'noopener noreferrer' : undefined}
      className={`${base} ${variants[variant] || variants.primary} ${sizes[size] || sizes.medium} ${className}`}
    >
      {children}
      {external && showExternalIcon && (
        <ExternalLinkIcon className="w-3.5 h-3.5 opacity-80" aria-hidden="true" />
      )}
    </Comp>
  );
}

export default Button;
