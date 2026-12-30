import React, { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import {
  ArrowLeft,
  Award,
  Check,
  ChevronLeft,
  ChevronRight,
  Copy,
  Download,
  ExternalLink,
  Github,
  Home,
  Linkedin,
  Mail,
  Send,
  Sparkles,
} from 'lucide-react';
import { gsap } from '@animations/gsapConfig';
import { PROFILE } from '@data/profile';
import { WORKING_SKILLS, CS_FUNDAMENTALS, CURRENT_LEARNING_INTERESTS } from '@data/skills';
import { ProjectPreviewCard } from '@components/UI/ProjectPreviewCard';
import { PROJECTS } from '@data/projects';
import { ACHIEVEMENTS } from '@data/achievements';

function RoomHeader({ index, title, subtitle, onBackToHallway, onReturnEntrance }) {
  return (
    <div className="room-panel-header room-anim-item">
      <div>
        <span className="room-index">{index}</span>
        <h2 className="room-title">{title}</h2>
        {subtitle && <p className="room-subtitle">{subtitle}</p>}
      </div>
      <div className="room-header-actions">
        <button type="button" className="btn-room-nav" onClick={onBackToHallway}>
          <ArrowLeft size={14} />
          <span>Back to Hallway</span>
        </button>
        <button type="button" className="btn-room-nav" onClick={onReturnEntrance}>
          <Home size={14} />
          <span>Entrance</span>
        </button>
      </div>
    </div>
  );
}

export function RoomPanels({
  activeScene,
  selectedSkillId,
  onSelectSkill,
  activeProjectId,
  onSelectProject,
  onBackToHallway,
  onReturnEntrance,
  reducedMotion = false,
}) {
  const panelRef = useRef(null);
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [contactForm, setContactForm] = useState({ name: '', subject: '', message: '' });
  const [portraitTilt, setPortraitTilt] = useState({ rx: 0, ry: 0 });

  // Choreographed GSAP room entrance timelines
  useEffect(() => {
    if (!panelRef.current || reducedMotion) return;

    const ctx = gsap.context(() => {
      if (activeScene === 'about') {
        const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });

        // Beat 1: Museum portrait pedestal rises & mask reveals portrait smoothly
        tl.fromTo(
          '.about-portrait-pedestal',
          { opacity: 0, y: 26, scale: 0.96 },
          { opacity: 1, y: 0, scale: 1, duration: 0.85 },
          0.35
        )
          .fromTo(
            '.about-portrait-mask',
            { clipPath: 'inset(12% 0% 100% 0%)' },
            { clipPath: 'inset(0% 0% 0% 0%)', duration: 1.05, ease: 'power3.out' },
            0.42
          )
          .fromTo(
            '.about-portrait-sheen',
            { xPercent: -130, opacity: 0 },
            { xPercent: 140, opacity: 0.5, duration: 1.1, ease: 'power2.inOut' },
            0.85
          )
          .to('.about-portrait-sheen', { opacity: 0, duration: 0.35 }, 1.75)
          // Beat 2: Right-column About Me header & paragraphs sequence cleanly
          .fromTo(
            '.about-content-panel',
            { opacity: 0, x: 28 },
            { opacity: 1, x: 0, duration: 0.75 },
            0.45
          )
          .fromTo(
            '.about-seq-bio',
            { opacity: 0, y: 14 },
            { opacity: 1, y: 0, duration: 0.6, stagger: 0.11 },
            0.68
          )
          .fromTo(
            '.about-seq-card',
            { opacity: 0, y: 18, scale: 0.97 },
            { opacity: 1, y: 0, scale: 1, duration: 0.65, stagger: 0.12 },
            0.94
          )
          .fromTo(
            '.about-seq-chip',
            { opacity: 0, y: 10 },
            { opacity: 1, y: 0, duration: 0.42, stagger: 0.05 },
            1.15
          );
      } else {
        gsap.fromTo(
          '.room-anim-item',
          { opacity: 0, y: 14 },
          { opacity: 1, y: 0, duration: 0.55, stagger: 0.06, ease: 'power3.out', delay: 0.35 }
        );
      }
    }, panelRef);

    return () => ctx.revert();
  }, [activeScene, reducedMotion]);

  if (!['about', 'skills', 'projects', 'achievements', 'contact'].includes(activeScene)) {
    return null;
  }

  // SCENE 4: ABOUT ROOM — Guaranteed Collision-Free 2-Column Architectural Stage
  if (activeScene === 'about') {
    const handlePortraitMove = (e) => {
      if (reducedMotion) return;
      const rect = e.currentTarget.getBoundingClientRect();
      const nx = (e.clientX - rect.left) / rect.width - 0.5;
      const ny = (e.clientY - rect.top) / rect.height - 0.5;
      setPortraitTilt({ rx: -ny * 5.5, ry: nx * 6.5 });
    };

    return (
      <motion.section
        ref={panelRef}
        key="about-stage"
        className="about-room-stage"
        initial={reducedMotion ? false : { opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.45 }}
        aria-label="About Sushanth Upadhya K.N."
      >
        {/* LEFT COLUMN: Large, Prominent Museum-Lit Black-Suit Portrait (Zero Overlap) */}
        <div
          className="about-portrait-pedestal ui-interactive"
          onMouseMove={handlePortraitMove}
          onMouseLeave={() => setPortraitTilt({ rx: 0, ry: 0 })}
          style={{
            transform: `perspective(1100px) rotateX(${portraitTilt.rx}deg) rotateY(${portraitTilt.ry}deg)`,
          }}
        >
          <div className="about-portrait-chrome-frame">
            <div className="about-portrait-gallery-light" aria-hidden="true" />
            <div className="about-portrait-mask">
              <img
                src={PROFILE.portrait.src}
                alt={PROFILE.portrait.alt}
                className="about-portrait-img"
              />
              <div className="about-portrait-sheen" aria-hidden="true" />
            </div>
          </div>
          <div className="about-portrait-plaque">
            <span>{PROFILE.name.toUpperCase()}</span>
            <span>{PROFILE.location.toUpperCase()}</span>
          </div>
        </div>

        {/* RIGHT COLUMN: Dedicated Readable About Me Architectural Panel */}
        <aside className="about-content-panel ui-interactive">
          <div className="room-panel-scroll">
            <RoomHeader
              index="ROOM 01"
              title="About Me"
              subtitle={PROFILE.headline}
              onBackToHallway={onBackToHallway}
              onReturnEntrance={onReturnEntrance}
            />

            <div className="panel-section">
              {PROFILE.introduction.paragraphs.map((text, idx) => (
                <p key={idx} className="panel-body about-seq-bio">
                  {text}
                </p>
              ))}
            </div>

            <div className="panel-grid-two">
              <div className="panel-card about-seq-card">
                <span className="card-kicker">LEADERSHIP</span>
                <h4 className="card-title">
                  {PROFILE.leadership.role} — {PROFILE.leadership.organization}
                </h4>
                <p className="card-text">{PROFILE.leadership.context}</p>
              </div>

              <div className="panel-card about-seq-card">
                <span className="card-kicker">EDUCATION</span>
                <h4 className="card-title">{PROFILE.education.degree}</h4>
                <p className="card-text">{PROFILE.education.institution}</p>
                <p className="card-meta">
                  {PROFILE.education.academicContext} · CGPA {PROFILE.education.cgpa}
                </p>
              </div>
            </div>

            <div className="panel-section">
              <span className="card-kicker about-seq-card">TECHNICAL INTERESTS</span>
              <div className="chip-list">
                {PROFILE.interests.map((interest) => (
                  <span key={interest} className="skill-chip about-seq-chip">
                    {interest}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </aside>
      </motion.section>
    );
  }

  const activeSkill =
    WORKING_SKILLS.find((s) => s.id === selectedSkillId) || WORKING_SKILLS[0];
  const projectIdx = Math.max(
    0,
    PROJECTS.findIndex((p) => p.id === activeProjectId)
  );
  const activeProject = PROJECTS[projectIdx] || PROJECTS[0];

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.contact.email);
      setCopiedEmail(true);
      window.setTimeout(() => setCopiedEmail(false), 2200);
    } catch {
      window.location.href = `mailto:${PROFILE.contact.email}`;
    }
  };

  const handleContactSubmit = (e) => {
    e.preventDefault();
    const subj = encodeURIComponent(
      contactForm.subject || `Portfolio Inquiry from ${contactForm.name || 'Visitor'}`
    );
    const body = encodeURIComponent(
      `${contactForm.message}\n\n— ${contactForm.name || 'Portfolio Visitor'}`
    );
    window.location.href = `mailto:${PROFILE.contact.email}?subject=${subj}&body=${body}`;
  };

  return (
    <motion.aside
      ref={panelRef}
      key={activeScene}
      className="room-panel ui-interactive"
      initial={reducedMotion ? false : { opacity: 0, x: 34, scale: 0.985 }}
      animate={{ opacity: 1, x: 0, scale: 1 }}
      exit={reducedMotion ? { opacity: 0 } : { opacity: 0, x: 26, scale: 0.985 }}
      transition={{ duration: 0.55, delay: reducedMotion ? 0 : 0.25, ease: [0.22, 1, 0.36, 1] }}
      aria-label={`${activeScene} room details`}
    >
      {/* SCENE 5: SKILLS ROOM (Preserved intact) */}
      {activeScene === 'skills' && (
        <div className="room-panel-scroll">
          <RoomHeader
            index="ROOM 02"
            title="Technical Skills"
            subtitle="Click any 3D monolith in the room or select a domain below."
            onBackToHallway={onBackToHallway}
            onReturnEntrance={onReturnEntrance}
          />

          <div className="category-tabs room-anim-item" role="tablist" aria-label="Skill domains">
            {WORKING_SKILLS.map((cat, idx) => (
              <button
                key={cat.id}
                type="button"
                role="tab"
                aria-selected={activeSkill.id === cat.id}
                className={`category-tab ${activeSkill.id === cat.id ? 'is-active' : ''}`}
                onClick={() => onSelectSkill(cat.id)}
              >
                <span className="tab-num">{`0${idx + 1}`}</span>
                <span>{cat.title}</span>
              </button>
            ))}
          </div>

          <div className="panel-card skill-focus-card room-anim-item">
            <span className="card-kicker">CORE ENGINEERING DOMAIN</span>
            <h3 className="card-title-lg">{activeSkill.title}</h3>
            {activeSkill.summary && <p className="card-text">{activeSkill.summary}</p>}
            <div className="skill-matrix-grid">
              {activeSkill.items.map((item, i) => (
                <div key={item} className="skill-matrix-row">
                  <span className="skill-matrix-idx">{`0${i + 1}`}</span>
                  <span className="skill-matrix-name">{item}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="panel-card room-anim-item">
            <span className="card-kicker">COMPUTER SCIENCE FUNDAMENTALS</span>
            <div className="skill-matrix-grid skill-matrix-compact">
              {CS_FUNDAMENTALS.map((item, i) => (
                <div key={item} className="skill-matrix-row">
                  <span className="skill-matrix-idx">{`CS${i + 1}`}</span>
                  <span className="skill-matrix-name">{item}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="panel-card exploring-card room-anim-item">
            <div className="exploring-header">
              <Sparkles size={15} />
              <span className="card-kicker">{CURRENT_LEARNING_INTERESTS.title}</span>
            </div>
            <p className="card-text">{CURRENT_LEARNING_INTERESTS.note}</p>
            <div className="chip-list">
              {CURRENT_LEARNING_INTERESTS.items.map((item) => (
                <span key={item} className="skill-chip skill-chip-exploring">
                  {item}
                </span>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* SCENE 6: PROJECTS EXHIBITION ROOM (Preserved intact) */}
      {activeScene === 'projects' && (
        <div className="room-panel-scroll">
          <RoomHeader
            index="ROOM 03"
            title="Project Exhibition"
            subtitle="Click any 3D exhibition monolith or step through all 7 verified projects."
            onBackToHallway={onBackToHallway}
            onReturnEntrance={onReturnEntrance}
          />

          <div className="project-switcher room-anim-item">
            <button
              type="button"
              className="btn-icon-square"
              aria-label="Previous project"
              onClick={() =>
                onSelectProject(
                  PROJECTS[(projectIdx - 1 + PROJECTS.length) % PROJECTS.length].id
                )
              }
            >
              <ChevronLeft size={17} />
            </button>

            <div className="project-index-pills">
              {PROJECTS.map((p) => (
                <button
                  key={p.id}
                  type="button"
                  className={`proj-pill ${p.id === activeProject.id ? 'is-active' : ''}`}
                  onClick={() => onSelectProject(p.id)}
                  title={p.shortTitle}
                >
                  {p.index}
                </button>
              ))}
            </div>

            <button
              type="button"
              className="btn-icon-square"
              aria-label="Next project"
              onClick={() =>
                onSelectProject(PROJECTS[(projectIdx + 1) % PROJECTS.length].id)
              }
            >
              <ChevronRight size={17} />
            </button>
          </div>

          <article className="project-detail-card room-anim-item">
            <div className="project-meta-top">
              <span className="card-kicker">
                {activeProject.index} · {activeProject.category}
              </span>
              <span className="project-badge">{activeProject.badge}</span>
            </div>

            <h3 className="project-detail-title">{activeProject.title}</h3>
            <ProjectPreviewCard project={activeProject} />
            <p className="panel-body">{activeProject.description}</p>

            {activeProject.metrics && (
              <div className="metrics-grid" aria-label="Model evaluation metrics">
                {activeProject.metrics.map((m) => (
                  <div key={m.label} className="metric-box">
                    <span className="metric-label">{m.label}</span>
                    <strong className="metric-value">{m.value}</strong>
                  </div>
                ))}
              </div>
            )}

            <div className="project-two-col">
              <div className="panel-card">
                <span className="card-kicker">PROBLEM</span>
                <p className="card-text">{activeProject.problemStatement}</p>
              </div>
              <div className="panel-card">
                <span className="card-kicker">SOLUTION</span>
                <p className="card-text">{activeProject.solution}</p>
              </div>
            </div>

            <div className="panel-section">
              <span className="card-kicker">KEY FEATURES</span>
              <ul className="feature-list">
                {activeProject.features.map((feat, i) => (
                  <li key={i}>{feat}</li>
                ))}
              </ul>
            </div>

            <div className="panel-section">
              <span className="card-kicker">MY CONTRIBUTION</span>
              <p className="card-text">{activeProject.contribution}</p>
            </div>

            <div className="panel-section">
              <span className="card-kicker">VERIFIED TECHNOLOGY STACK</span>
              <div className="chip-list">
                {activeProject.techStack.map((tech) => (
                  <span key={tech} className="skill-chip">
                    {tech}
                  </span>
                ))}
              </div>
            </div>

            <div className="project-links-row">
              {activeProject.links.live && (
                <a
                  href={activeProject.links.live}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-link-primary"
                >
                  <ExternalLink size={15} />
                  <span>Live Demo</span>
                </a>
              )}
              {activeProject.links.github && (
                <a
                  href={activeProject.links.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-link-secondary"
                >
                  <Github size={15} />
                  <span>GitHub Repository</span>
                </a>
              )}
              {activeProject.links.backend && (
                <a
                  href={activeProject.links.backend}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-link-secondary"
                >
                  <ExternalLink size={15} />
                  <span>Backend API</span>
                </a>
              )}
            </div>
          </article>
        </div>
      )}

      {/* SCENE 7: ACHIEVEMENTS ROOM (Preserved intact) */}
      {activeScene === 'achievements' && (
        <div className="room-panel-scroll">
          <RoomHeader
            index="ROOM 04"
            title="Experience & Achievements"
            subtitle="Verified technical leadership, hackathon rankings, problem-solving milestones, and certifications."
            onBackToHallway={onBackToHallway}
            onReturnEntrance={onReturnEntrance}
          />

          <div className="achievement-stack">
            {ACHIEVEMENTS.map((item) => (
              <div key={item.id} className="panel-card achievement-card room-anim-item">
                <div className="achievement-top">
                  <span className="card-kicker">
                    {item.index} · {item.category}
                  </span>
                  <span className="project-badge">{item.highlight}</span>
                </div>
                <h3 className="card-title">{item.title}</h3>
                {item.details.map((line, idx) => (
                  <p key={idx} className="card-text">
                    {line}
                  </p>
                ))}
              </div>
            ))}
          </div>

          <div className="panel-section room-anim-item">
            <span className="card-kicker">VERIFIED CERTIFICATIONS</span>
            <div className="cert-stack">
              {PROFILE.certifications.map((cert) => (
                <div key={cert.title} className="cert-row">
                  <Award size={15} />
                  <div>
                    <strong>
                      {cert.issuer} — {cert.title}
                    </strong>
                    <p className="card-text">{cert.detail}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* SCENE 8: CONTACT ROOM (Preserved intact — no phone number) */}
      {activeScene === 'contact' && (
        <div className="room-panel-scroll">
          <RoomHeader
            index="ROOM 05"
            title="Contact"
            subtitle="Connect directly for engineering roles, internships, or technical collaborations."
            onBackToHallway={onBackToHallway}
            onReturnEntrance={onReturnEntrance}
          />

          <div className="contact-links-grid room-anim-item">
            <a
              href={PROFILE.contact.github}
              target="_blank"
              rel="noopener noreferrer"
              className="contact-card"
            >
              <Github size={18} />
              <div>
                <span className="card-kicker">GITHUB</span>
                <strong>{PROFILE.contact.githubHandle}</strong>
              </div>
            </a>

            <a
              href={PROFILE.contact.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="contact-card"
            >
              <Linkedin size={18} />
              <div>
                <span className="card-kicker">LINKEDIN</span>
                <strong>{PROFILE.contact.linkedinHandle}</strong>
              </div>
            </a>

            <button type="button" className="contact-card" onClick={handleCopyEmail}>
              {copiedEmail ? <Check size={18} /> : <Mail size={18} />}
              <div>
                <span className="card-kicker">
                  {copiedEmail ? 'EMAIL COPIED' : 'EMAIL'}
                </span>
                <strong>{PROFILE.contact.email}</strong>
              </div>
              <Copy size={14} className="copy-icon" />
            </button>

            <a
              href={PROFILE.contact.resumeUrl}
              download="Sushanth_Upadhya_Resume.pdf"
              className="contact-card contact-card-dark"
            >
              <Download size={18} />
              <div>
                <span className="card-kicker">CURRICULUM VITAE</span>
                <strong>Download Resume (PDF)</strong>
              </div>
            </a>
          </div>

          <form className="contact-form room-anim-item" onSubmit={handleContactSubmit}>
            <span className="card-kicker">SEND A DIRECT MESSAGE</span>
            <input
              type="text"
              placeholder="Your Name"
              value={contactForm.name}
              onChange={(e) => setContactForm({ ...contactForm, name: e.target.value })}
              required
            />
            <input
              type="text"
              placeholder="Subject"
              value={contactForm.subject}
              onChange={(e) => setContactForm({ ...contactForm, subject: e.target.value })}
              required
            />
            <textarea
              rows={3}
              placeholder="Message or opportunity details..."
              value={contactForm.message}
              onChange={(e) => setContactForm({ ...contactForm, message: e.target.value })}
              required
            />
            <button type="submit" className="btn-link-primary">
              <Send size={15} />
              <span>Compose Email</span>
            </button>
          </form>
        </div>
      )}
    </motion.aside>
  );
}
