import { useState } from 'react';
import { Container } from './layout/Container';
import { Section } from './layout/Section';
import { Button } from './ui/Button';
import {
  ArrowRightIcon,
  GithubIcon,
  GlobeIcon,
  LinkedinIcon,
  MailIcon,
  MapPinIcon,
} from './ui/Icons';
import { CONTACT_INFO } from '../data/contactInfo';
import { CONTACT_EMAIL } from '../data/navLinks';

const CONTACT_ICONS = {
  Email: MailIcon,
  GitHub: GithubIcon,
  LinkedIn: LinkedinIcon,
};

/**
 * Strong closing Contact section with bold headline, direct contact channels,
 * availability details, and a clean mailto-backed message form.
 */
export default function ContactSection() {
  const [formState, setFormState] = useState({ name: '', email: '', message: '' });
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (field) => (event) => {
    setFormState((prev) => ({ ...prev, [field]: event.target.value }));
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    const body = `Name: ${formState.name}\nEmail: ${formState.email}\n\n${formState.message}`;
    window.location.href = `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(
      `Portfolio Inquiry from ${formState.name}`
    )}&body=${encodeURIComponent(body)}`;
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 6000);
  };

  return (
    <Section id="contact" ariaLabelledBy="contact-heading">
      <Container>
        <div className="grid gap-14 lg:grid-cols-12 lg:gap-16 items-start">
          {/* Left closing CTA & direct info */}
          <div className="lg:col-span-6">
            <p className="mb-3 text-xs font-semibold uppercase tracking-[0.18em] text-accent">
              Contact
            </p>
            <h2
              id="contact-heading"
              className="text-3xl font-extrabold tracking-tight text-text sm:text-4xl lg:text-5xl lg:leading-[1.1]"
            >
              Let&apos;s build something great together.
            </h2>
            <p className="mt-5 max-w-[48ch] text-base leading-relaxed text-text-muted sm:text-lg">
              I&apos;m actively open to Full Stack Developer, Frontend Developer,
              and UI/UX opportunities. Reach out directly or send a quick note.
            </p>

            <div className="mt-7 flex flex-wrap items-center gap-6 text-sm text-text-muted">
              <span className="inline-flex items-center gap-2">
                <MapPinIcon className="h-4 w-4 text-accent" />
                Sétif, Algeria
              </span>
              <span className="inline-flex items-center gap-2">
                <GlobeIcon className="h-4 w-4 text-emerald" />
                Available worldwide (Remote)
              </span>
            </div>

            <div className="mt-8">
              <Button
                href={`mailto:${CONTACT_EMAIL}`}
                variant="primary"
                size="large"
              >
                <span>Email Me Directly</span>
                <ArrowRightIcon className="h-4 w-4" />
              </Button>
            </div>

            <div className="mt-10 space-y-3">
              {CONTACT_INFO.map((contact) => {
                const Icon = CONTACT_ICONS[contact.label] || MailIcon;
                const isExternal = contact.href.startsWith('http');
                return (
                  <a
                    key={contact.label}
                    href={contact.href}
                    target={isExternal ? '_blank' : undefined}
                    rel={isExternal ? 'noopener noreferrer' : undefined}
                    className="group flex items-center gap-4 rounded-xl border border-border bg-surface/70 px-4 py-3.5 transition-colors duration-200 hover:border-border-hover hover:bg-surface"
                  >
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-border bg-background text-accent transition-colors group-hover:border-accent/40">
                      <Icon className="h-4.5 w-4.5" />
                    </div>
                    <div className="min-w-0">
                      <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-text-muted">
                        {contact.label}
                      </p>
                      <p className="truncate text-sm font-medium text-text">
                        {contact.value}
                      </p>
                    </div>
                  </a>
                );
              })}
            </div>
          </div>

          {/* Right message form */}
          <div className="lg:col-span-6">
            <div className="rounded-2xl border border-border bg-surface/85 p-6 sm:p-8 lg:p-10">
              <h3 className="text-lg font-bold tracking-tight text-text">
                Send a message
              </h3>
              <p className="mt-1 text-sm text-text-muted">
                Fill out the form below to compose an email directly.
              </p>

              <form onSubmit={handleSubmit} className="mt-6 space-y-4">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-text-muted"
                  >
                    Name
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    placeholder="Your name"
                    value={formState.name}
                    onChange={handleChange('name')}
                    className="w-full rounded-lg border border-border bg-background px-4 py-3 text-sm text-text placeholder:text-text-muted/60 transition-colors focus:border-accent focus:outline-none focus:ring-2 focus:ring-accent/30"
                    required
                  />
                </div>

                <div>
                  <label
                    htmlFor="contact-email"
                    className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-text-muted"
                  >
                    Email
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    placeholder="you@example.com"
                    value={formState.email}
                    onChange={handleChange('email')}
                    className="w-full rounded-lg border border-border bg-background px-4 py-3 text-sm text-text placeholder:text-text-muted/60 transition-colors focus:border-accent focus:outline-none focus:ring-2 focus:ring-accent/30"
                    required
                  />
                </div>

                <div>
                  <label
                    htmlFor="contact-message"
                    className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-text-muted"
                  >
                    Message
                  </label>
                  <textarea
                    id="contact-message"
                    placeholder="Tell me about your project or role..."
                    value={formState.message}
                    onChange={handleChange('message')}
                    rows={5}
                    className="w-full resize-none rounded-lg border border-border bg-background px-4 py-3 text-sm text-text placeholder:text-text-muted/60 transition-colors focus:border-accent focus:outline-none focus:ring-2 focus:ring-accent/30"
                    required
                  />
                </div>

                <div className="pt-2">
                  <Button variant="primary" size="large" type="submit" className="w-full sm:w-auto">
                    <span>{submitted ? 'Opening Mail Client…' : 'Send Message'}</span>
                    <ArrowRightIcon className="h-4 w-4" />
                  </Button>
                </div>
              </form>
            </div>
          </div>
        </div>
      </Container>
    </Section>
  );
}
