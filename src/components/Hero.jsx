import { Container } from './layout/Container';
import { Button } from './ui/Button';
import { ArrowRightIcon } from './ui/Icons';

/**
 * Left-aligned, full-width hero section with subtle architectural grid,
 * availability indicator, oversized display typography, and intentional negative space.
 */
export default function Hero({ onViewWork, onContact }) {
  const handleScrollLink = (event, targetId, callback) => {
    event.preventDefault();
    if (callback) {
      callback();
    } else {
      const element = document.getElementById(targetId);
      if (element) element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section
      id="hero"
      aria-labelledby="hero-heading"
      className="relative flex min-h-screen items-center overflow-hidden pt-24 pb-20 sm:pt-28 sm:pb-24"
    >
      {/* Restrained ambient purple glow */}
      <div
        className="pointer-events-none absolute -top-32 left-[-10%] h-[520px] w-[520px] rounded-full bg-accent/10 blur-[140px]"
        aria-hidden="true"
      />

      <Container className="relative z-10">
        <div className="max-w-3xl">
          {/* Availability badge */}
          <div className="inline-flex items-center gap-2.5 rounded-full border border-border bg-surface/90 px-3.5 py-1.5 text-xs font-medium text-text-subtle">
            <span className="relative flex h-2 w-2" aria-hidden="true">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald opacity-65" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald" />
            </span>
            Open to opportunities
          </div>

          {/* Dominant display name */}
          <h1
            id="hero-heading"
            className="mt-7 font-extrabold tracking-[-0.035em] leading-[1.03] text-text"
            style={{ fontSize: 'clamp(2.85rem, 7.6vw, 5.75rem)' }}
          >
            Zitouni <span className="text-accent">Dalila</span>
          </h1>

          {/* Role heading */}
          <p className="mt-5 text-xl font-semibold tracking-tight text-text-muted sm:text-2xl lg:text-[1.75rem]">
            Full Stack Web Developer
          </p>

          {/* Introduction */}
          <p className="mt-5 max-w-[50ch] text-base leading-[1.7] text-text-muted sm:text-lg">
            I build clean, performant web applications from pixel-perfect
            interfaces to robust backend systems. Based in Algeria, available
            worldwide.
          </p>

          {/* Action buttons */}
          <div className="mt-9 flex flex-wrap items-center gap-4">
            <Button
              href="#contact"
              onClick={(event) => handleScrollLink(event, 'contact', onContact)}
              variant="primary"
              size="large"
            >
              <span>Get In Touch</span>
              <ArrowRightIcon className="h-4 w-4" />
            </Button>

            <Button
              href="#projects"
              onClick={(event) => handleScrollLink(event, 'projects', onViewWork)}
              variant="outline"
              size="large"
            >
              View My Work
            </Button>
          </div>
        </div>
      </Container>
    </section>
  );
}
