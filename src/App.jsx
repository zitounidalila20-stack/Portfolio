import { useState, useEffect, useRef } from "react";

const NAV_LINKS = ["About", "Skills", "Projects", "Services", "Journey", "Contact"];

const SKILLS = {
  Frontend: [
    { name: "HTML5", level: 92 },
    { name: "CSS3", level: 90 },
    { name: "JavaScript", level: 85 },
    { name: "React.js", level: 82 },
    { name: "Tailwind CSS", level: 88 },
  ],
  Backend: [
    { name: "Node.js", level: 75 },
    { name: "PHP", level: 78 },
    { name: "REST APIs", level: 80 },
  ],
  Databases: [
    { name: "MySQL", level: 80 },
    { name: "MongoDB", level: 65 },
  ],
  "UI/UX": [
    { name: "Figma", level: 78 },
    { name: "Design Systems", level: 72 },
    { name: "Prototyping", level: 75 },
  ],
  Tools: [
    { name: "Git & GitHub", level: 85 },
    { name: "VS Code", level: 95 },
    { name: "Postman", level: 78 },
  ],
};

const PROJECTS = [
  {
    title: "Flight Reservation System",
    subtitle: "Final Year Graduation Project (PFE)",
    description:
      "A full-stack flight reservation platform enabling users to search routes, book seats, manage reservations, and receive e-tickets. Built with a robust backend API and a responsive, intuitive frontend.",
    tech: ["React.js", "Node.js","Express", "MySQL", "tailwindcss", "REST API"],
    github: "https://github.com/zitounidalila20-stack/ManageAirportReservationSystem",
    demo: "#",
    featured: true,
    color: "#6366F1",
    metrics: ["Real-time seat selection", "Email ticket delivery", "Admin dashboard"],
  },
  {
    title: "Responsive E-Commerce UI",
    subtitle: "Frontend Project",
    description:
      "A pixel-perfect e-commerce storefront with product filtering, cart management, and checkout flow — built with React and Tailwind CSS, fully mobile-optimised.",
    tech: ["React.js", "Tailwind CSS", "JavaScript"],
    github: "https://github.com/zitounidalila20-stack/Clothes-E-SHOPPING-",
    demo: "https://clothes-e-shopping.vercel.app/",
    featured: false,
    color: "#A78BFA",
    
  },
  {
    title: "Breast Cancer Awarness",
    subtitle: "Frontend",
    description: "An informative frontend project designed to raise awareness about breast cancer, its prevention, and early detection through a clear and accessible user interface." ,   tech: ["React.js", "Node.js", "MySQL", "CSS3"],
    github: "https://github.com/zitounidalila20-stack/BreastcancerAwarness",
    demo: "#",
    featured: false,
    color: "#34D399",
    icon: "📋",
  },
];

const SERVICES = [
  {
    
    title: "Frontend Development",
    description:
      "Crafting fast, responsive, pixel-perfect interfaces with React.js and Tailwind CSS. I focus on performance, accessibility, and delightful micro-interactions.",
    skills: ["React.js", "Tailwind CSS", "JavaScript", "HTML5/CSS3"],
    accent: "#6366F1",
  },
  {
    
    title: "Backend Development",
    description:
      "Building scalable server-side logic with Node.js and PHP, designing RESTful APIs, and managing MySQL databases for robust, production-ready applications.",
    skills: ["Node.js", "PHP", "MySQL", "REST APIs"],
    accent: "#A78BFA",
  },
  {
    
    title: "UI/UX Design",
    description:
      "Translating ideas into intuitive user experiences — from wireframes and prototypes in Figma to polished, accessible interfaces that users love to navigate.",
    skills: ["Figma", "Wireframing", "Prototyping", "Design Systems"],
    accent: "#34D399",
  },
];

const JOURNEY = [
  {
    year: "2026",
    type: "edu",
    title: "Bachelor's Degree in Computer Science",
    org: "University of Sétif, Algeria",
    
  },
  {
    year: "2024",
    type: "project",
    title: "PFE — Flight Reservation System",
    org: "Graduation Project",
    detail: "Designed and built a complete full-stack flight booking platform as the capstone project.",
  },
  {
    year: "2023",
    type: "edu",
    title: "React & Node.js Deep Dive",
    org: "Self-directed Learning & Online Courses",
    detail: "Completed advanced courses on modern React patterns, REST API design, and MySQL optimisation.",
  },
  {
    year: "2022",
    type: "edu",
    title: "Web Development Foundations",
    org: "University Coursework",
    detail: "Built strong foundations in HTML, CSS, JavaScript, PHP, and relational databases.",
  },
];

