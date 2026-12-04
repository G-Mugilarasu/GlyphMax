import React, { useEffect, useState } from 'react';
import {
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  ClipboardList,
  Clock3,
  Code2,
  Compass,
  Layers,
  Menu,
  Moon,
  Sparkles,
  Sun,
  X,
} from 'lucide-react';
import { DOMAINS_AND_STACKS, PLANNED_PROJECTS, SITE_CONFIG } from './config/siteConfig';

const DELIVERY_STEPS = [
  { num: '01', title: 'We Listen First', detail: 'Tell us your idea, business goal, or deadline in plain words.' },
  { num: '02', title: 'Clear Roadmap', detail: 'You get an honest timeline and fixed pricing with zero guesswork.' },
  { num: '03', title: 'Build in the Open', detail: 'See regular working previews as we shape and test your product.' },
  { num: '04', title: 'Launch & Care', detail: 'Smooth handover, clear walkthroughs, and ongoing support.' },
];

export default function App() {
  const [theme, setTheme] = useState(() => {
    try {
      return localStorage.getItem('glyphmax-theme') || 'light';
    } catch {
      return 'light';
    }
  });
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    try {
      localStorage.setItem('glyphmax-theme', theme);
    } catch {
      // ignore storage errors
    }
  }, [theme]);

  useEffect(() => {
    const onScroll = () => {
      const doc = document.documentElement;
      const total = doc.scrollHeight - doc.clientHeight;
      if (total > 0) {
        setScrollProgress(Math.min(100, Math.max(0, (window.scrollY / total) * 100)));
      }
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const targets = document.querySelectorAll('.reveal');
    if (!('IntersectionObserver' in window)) {
      targets.forEach((el) => el.classList.add('in-view'));
      return undefined;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('in-view');
          }
        });
      },
      { threshold: 0.08 }
    );

    targets.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  const toggleTheme = () => {
    setTheme((prev) => (prev === 'light' ? 'dark' : 'light'));
  };

  return (
    <div>
      {/* Top Navigation with Live Scroll Progress Bar */}
      <header className="topbar">
        <div className="scroll-progress-bar" style={{ width: `${scrollProgress}%` }} aria-hidden="true" />
        <div className="container topbar-inner">
          <a href="#home" className="brand">
            <div className="brand-mark">G</div>
            <div className="brand-text">
              <strong>{SITE_CONFIG.studioName}</strong>
              <span>{SITE_CONFIG.tagline}</span>
            </div>
          </a>

          <nav className="nav-links" aria-label="Primary Navigation">
            <a href="#home" className="nav-link">Home</a>
            <a href="#domains" className="nav-link">What We Build</a>
            <a href="#projects" className="nav-link">Projects</a>
          </nav>

          <div className="topbar-actions">
            <button
              type="button"
              className="theme-round-btn"
              onClick={toggleTheme}
              aria-label={theme === 'light' ? 'Switch to dark theme' : 'Switch to light theme'}
              title={theme === 'light' ? 'Switch to Dark Mode' : 'Switch to Light Mode'}
            >
              {theme === 'light' ? <Moon size={18} /> : <Sun size={18} />}
            </button>

            <button
              type="button"
              className="mobile-menu-btn"
              onClick={() => setMobileMenuOpen((o) => !o)}
              aria-label="Toggle navigation menu"
            >
              {mobileMenuOpen ? <X size={18} /> : <Menu size={18} />}
            </button>
          </div>
        </div>

        {mobileMenuOpen && (
          <nav className="mobile-drawer" aria-label="Mobile Navigation">
            <a href="#home" className="nav-link" onClick={() => setMobileMenuOpen(false)}>Home</a>
            <a href="#domains" className="nav-link" onClick={() => setMobileMenuOpen(false)}>What We Build</a>
            <a href="#projects" className="nav-link" onClick={() => setMobileMenuOpen(false)}>Projects</a>
          </nav>
        )}
      </header>

      {/* Section 1: Home Page */}
      <section id="home" className="hero full-screen-section">
        <div className="hero-ambient-orb hero-orb-one" aria-hidden="true" />
        <div className="hero-ambient-orb hero-orb-two" aria-hidden="true" />

        <div className="container hero-grid">
          <div className="hero-animate-in">
            <div className="eyebrow">
              <Sparkles size={13} /> {SITE_CONFIG.studioName} &middot; Built for Real-World Clients
            </div>
            <h1>
              We build reliable software for{' '}
              <span className="hero-highlight">growing businesses</span> &amp; guide student innovators.
            </h1>
            <p className="hero-lead">{SITE_CONFIG.teamSummary}</p>
            <div className="hero-cta-row">
              <a href="#domains" className="btn btn-dark">
                <Layers size={16} /> See What We Build
              </a>
              <a
                href={SITE_CONFIG.googleFormUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-primary btn-shimmer"
              >
                <ClipboardList size={16} /> Tell Us About Your Project <ArrowUpRight size={16} />
              </a>
            </div>
          </div>

          <aside className="org-showcase-card hero-animate-in-delay">
            <div className="org-showcase-head">
              <span style={{ display: 'inline-flex', alignItems: 'center', gap: 8 }}>
                <span className="pulse-dot" />
                HOW WE WORK TOGETHER
              </span>
              <span className="mono">SIMPLE &amp; CLEAR</span>
            </div>

            <div className="workflow-steps">
              {DELIVERY_STEPS.map((step, i) => (
                <div
                  key={step.num}
                  className="workflow-step-card"
                  style={{ animationDelay: `${0.18 + i * 0.08}s` }}
                >
                  <div className="workflow-step-num">STEP {step.num}</div>
                  <strong>{step.title}</strong>
                  <span>{step.detail}</span>
                </div>
              ))}
            </div>

            <div className="org-pillars">
              <span className="pillar-pill">
                <CheckCircle2 size={13} color="#0d9488" /> Client-First Delivery
              </span>
              <span className="pillar-pill">
                <CheckCircle2 size={13} color="#0d9488" /> Honest Fixed Pricing
              </span>
              <span className="pillar-pill">
                <CheckCircle2 size={13} color="#0d9488" /> Student Mentorship Included
              </span>
            </div>
          </aside>
        </div>
      </section>

      {/* Section 2: Domains & Services */}
      <section id="domains" className="section full-screen-section">
        <div className="container">
          <div className="section-head reveal">
            <div>
              <h2 className="heading-underline">What We Build for You</h2>
              <p className="section-desc">
                Whether you need a customer-facing website, business software, an Android app, AI automation, or
                hands-on academic guidance—here is how we can help.
              </p>
            </div>
            <a
              href={SITE_CONFIG.googleFormUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-primary btn-shimmer"
            >
              <ClipboardList size={16} /> Request a Project <ArrowUpRight size={16} />
            </a>
          </div>

          <div className="domains-grid-compact">
            {DOMAINS_AND_STACKS.map((item, idx) => (
              <article
                key={item.id}
                className={`service-card domain-accent-card reveal ${item.fullWidth ? 'domain-card-wide' : ''}`}
                style={{ '--domain-accent': item.accent, transitionDelay: `${idx * 55}ms` }}
              >
                <div style={{ display: 'flex', flexDirection: 'column', gap: 9 }}>
                  <div className="service-top">
                    <span className="domain-tag-pill">{item.tag}</span>
                    <Compass size={15} className="domain-corner-icon" />
                  </div>
                  <h3 style={{ fontSize: '1.16rem' }}>{item.domain}</h3>
                  <p style={{ margin: 0, color: 'var(--ink-muted)', fontSize: '0.91rem', lineHeight: 1.52 }}>
                    {item.summary}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Section 3: Projects We Will Build */}
      <section id="projects" className="section section-band full-screen-section">
        <div className="container">
          <div className="section-head reveal">
            <div>
              <h2 className="heading-underline">Projects in the Works</h2>
              <p className="section-desc">
                A look at the real-world solutions we build for clients and learners. Scroll sideways to explore our
                upcoming showcases—live demos will appear right here as each build wraps up.
              </p>
            </div>
            <a
              href={SITE_CONFIG.googleFormUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-secondary btn-sm"
            >
              Have something similar in mind? <ArrowRight size={14} />
            </a>
          </div>

          <div className="projects-rail-viewport">
            <div className="projects-rail-track">
              {PLANNED_PROJECTS.map((proj, idx) => (
                <article
                  key={proj.id}
                  className="project-card reveal"
                  style={{ transitionDelay: `${idx * 65}ms` }}
                >
                  <div>
                    <div className="project-card-head">
                      <span className="mono" style={{ fontSize: '0.73rem', fontWeight: 700, color: 'var(--ink-muted)' }}>
                        {proj.domain}
                      </span>
                      <span className="badge badge-enterprise">{proj.audience}</span>
                    </div>

                    <div className="project-card-body">
                      <h3>{proj.title}</h3>
                      <p className="project-tagline">{proj.description}</p>

                      <div className="chip-row">
                        {proj.techStack.map((tech) => (
                          <span key={tech} className="tech-chip">{tech}</span>
                        ))}
                      </div>

                      <div className="empty-demo-slot">
                        <div className="demo-slot-header">
                          <Clock3 size={13} className="demo-pulse-icon" />
                          <span className="mono" style={{ fontSize: '0.72rem', fontWeight: 700 }}>
                            PROJECT DEMO
                          </span>
                        </div>
                        {proj.demoUrl ? (
                          <a href={proj.demoUrl} target="_blank" rel="noreferrer" className="btn btn-primary btn-sm">
                            Try Live Demo <ArrowUpRight size={14} />
                          </a>
                        ) : (
                          <span style={{ fontSize: '0.82rem', color: 'var(--ink-muted)', display: 'block' }}>
                            Demo coming soon — we&apos;ll publish the live preview once this build is complete.
                          </span>
                        )}
                      </div>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="footer">
        <div className="container" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 12 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
            <Code2 size={18} color="var(--coral)" />
            <strong style={{ fontFamily: 'Syne, sans-serif' }}>{SITE_CONFIG.studioName}</strong>
          </div>
          <div className="mono" style={{ fontSize: '0.76rem', color: 'var(--ink-muted)' }}>
            {SITE_CONFIG.tagline}
          </div>
        </div>
      </footer>
    </div>
  );
}
