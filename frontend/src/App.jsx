import React, { useEffect, useState } from 'react';
import {
  ArrowUpRight,
  CheckCircle2,
  ClipboardList,
  Code2,
  FolderKanban,
  Layers,
  Menu,
  Moon,
  Sun,
  X,
} from 'lucide-react';
import { DOMAINS_AND_STACKS, PLANNED_PROJECTS, SITE_CONFIG } from './config/siteConfig';

const DELIVERY_STEPS = [
  { num: '01', title: 'Discuss', detail: 'Align on goals, scope & timeline' },
  { num: '02', title: 'Blueprint', detail: 'Clear fixed quote & architecture' },
  { num: '03', title: 'Build', detail: 'Clean code & regular demo updates' },
  { num: '04', title: 'Support', detail: 'Launch guidance & post-delivery care' },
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

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    try {
      localStorage.setItem('glyphmax-theme', theme);
    } catch {
      // ignore storage errors
    }
  }, [theme]);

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
      {/* Top Navigation */}
      <header className="topbar">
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
            <a href="#domains" className="nav-link">Domains</a>
            <a href="#projects" className="nav-link">Projects We Build</a>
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
            <a href="#domains" className="nav-link" onClick={() => setMobileMenuOpen(false)}>Domains</a>
            <a href="#projects" className="nav-link" onClick={() => setMobileMenuOpen(false)}>Projects We Build</a>
          </nav>
        )}
      </header>

      {/* Section 1: Full-Screen Home Page */}
      <section id="home" className="hero full-screen-section">
        <div className="container hero-grid">
          <div className="hero-animate-in">
            <div className="eyebrow">
              <Code2 size={13} /> {SITE_CONFIG.studioName} // {SITE_CONFIG.tagline}
            </div>
            <h1>
              Focused Engineering for <span className="hero-highlight">Students</span> &amp; Growing Businesses.
            </h1>
            <p className="hero-lead">
              {SITE_CONFIG.teamSummary} Explore the domains we build—if our capabilities match what you need, submit
              your project request directly via our form.
            </p>
            <div className="hero-cta-row">
              <a href="#domains" className="btn btn-dark">
                <Layers size={16} /> Explore Domains
              </a>
              <a
                href={SITE_CONFIG.googleFormUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-primary"
              >
                <ClipboardList size={16} /> Open Project Form <ArrowUpRight size={16} />
              </a>
            </div>
          </div>

          <aside className="org-showcase-card hero-animate-in-delay">
            <div className="org-showcase-head">
              <span style={{ display: 'inline-flex', alignItems: 'center', gap: 8 }}>
                <span className="pulse-dot" />
                HOW {SITE_CONFIG.studioName.toUpperCase()} WORKS
              </span>
              <span>CLIENT WORKFLOW</span>
            </div>

            <div className="workflow-steps">
              {DELIVERY_STEPS.map((step) => (
                <div key={step.num} className="workflow-step-card">
                  <div className="workflow-step-num">STEP {step.num}</div>
                  <strong>{step.title}</strong>
                  <span>{step.detail}</span>
                </div>
              ))}
            </div>

            <div className="org-pillars">
              <span className="pillar-pill">
                <CheckCircle2 size={13} color="#0d9488" /> Fixed Scope &amp; Pricing
              </span>
              <span className="pillar-pill">
                <CheckCircle2 size={13} color="#0d9488" /> Clean Source &amp; Docs
              </span>
              <span className="pillar-pill">
                <CheckCircle2 size={13} color="#0d9488" /> Student &amp; Business Ready
              </span>
            </div>
          </aside>
        </div>
      </section>

      {/* Section 2: Full-Screen Domains */}
      <section id="domains" className="section full-screen-section">
        <div className="container">
          <div className="section-head reveal">
            <div>
              <span className="section-code">01 // WHAT WE BUILD FOR YOU</span>
              <h2>Domains We Provide</h2>
              <p className="section-desc">
                Explore every domain we deliver across web, mobile, business systems, AI, and academic project
                guidance. Satisfied with what we build? Fill out the Google Form to get started.
              </p>
            </div>
            <a
              href={SITE_CONFIG.googleFormUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-primary"
            >
              <ClipboardList size={16} /> Open Project Request Form <ArrowUpRight size={16} />
            </a>
          </div>

          <div className="domains-grid-compact">
            {DOMAINS_AND_STACKS.map((item, idx) => (
              <article
                key={item.id}
                className={`service-card domain-accent-card reveal ${item.fullWidth ? 'domain-card-wide' : ''}`}
                style={{ '--domain-accent': item.accent, transitionDelay: `${idx * 45}ms` }}
              >
                <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
                  <div className="service-top">
                    <span className="mono" style={{ fontSize: '0.72rem', fontWeight: 700 }}>{item.code}</span>
                    <span className="badge badge-both">ACTIVE DOMAIN</span>
                  </div>
                  <h3 style={{ fontSize: '1.15rem' }}>{item.domain}</h3>
                  <p style={{ margin: 0, color: 'var(--ink-muted)', fontSize: '0.9rem', lineHeight: 1.5 }}>
                    {item.summary}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Section 3: Full-Screen Projects We Will Build (Clean Scrollable Card Row) */}
      <section id="projects" className="section section-band full-screen-section">
        <div className="container">
          <div className="section-head reveal">
            <div>
              <span className="section-code">02 // PROJECTS WE WILL BUILD</span>
              <h2>Projects We Will Build</h2>
              <p className="section-desc">
                Scroll horizontally to browse our upcoming project blueprints. Demo slots stay empty until each build
                is completed.
              </p>
            </div>
          </div>

          <div className="projects-rail-viewport">
            <div className="projects-rail-track">
              {PLANNED_PROJECTS.map((proj) => (
                <article key={proj.id} className="project-card">
                  <div>
                    <div className="project-card-head">
                      <span className="mono" style={{ fontSize: '0.75rem', fontWeight: 700 }}>{proj.code}</span>
                      <span className="badge badge-enterprise">{proj.purposeTag}</span>
                    </div>

                    <div className="project-card-body">
                      <div className="mono" style={{ fontSize: '0.72rem', color: 'var(--ink-muted)' }}>
                        <FolderKanban size={13} style={{ verticalAlign: 'middle', marginRight: 5 }} />
                        {proj.domain}
                      </div>
                      <h3>{proj.title}</h3>
                      <p className="project-tagline">{proj.description}</p>

                      <div className="chip-row">
                        {proj.techStack.map((tech) => (
                          <span key={tech} className="tech-chip">{tech}</span>
                        ))}
                      </div>

                      <div className="empty-demo-slot">
                        <div className="mono" style={{ fontSize: '0.72rem', fontWeight: 700, marginBottom: 4 }}>
                          PROJECT DEMO
                        </div>
                        {proj.demoUrl ? (
                          <a href={proj.demoUrl} target="_blank" rel="noreferrer" className="btn btn-primary btn-sm">
                            Open Live Demo <ArrowUpRight size={14} />
                          </a>
                        ) : (
                          <span className="mono" style={{ fontSize: '0.78rem', color: 'var(--ink-soft)' }}>
                            [ Demo Empty — Will be added after project completion ]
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