function useInView(threshold = 0.15) {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const obs = new IntersectionObserver(
      ([e]) => { if (e.isIntersecting) { setVisible(true); obs.disconnect(); } },
      { threshold }
    );
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, []);
  return [ref, visible];
}

function AnimSection({ children, className = "", delay = 0 }) {
  const [ref, visible] = useInView();
  return (
    <div
      ref={ref}
      className={className}
      style={{
        opacity: visible ? 1 : 0,
        transform: visible ? "translateY(0)" : "translateY(36px)",
        transition: `opacity 0.7s ease ${delay}ms, transform 0.7s ease ${delay}ms`,
      }}
    >
      {children}
    </div>
  );
}

function SkillBar({ name, level, delay }) {
  const [ref, visible] = useInView(0.1);
  return (
    <div ref={ref} style={{ marginBottom: "14px" }}>
      <div style={{ display: "flex", justifyContent: "space-between", marginBottom: "6px" }}>
        <span style={{ color: "#E2E8F0", fontSize: "14px", fontWeight: 500 }}>{name}</span>
        <span style={{ color: "#6366F1", fontSize: "13px", fontWeight: 600 }}>{level}%</span>
      </div>
      <div style={{ background: "#1E2A44", borderRadius: "99px", height: "6px", overflow: "hidden" }}>
        <div
          style={{
            height: "100%",
            borderRadius: "99px",
            background: "linear-gradient(90deg, #6366F1, #A78BFA)",
            width: visible ? `${level}%` : "0%",
            transition: `width 1.1s cubic-bezier(0.4,0,0.2,1) ${delay}ms`,
          }}
        />
      </div>
    </div>
  );
}

