import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Download, Menu, X } from 'lucide-react';
import { PROFILE } from '@data/profile';

const NAV_ITEMS = [
  { id: 'landing', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'projects', label: 'Projects' },
  { id: 'achievements', label: 'Achievements' },
  { id: 'contact', label: 'Contact' },
];

export function Navbar({ activeScene, onNavigate, reducedMotion = false }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const isCinema = activeScene === 'landing';

  const handleNav = (sceneId) => {
    setMenuOpen(false);
    onNavigate(sceneId);
  };

  return (
    <motion.header
      className={`top-nav ui-interactive ${isCinema ? 'top-nav-cinema' : ''}`}
      role="banner"
      initial={reducedMotion ? false : { opacity: 0, y: -14 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.9, delay: isCinema ? 1.15 : 0, ease: [0.22, 1, 0.36, 1] }}
    >
      <div className="top-nav-inner">
        <button
          type="button"
          className="nav-brand"
          onClick={() => handleNav('landing')}
          aria-label="Return to home landing page"
        >
          <span className="nav-monogram">{PROFILE.monogram}</span>
          <span className="nav-brand-name">Sushanth Upadhya K.N.</span>
        </button>

        <nav className="nav-links" aria-label="Primary portfolio navigation">
          {NAV_ITEMS.map((item) => {
            const isCurrent =
              activeScene === item.id ||
              (item.id === 'landing' && activeScene === 'entrance');
            return (
              <button
                key={item.id}
                type="button"
                className={`nav-link ${isCurrent ? 'is-active' : ''}`}
                onClick={() => handleNav(item.id)}
                aria-current={isCurrent ? 'page' : undefined}
              >
                {item.label}
              </button>
            );
          })}
        </nav>

        <div className="nav-right">
          <a
            href={PROFILE.contact.resumeUrl}
            download="Sushanth_Upadhya_Resume.pdf"
            className="nav-resume-btn"
          >
            <Download size={14} />
            <span>Resume</span>
          </a>

          <button
            type="button"
            className="nav-mobile-toggle"
            onClick={() => setMenuOpen((v) => !v)}
            aria-expanded={menuOpen}
            aria-label="Toggle navigation menu"
          >
            {menuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>

      {menuOpen && (
        <nav className="mobile-drawer" aria-label="Mobile navigation">
          {NAV_ITEMS.map((item) => (
            <button
              key={item.id}
              type="button"
              className={`mobile-drawer-link ${activeScene === item.id ? 'is-active' : ''}`}
              onClick={() => handleNav(item.id)}
            >
              {item.label}
            </button>
          ))}
          <button
            type="button"
            className="mobile-drawer-link"
            onClick={() => handleNav('hallway')}
          >
            Explore 3D Hallway
          </button>
          <a
            href={PROFILE.contact.resumeUrl}
            download="Sushanth_Upadhya_Resume.pdf"
            className="mobile-drawer-link"
          >
            Download Resume (PDF)
          </a>
        </nav>
      )}
    </motion.header>
  );
}
