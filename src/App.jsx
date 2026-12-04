import { useCallback, useEffect, useState } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Skills from './components/Skills';
import Projects from './components/Projects';
import Services from './components/Services';
import Journey from './components/Journey';
import ContactSection from './components/ContactSection';
import Footer from './components/Footer';

const SECTION_IDS = ['hero', 'about', 'skills', 'projects', 'services', 'journey', 'contact'];

/**
 * Root portfolio layout orchestrating navigation state, smooth section scrolling,
 * and semantic page landmarks.
 */
export default function App() {
  const [activeSection, setActiveSection] = useState('hero');

  const scrollTo = useCallback((id) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }, []);

  useEffect(() => {
    const handleScroll = () => {
      const scrollPosition = window.scrollY + 140;
      let current = 'hero';

      for (const id of SECTION_IDS) {
        const element = document.getElementById(id);
        if (element && element.offsetTop <= scrollPosition) {
          current = id;
        }
      }

      if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 40) {
        current = 'contact';
      }

      setActiveSection(current);
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="relative min-h-screen bg-background text-text antialiased selection:bg-accent selection:text-white">
      <div
        className="pointer-events-none fixed inset-0 z-0 bg-grid-pattern opacity-80"
        aria-hidden="true"
      />
      <div className="relative z-10">
        <Navbar activeSection={activeSection} onLinkClick={scrollTo} />
        <main>
          <Hero
            onViewWork={() => scrollTo('projects')}
            onContact={() => scrollTo('contact')}
          />
          <About />
          <Skills />
          <Projects />
          <Services />
          <Journey />
          <ContactSection />
        </main>
        <Footer />
      </div>
    </div>
  );
}
