import { useState, useEffect } from 'react';
import { MenuIcon, CloseIcon } from './ui/Icons';
import { Button } from './ui/Button';
import { Container } from './layout/Container';
import { NAV_LINKS } from '../data/navLinks';

export default function Navbar({ activeSection, onLinkClick }) {
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handleKeyDown = (event) => {
      if (event.key === 'Escape') setMobileOpen(false);
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  const handleNavClick = (event, targetId) => {
    event.preventDefault();
    setMobileOpen(false);
    onLinkClick(targetId);
  };

  return (
    <header className="fixed top-0 left-0 right-0 z-50 border-b border-border/90 bg-background/85 backdrop-blur-md">
      <Container>
        <nav className="flex h-16 items-center justify-between" aria-label="Main navigation">
          <a
            href="#hero"
            onClick={(event) => handleNavClick(event, 'hero')}
            className="inline-flex items-center text-xl font-extrabold tracking-tight text-accent transition-opacity hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent rounded-md px-1"
            aria-label="Zitouni Dalila — Back to top"
          >
            Dalila
          </a>

          <div className="hidden md:flex items-center gap-7 lg:gap-8">
            <ul className="flex items-center gap-7 lg:gap-8">
              {NAV_LINKS.map((link) => {
                const isActive = activeSection === link.key;
                return (
                  <li key={link.key}>
                    <a
                      href={`#${link.key}`}
                      onClick={(event) => handleNavClick(event, link.key)}
                      aria-current={isActive ? 'page' : undefined}
                      className={`text-sm font-medium transition-colors duration-200 ${
                        isActive
                          ? 'text-text'
                          : 'text-text-muted hover:text-text'
                      }`}
                    >
                      {link.label}
                    </a>
                  </li>
                );
              })}
            </ul>

            <Button
              href="#contact"
              onClick={(event) => handleNavClick(event, 'contact')}
              variant="primary"
              size="small"
              className="px-4 py-2 text-[13px]"
            >
              Hire Me
            </Button>
          </div>

          <button
            type="button"
            onClick={() => setMobileOpen((open) => !open)}
            className="md:hidden inline-flex items-center justify-center rounded-lg border border-border bg-surface/60 p-2 text-text transition-colors hover:border-border-hover hover:bg-surface-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <CloseIcon /> : <MenuIcon />}
          </button>
        </nav>
      </Container>

      {mobileOpen && (
        <div className="md:hidden border-b border-border bg-background/95 backdrop-blur-xl">
          <Container>
            <div className="py-4 space-y-1">
              {NAV_LINKS.map((link) => {
                const isActive = activeSection === link.key;
                return (
                  <a
                    key={link.key}
                    href={`#${link.key}`}
                    onClick={(event) => handleNavClick(event, link.key)}
                    aria-current={isActive ? 'page' : undefined}
                    className={`block rounded-lg px-3.5 py-2.5 text-sm font-medium transition-colors ${
                      isActive
                        ? 'bg-accent/15 text-accent'
                        : 'text-text-muted hover:bg-surface hover:text-text'
                    }`}
                  >
                    {link.label}
                  </a>
                );
              })}
              <div className="pt-3">
                <Button
                  href="#contact"
                  onClick={(event) => handleNavClick(event, 'contact')}
                  variant="primary"
                  size="medium"
                  className="w-full"
                >
                  Hire Me
                </Button>
              </div>
            </div>
          </Container>
        </div>
      )}
    </header>
  );
}