export default function Portfolio() {
  const [activeSection, setActiveSection] = useState("hero");
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeSkillTab, setActiveSkillTab] = useState("Frontend");
  const [formState, setFormState] = useState({ name: "", email: "", message: "" });
  const [cursorOn, setCursorOn] = useState(true);

  useEffect(() => {
    const t = setInterval(() => setCursorOn((p) => !p), 530);
    return () => clearInterval(t);
  }, []);

  useEffect(() => {
    const handleScroll = () => {
      const sections = ["hero", "about", "skills", "projects", "services", "journey", "contact"];
      const current = sections.find((id) => {
        const el = document.getElementById(id);
        if (!el) return false;
        const rect = el.getBoundingClientRect();
        return rect.top <= 100 && rect.bottom >= 100;
      });
      if (current) setActiveSection(current);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollTo = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
    setMenuOpen(false);
  };

  const styles = {
    root: {
      fontFamily: "'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif",
      background: "#060C1A",
      color: "#E2E8F0",
      minHeight: "100vh",
      overflowX: "hidden",
    },
    nav: {
      position: "fixed",
      top: 0,
      left: 0,
      right: 0,
      zIndex: 50,
      padding: "0 clamp(1rem, 5vw, 4rem)",
      height: "64px",
      display: "flex",
      alignItems: "center",
      justifyContent: "space-between",
      background: "rgba(6,12,26,0.85)",
      backdropFilter: "blur(16px)",
      borderBottom: "1px solid rgba(99,102,241,0.12)",
    },
    logo: {
      fontWeight: 800,
      fontSize: "20px",
      color: "#6366F1",
      letterSpacing: "-0.5px",
      cursor: "pointer",
    },
    navLinks: {
      display: "flex",
      gap: "8px",
      listStyle: "none",
      margin: 0,
      padding: 0,
    },
    section: {
      padding: "100px clamp(1rem, 6vw, 6rem) 60px",
      maxWidth: "1200px",
      margin: "0 auto",
    },
    tag: {
      display: "inline-block",
      fontSize: "12px",
      fontWeight: 600,
      letterSpacing: "2px",
      textTransform: "uppercase",
      color: "#6366F1",
      marginBottom: "16px",
    },
    h2: {
      fontSize: "clamp(2rem, 4vw, 3rem)",
      fontWeight: 800,
      color: "#F8FAFC",
      lineHeight: 1.15,
      margin: "0 0 16px",
    },
    pill: {
      display: "inline-block",
      padding: "4px 12px",
      borderRadius: "99px",
      fontSize: "12px",
      fontWeight: 600,
      background: "rgba(99,102,241,0.12)",
      color: "#A78BFA",
      border: "1px solid rgba(99,102,241,0.25)",
    },
    card: {
      background: "rgba(255,255,255,0.03)",
      border: "1px solid rgba(99,102,241,0.15)",
      borderRadius: "20px",
      padding: "28px",
      transition: "border-color 0.3s, transform 0.3s",
    },
    btn: {
      display: "inline-flex",
      alignItems: "center",
      gap: "8px",
      padding: "12px 28px",
      borderRadius: "10px",
      fontWeight: 600,
      fontSize: "15px",
      cursor: "pointer",
      transition: "all 0.25s",
      textDecoration: "none",
    },
    btnPrimary: {
      background: "linear-gradient(135deg, #6366F1, #8B5CF6)",
      color: "#fff",
      border: "none",
    },
    btnOutline: {
      background: "transparent",
      color: "#A78BFA",
      border: "1px solid rgba(99,102,241,0.4)",
    },
    input: {
      width: "100%",
      padding: "14px 18px",
      background: "rgba(255,255,255,0.04)",
      border: "1px solid rgba(99,102,241,0.2)",
      borderRadius: "12px",
      color: "#E2E8F0",
      fontSize: "15px",
      outline: "none",
      boxSizing: "border-box",
      transition: "border-color 0.25s",
    },
  };

  return (
    <div style={styles.root}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800;900&display=swap');
        * { box-sizing: border-box; margin: 0; padding: 0; }
        html { scroll-behavior: smooth; }
        ::selection { background: rgba(99,102,241,0.3); }
        ::-webkit-scrollbar { width: 5px; }
        ::-webkit-scrollbar-track { background: #060C1A; }
        ::-webkit-scrollbar-thumb { background: #6366F1; border-radius: 99px; }
        .nav-link { background: none; border: none; cursor: pointer; padding: 8px 14px; border-radius: 8px; font-size: 14px; font-weight: 500; font-family: inherit; transition: all 0.2s; }
        .nav-link:hover { background: rgba(99,102,241,0.12); color: #A78BFA !important; }
        .card-hover:hover { border-color: rgba(99,102,241,0.45) !important; transform: translateY(-4px); }
        .btn-primary-hover:hover { opacity: 0.88; transform: translateY(-2px); box-shadow: 0 12px 32px rgba(99,102,241,0.35); }
        .btn-outline-hover:hover { background: rgba(99,102,241,0.1); border-color: rgba(99,102,241,0.6) !important; }
        .skill-tab { padding: 8px 18px; border-radius: 8px; font-size: 14px; font-weight: 500; font-family: inherit; cursor: pointer; transition: all 0.22s; border: 1px solid transparent; }
        .skill-tab:hover { background: rgba(99,102,241,0.1); }
        .timeline-dot::before { content: ''; position: absolute; left: -37px; top: 4px; width: 14px; height: 14px; border-radius: 50%; background: #6366F1; border: 3px solid #0A0F1E; box-shadow: 0 0 0 2px rgba(99,102,241,0.4); }
        .glow-dot { animation: pulseDot 2.4s infinite; }
        @keyframes pulseDot { 0%,100% { box-shadow: 0 0 0 0 rgba(99,102,241,0.5); } 50% { box-shadow: 0 0 0 8px rgba(99,102,241,0); } }
        input:focus, textarea:focus { border-color: rgba(99,102,241,0.6) !important; }
        @media(max-width:768px) {
          .desktop-nav { display: none !important; }
          .mobile-menu-btn { display: flex !important; }
        }
        @media(min-width:769px) { .mobile-nav { display: none !important; } }
        @media(prefers-reduced-motion: reduce) { * { transition: none !important; animation: none !important; } }
      `}</style>

      {/* NAV */}
      <nav style={styles.nav} aria-label="Main navigation">
        <span style={styles.logo} onClick={() => scrollTo("hero")}>DZ.</span>
        <ul className="desktop-nav" style={styles.navLinks}>
          {NAV_LINKS.map((l) => (
            <li key={l}>
              <button
                className="nav-link"
                style={{ color: activeSection === l.toLowerCase() ? "#A78BFA" : "#94A3B8" }}
                onClick={() => scrollTo(l.toLowerCase())}
              >
                {l}
              </button>
            </li>
          ))}
          <li>
            <a
              href="mailto:dalilazitounix8@gmail.com"
              style={{ ...styles.btn, ...styles.btnPrimary, padding: "9px 20px", fontSize: "13px" }}
              className="btn-primary-hover"
            >
              Hire Me
            </a>
          </li>
        </ul>
        <button
          className="mobile-menu-btn"
          style={{ display: "none", background: "none", border: "none", color: "#E2E8F0", fontSize: "24px", cursor: "pointer", alignItems: "center" }}
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle menu"
        >
          {menuOpen ? "✕" : "☰"}
        </button>
      </nav>

      {/* MOBILE NAV */}
      {menuOpen && (
        <div
          className="mobile-nav"
          style={{
            position: "fixed", top: "64px", left: 0, right: 0, zIndex: 49,
            background: "rgba(6,12,26,0.97)", backdropFilter: "blur(16px)",
            borderBottom: "1px solid rgba(99,102,241,0.15)", padding: "16px 24px 24px",
          }}
        >
          {NAV_LINKS.map((l) => (
            <button
              key={l}
              className="nav-link"
              style={{ display: "block", width: "100%", textAlign: "left", color: "#94A3B8", padding: "12px 8px" }}
              onClick={() => scrollTo(l.toLowerCase())}
            >
              {l}
            </button>
          ))}
        </div>
      )}

      {/* HERO */}
      <section
        id="hero"
        style={{
          minHeight: "100vh",
          display: "flex",
          alignItems: "center",
          padding: "80px clamp(1rem,6vw,6rem) 0",
          position: "relative",
          overflow: "hidden",
        }}
      >
        {/* background grid */}
        <div style={{
          position: "absolute", inset: 0, zIndex: 0,
          backgroundImage: "radial-gradient(circle at 20% 50%, rgba(99,102,241,0.08) 0%, transparent 50%), radial-gradient(circle at 80% 20%, rgba(167,139,250,0.06) 0%, transparent 45%)",
          backgroundSize: "100% 100%",
        }} aria-hidden="true" />
        <div style={{
          position: "absolute", inset: 0, zIndex: 0,
          backgroundImage: "linear-gradient(rgba(99,102,241,0.04) 1px, transparent 1px), linear-gradient(90deg, rgba(99,102,241,0.04) 1px, transparent 1px)",
          backgroundSize: "60px 60px",
        }} aria-hidden="true" />

        <div style={{ position: "relative", zIndex: 1, maxWidth: "1200px", margin: "0 auto", width: "100%" }}>
          <AnimSection delay={0}>
            <div style={{ display: "inline-flex", alignItems: "center", gap: "10px", background: "rgba(99,102,241,0.1)", border: "1px solid rgba(99,102,241,0.25)", borderRadius: "99px", padding: "6px 16px 6px 10px", marginBottom: "28px" }}>
              <span style={{ width: "8px", height: "8px", borderRadius: "50%", background: "#34D399", display: "inline-block" }} className="glow-dot" />
              <span style={{ fontSize: "13px", color: "#A78BFA", fontWeight: 500 }}>Open to opportunities</span>
            </div>
          </AnimSection>

          <AnimSection delay={100}>
            <h1 style={{ fontSize: "clamp(2.8rem, 7vw, 5.5rem)", fontWeight: 900, lineHeight: 1.06, color: "#F8FAFC", letterSpacing: "-1.5px", marginBottom: "12px" }}>
              Zitouni{" "}
              <span style={{ color: "#6366F1", display: "inline-block" }}>Dalila</span>
            </h1>
            <p style={{ fontSize: "clamp(1.3rem, 3vw, 2rem)", fontWeight: 700, color: "#475569", marginBottom: "24px", letterSpacing: "-0.5px" }}>
              Full Stack Web Developer
              <span style={{ color: "#6366F1", opacity: cursorOn ? 1 : 0, transition: "opacity 0.1s", marginLeft: "4px" }}>|</span>
            </p>
          </AnimSection>

          <AnimSection delay={200}>
            <p style={{ fontSize: "clamp(1rem, 2vw, 1.2rem)", color: "#64748B", maxWidth: "560px", lineHeight: 1.75, marginBottom: "40px" }}>
              I build clean, performant web applications from pixel-perfect interfaces to robust backend systems. Based in Algeria, available worldwide.
            </p>
          </AnimSection>

          <AnimSection delay={300}>
            <div style={{ display: "flex", flexWrap: "wrap", gap: "14px", marginBottom: "56px" }}>
              <a
                href="mailto:dalilazitounix8@gmail.com"
                style={{ ...styles.btn, ...styles.btnPrimary }}
                className="btn-primary-hover"
              >
                Get In Touch →
              </a>
              <button
                style={{ ...styles.btn, ...styles.btnOutline }}
                className="btn-outline-hover"
                onClick={() => scrollTo("projects")}
              >
                View My Work
              </button>
            </div>
          </AnimSection>

          <AnimSection delay={400}>
            <div style={{ display: "flex", flexWrap: "wrap", gap: "28px", paddingTop: "32px", borderTop: "1px solid rgba(99,102,241,0.12)" }}>
              {[
                { label: "Projects Built", value: "10+" },
                { label: "Technologies", value: "12+" },
                { label: "Years Learning", value: "3+" },
              ].map((s) => (
                <div key={s.label}>
                  <p style={{ fontSize: "clamp(1.6rem, 3vw, 2.2rem)", fontWeight: 900, color: "#F8FAFC", lineHeight: 1 }}>{s.value}</p>
                  <p style={{ fontSize: "13px", color: "#475569", marginTop: "4px" }}>{s.label}</p>
                </div>
              ))}
            </div>
          </AnimSection>
        </div>
      </section>

      {/* ABOUT */}
      <section id="about" style={{ ...styles.section, paddingTop: "120px" }}>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))", gap: "60px", alignItems: "center" }}>
          <AnimSection>
            <span style={styles.tag}>// about me</span>
            <h2 style={styles.h2}>Passionate builder, curious by nature.</h2>
            <p style={{ color: "#64748B", lineHeight: 1.8, marginBottom: "20px", fontSize: "16px" }}>
              I'm a junior Full Stack Web Developer with a strong foundation in both frontend and backend development. I graduated with a degree in Computer Science from the University of Sétif and built my capstone project — a complete flight reservation system — from the ground up.
            </p>
            <p style={{ color: "#64748B", lineHeight: 1.8, marginBottom: "32px", fontSize: "16px" }}>
              My goal is to join a team where I can grow quickly, contribute meaningful code, and keep pushing my craft forward. I care about clean architecture, thoughtful UI, and writing code that lasts.
            </p>
            <div style={{ display: "flex", gap: "16px" }}>
              <a href="https://github.com/zitounidalila20-stack" target="_blank" rel="noopener noreferrer" style={{ ...styles.btn, ...styles.btnOutline, padding: "10px 20px", fontSize: "14px" }} className="btn-outline-hover">GitHub</a>
              <a href="https://www.linkedin.com/in/dalila-zitouni-378243218" target="_blank" rel="noopener noreferrer" style={{ ...styles.btn, ...styles.btnPrimary, padding: "10px 20px", fontSize: "14px" }} className="btn-primary-hover">LinkedIn</a>
            </div>
          </AnimSection>

          <AnimSection delay={150}>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "16px" }}>
              {[
                { label: "Fast Learner", desc: "Picks up new technologies quickly and applies them to real projects" },
                { label: "Detail-Oriented", desc: "Every pixel and every line of code matters" },
                {  label: "Team Player", desc: "Collaborative, communicative, and reliable" },
                {  label: "Growth Mindset", desc: "Always learning, always improving" },
              ].map((t, i) => (
                <div key={t.label} style={{ ...styles.card, padding: "20px" }} className="card-hover">
                  <div style={{ fontSize: "24px", marginBottom: "10px" }}>{t.icon}</div>
                  <p style={{ fontWeight: 700, color: "#F8FAFC", fontSize: "14px", marginBottom: "6px" }}>{t.label}</p>
                  <p style={{ color: "#475569", fontSize: "13px", lineHeight: 1.6 }}>{t.desc}</p>
                </div>
              ))}
            </div>
          </AnimSection>
        </div>
      </section>

      {/* SKILLS */}
      <section id="skills" style={{ ...styles.section }}>
        <AnimSection>
          <span style={styles.tag}>// skills</span>
          <h2 style={styles.h2}>Tools of my trade.</h2>
        </AnimSection>

        <AnimSection delay={100}>
          <div style={{ display: "flex", flexWrap: "wrap", gap: "8px", marginBottom: "36px" }}>
            {Object.keys(SKILLS).map((tab) => (
              <button
                key={tab}
                className="skill-tab"
                style={{
                  background: activeSkillTab === tab ? "rgba(99,102,241,0.2)" : "transparent",
                  color: activeSkillTab === tab ? "#A78BFA" : "#64748B",
                  border: activeSkillTab === tab ? "1px solid rgba(99,102,241,0.4)" : "1px solid rgba(99,102,241,0.1)",
                  fontFamily: "inherit",
                }}
                onClick={() => setActiveSkillTab(tab)}
              >
                {tab}
              </button>
            ))}
          </div>
        </AnimSection>

        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))", gap: "32px" }}>
          <AnimSection delay={150}>
            <div style={styles.card}>
              <h3 style={{ color: "#A78BFA", fontSize: "15px", fontWeight: 700, marginBottom: "24px", letterSpacing: "1px", textTransform: "uppercase" }}>
                {activeSkillTab}
              </h3>
              {SKILLS[activeSkillTab].map((s, i) => (
                <SkillBar key={s.name} name={s.name} level={s.level} delay={i * 80} />
              ))}
            </div>
          </AnimSection>

          <AnimSection delay={200}>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "12px" }}>
              {Object.entries(SKILLS).flatMap(([cat, arr]) => arr).slice(0, 12).map((s) => (
                <div key={s.name} style={{ background: "rgba(99,102,241,0.06)", border: "1px solid rgba(99,102,241,0.12)", borderRadius: "10px", padding: "12px 14px", display: "flex", alignItems: "center", justifyContent: "space-between" }}>
                  <span style={{ color: "#CBD5E1", fontSize: "13px", fontWeight: 500 }}>{s.name}</span>
                  <span style={{ fontSize: "11px", color: "#6366F1", fontWeight: 700 }}>{s.level}%</span>
                </div>
              ))}
            </div>
          </AnimSection>
        </div>
      </section>

      {/* PROJECTS */}
      <section id="projects" style={styles.section}>
        <AnimSection>
          <span style={styles.tag}>// projects</span>
          <h2 style={styles.h2}>Things I've built.</h2>
          <p style={{ color: "#64748B", maxWidth: "540px", marginBottom: "48px", lineHeight: 1.75 }}>
            A selection of projects showcasing my full-stack capabilities — from concept and design through to deployment.
          </p>
        </AnimSection>

        {/* Featured project */}
        <AnimSection delay={100}>
          <div style={{
            background: "linear-gradient(135deg, rgba(99,102,241,0.1) 0%, rgba(6,12,26,0.8) 60%)",
            border: "1px solid rgba(99,102,241,0.3)",
            borderRadius: "24px",
            padding: "clamp(24px, 4vw, 48px)",
            marginBottom: "28px",
            position: "relative",
            overflow: "hidden",
          }}>
            <div style={{ position: "absolute", top: "20px", right: "24px" }}>
              <span style={{ ...styles.pill, background: "rgba(99,102,241,0.2)", color: "#A78BFA", border: "1px solid rgba(99,102,241,0.4)" }}>⭐ Featured PFE Project</span>
            </div>
            <div style={{ fontSize: "56px", marginBottom: "20px", lineHeight: 1 }}>✈</div>
            <h3 style={{ fontSize: "clamp(1.5rem, 3vw, 2rem)", fontWeight: 800, color: "#F8FAFC", marginBottom: "8px" }}>
              {PROJECTS[0].title}
            </h3>
            <p style={{ color: "#A78BFA", fontWeight: 600, marginBottom: "16px", fontSize: "14px" }}>{PROJECTS[0].subtitle}</p>
            <p style={{ color: "#64748B", lineHeight: 1.8, maxWidth: "640px", marginBottom: "24px" }}>{PROJECTS[0].description}</p>
            <div style={{ display: "flex", flexWrap: "wrap", gap: "8px", marginBottom: "24px" }}>
              {PROJECTS[0].metrics?.map((m) => (
                <span key={m} style={{ padding: "5px 12px", background: "rgba(52,211,153,0.1)", border: "1px solid rgba(52,211,153,0.2)", borderRadius: "99px", fontSize: "12px", color: "#34D399", fontWeight: 500 }}>✓ {m}</span>
              ))}
            </div>
            <div style={{ display: "flex", flexWrap: "wrap", gap: "8px", marginBottom: "28px" }}>
              {PROJECTS[0].tech.map((t) => <span key={t} style={styles.pill}>{t}</span>)}
            </div>
            <div style={{ display: "flex", gap: "12px", flexWrap: "wrap" }}>
              <a href={PROJECTS[0].github} target="_blank" rel="noopener noreferrer" style={{ ...styles.btn, ...styles.btnPrimary }} className="btn-primary-hover">View on GitHub →</a>
              <a href={PROJECTS[0].demo} style={{ ...styles.btn, ...styles.btnOutline }} className="btn-outline-hover">Live Demo</a>
            </div>
          </div>
        </AnimSection>

        {/* Other projects */}
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))", gap: "20px" }}>
          {PROJECTS.slice(1).map((p, i) => (
            <AnimSection key={p.title} delay={i * 100}>
              <div style={{ ...styles.card, height: "100%", display: "flex", flexDirection: "column" }} className="card-hover">
                <div style={{ fontSize: "32px", marginBottom: "16px" }}>{p.icon}</div>
                <h3 style={{ color: "#F8FAFC", fontWeight: 700, marginBottom: "6px", fontSize: "18px" }}>{p.title}</h3>
                <p style={{ color: p.color, fontSize: "12px", fontWeight: 600, marginBottom: "12px" }}>{p.subtitle}</p>
                <p style={{ color: "#64748B", lineHeight: 1.7, fontSize: "14px", flex: 1, marginBottom: "20px" }}>{p.description}</p>
                <div style={{ display: "flex", flexWrap: "wrap", gap: "6px", marginBottom: "20px" }}>
                  {p.tech.map((t) => <span key={t} style={{ ...styles.pill, fontSize: "11px", padding: "3px 10px" }}>{t}</span>)}
                </div>
                <div style={{ display: "flex", gap: "10px" }}>
                  <a href={p.github} target="_blank" rel="noopener noreferrer" style={{ ...styles.btn, ...styles.btnOutline, padding: "8px 16px", fontSize: "13px" }} className="btn-outline-hover">GitHub</a>
                  <a href={p.demo} style={{ ...styles.btn, ...styles.btnPrimary, padding: "8px 16px", fontSize: "13px" }} className="btn-primary-hover">Demo</a>
                </div>
              </div>
            </AnimSection>
          ))}
        </div>
      </section>

      {/* SERVICES */}
      <section id="services" style={styles.section}>
        <AnimSection>
          <span style={styles.tag}>// services</span>
          <h2 style={styles.h2}>What I can do for you.</h2>
        </AnimSection>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))", gap: "24px", marginTop: "40px" }}>
          {SERVICES.map((s, i) => (
            <AnimSection key={s.title} delay={i * 120}>
              <div style={{
                ...styles.card,
                borderLeft: `3px solid ${s.accent}`,
                borderRadius: "20px",
                height: "100%",
              }} className="card-hover">
                <div style={{ fontSize: "36px", marginBottom: "16px" }}>{s.icon}</div>
                <h3 style={{ color: "#F8FAFC", fontWeight: 700, fontSize: "20px", marginBottom: "12px" }}>{s.title}</h3>
                <p style={{ color: "#64748B", lineHeight: 1.75, marginBottom: "20px", fontSize: "15px" }}>{s.description}</p>
                <div style={{ display: "flex", flexWrap: "wrap", gap: "8px" }}>
                  {s.skills.map((sk) => (
                    <span key={sk} style={{ ...styles.pill, borderColor: `${s.accent}40`, color: s.accent }}>{sk}</span>
                  ))}
                </div>
              </div>
            </AnimSection>
          ))}
        </div>
      </section>



      {/* CONTACT */}
      <section id="contact" style={styles.section}>
        <AnimSection>
          <span style={styles.tag}>// contact</span>
          <h2 style={styles.h2}>Let's work together.</h2>
          <p style={{ color: "#64748B", maxWidth: "520px", lineHeight: 1.75, marginBottom: "48px" }}>
            I'm actively looking for junior developer roles. Whether you have a project in mind or just want to connect — I'd love to hear from you.
          </p>
        </AnimSection>

        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))", gap: "40px" }}>
          <AnimSection delay={100}>
            <div style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
              {[
                { icon: "✉", label: "Email", value: "dalilazitounix8@gmail.com", href: "mailto:dalilazitounix8@gmail.com" },
                { icon: "🐙", label: "GitHub", value: "github.com/zitounidalila20-stack", href: "https://github.com/zitounidalila20-stack" },
                { icon: "💼", label: "LinkedIn", value: "linkedin.com/in/dalila-zitouni", href: "https://www.linkedin.com/in/dalila-zitouni-378243218" },
              ].map((c) => (
                <a key={c.label} href={c.href} target="_blank" rel="noopener noreferrer" style={{ ...styles.card, display: "flex", alignItems: "center", gap: "16px", textDecoration: "none" }} className="card-hover">
                  <span style={{ fontSize: "28px" }}>{c.icon}</span>
                  <div>
                    <p style={{ color: "#475569", fontSize: "12px", fontWeight: 600, textTransform: "uppercase", letterSpacing: "1px", marginBottom: "2px" }}>{c.label}</p>
                    <p style={{ color: "#A78BFA", fontSize: "14px", fontWeight: 500 }}>{c.value}</p>
                  </div>
                </a>
              ))}
            </div>
          </AnimSection>

          <AnimSection delay={200}>
            <div style={styles.card}>
              <div style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
                <input
                  type="text"
                  placeholder="Your name"
                  value={formState.name}
                  onChange={(e) => setFormState({ ...formState, name: e.target.value })}
                  style={styles.input}
                  aria-label="Your name"
                />
                <input
                  type="email"
                  placeholder="Your email"
                  value={formState.email}
                  onChange={(e) => setFormState({ ...formState, email: e.target.value })}
                  style={styles.input}
                  aria-label="Your email"
                />
                <textarea
                  placeholder="Tell me about your project or opportunity..."
                  value={formState.message}
                  onChange={(e) => setFormState({ ...formState, message: e.target.value })}
                  rows={5}
                  style={{ ...styles.input, resize: "vertical", fontFamily: "inherit" }}
                  aria-label="Your message"
                />
                <a
                  href={`mailto:dalilazitounix8@gmail.com?subject=Hello Dalila!&body=${encodeURIComponent(`Name: ${formState.name}\nEmail: ${formState.email}\n\n${formState.message}`)}`}
                  style={{ ...styles.btn, ...styles.btnPrimary, justifyContent: "center", textDecoration: "none" }}
                  className="btn-primary-hover"
                >
                  Send Message →
                </a>
              </div>
            </div>
          </AnimSection>
        </div>
      </section>

      {/* FOOTER */}
      <footer style={{ padding: "40px clamp(1rem,6vw,6rem)", borderTop: "1px solid rgba(99,102,241,0.12)", display: "flex", flexWrap: "wrap", justifyContent: "space-between", alignItems: "center", gap: "16px", maxWidth: "1200px", margin: "0 auto" }}>
        <span style={{ color: "#1E2A44", fontSize: "22px", fontWeight: 900 }}>DZ.</span>
        <p style={{ color: "#334155", fontSize: "13px" }}>© {new Date().getFullYear()} Zitouni Dalila — Built with React & Tailwind</p>
        <div style={{ display: "flex", gap: "16px" }}>
          {[
            { label: "GitHub", href: "https://github.com/zitounidalila20-stack" },
            { label: "LinkedIn", href: "https://www.linkedin.com/in/dalila-zitouni-378243218" },
            { label: "Email", href: "mailto:dalilazitounix8@gmail.com" },
          ].map((l) => (
            <a key={l.label} href={l.href} target="_blank" rel="noopener noreferrer" style={{ color: "#334155", fontSize: "13px", textDecoration: "none", transition: "color 0.2s" }}
              onMouseOver={(e) => e.currentTarget.style.color = "#6366F1"}
              onMouseOut={(e) => e.currentTarget.style.color = "#334155"}
            >{l.label}</a>
          ))}
        </div>
      </footer>
    </div>
  );
}
