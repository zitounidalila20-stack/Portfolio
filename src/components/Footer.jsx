import { Container } from './layout/Container';
import { SOCIALS } from '../data/socials';

/**
 * Minimal site footer with purple DZ. wordmark, copyright, and external links.
 */
export default function Footer() {
  return (
    <footer className="border-t border-border bg-surface/65 py-8">
      <Container className="flex flex-col items-center justify-between gap-4 sm:flex-row">
        <a
          href="#hero"
          className="text-lg font-extrabold tracking-tight text-accent"
          aria-label="Back to top"
        >
          DZ.
        </a>

        <p className="text-xs text-text-muted text-center">
          © {new Date().getFullYear()} Zitouni Dalila. Crafted with React &amp; Tailwind CSS.
        </p>

        <div className="flex items-center gap-6">
          {SOCIALS.map((social) => {
            const isExternal = social.href.startsWith('http');
            return (
              <a
                key={social.label}
                href={social.href}
                target={isExternal ? '_blank' : undefined}
                rel={isExternal ? 'noopener noreferrer' : undefined}
                className="text-xs font-medium text-text-muted transition-colors hover:text-text"
              >
                {social.label}
              </a>
            );
          })}
        </div>
      </Container>
    </footer>
  );
}
