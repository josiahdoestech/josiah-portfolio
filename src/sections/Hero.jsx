import React, { useState, useEffect } from 'react';
import { ArrowUpRight, Download, Linkedin, ShieldCheck, Layers, Lock } from 'lucide-react';
import { PROFILE } from '../data/portfolioData';

const FOCUS_LABELS = [
  'Application Management.',
  'Support & Deployment.',
  'Security.',
];

export default function Hero() {
  const [roleIndex, setRoleIndex] = useState(0);
  const [tilt, setTilt] = useState({ rx: 0, ry: 0 });
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);

  useEffect(() => {
    const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    const updateMotionPref = () => setPrefersReducedMotion(mediaQuery.matches);
    updateMotionPref();

    mediaQuery.addEventListener('change', updateMotionPref);
    return () => mediaQuery.removeEventListener('change', updateMotionPref);
  }, []);

  useEffect(() => {
    if (prefersReducedMotion || !PROFILE.rotatingRoles?.length) return;

    const timer = setInterval(() => {
      setRoleIndex((prev) => (prev + 1) % PROFILE.rotatingRoles.length);
    }, 3200);
    return () => clearInterval(timer);
  }, [prefersReducedMotion]);

  const handleMouseMove = (e) => {
    if (prefersReducedMotion) return;
    if (e.pointerType && e.pointerType !== 'mouse') return;
    if (window.matchMedia('(pointer: coarse)').matches) return;

    const rect = e.currentTarget.getBoundingClientRect();
    if (!rect.width || !rect.height) return;

    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({ rx: Number((-y * 7).toFixed(2)), ry: Number((x * 7).toFixed(2)) });
  };

  const handleMouseLeave = () => {
    setTilt({ rx: 0, ry: 0 });
  };

  const activeFocusLabel = FOCUS_LABELS[roleIndex] ?? 'Application Management.';
  const portraitStyle = prefersReducedMotion
    ? undefined
    : {
        transform: `perspective(900px) rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg)`,
      };

  return (
    <section id="home" className="editorial-hero">
      <div className="container">
        <div className="editorial-glow-wrapper">
          <div className="editorial-under-glow" aria-hidden="true" />
          <div className="editorial-border-spinner" aria-hidden="true" />

          <div
            className="editorial-frame"
            onPointerMove={handleMouseMove}
            onPointerLeave={handleMouseLeave}
            onPointerCancel={handleMouseLeave}
          >
            <div className="editorial-glow-left" aria-hidden="true" />
            <div className="editorial-glow-right" aria-hidden="true" />

            <div className="editorial-content-layer">
              <div className="editorial-grid">
                <div className="editorial-left">
                  <div className="editorial-kicker">{PROFILE.greetingAccent}</div>

                  <h1 className="editorial-display-title">
                    <span>{PROFILE.displayHeadlineTop}</span>
                    <span>{PROFILE.displayHeadlineBottom}</span>
                    <button
                      type="button"
                      className="editorial-inline-focus"
                      onClick={() =>
                        setRoleIndex((prev) => (prev + 1) % PROFILE.rotatingRoles.length)
                      }
                      title="Click to cycle focus area"
                    >
                      <span key={roleIndex} className="role-fade-text">
                        {activeFocusLabel}
                      </span>
                    </button>
                  </h1>

                  <p className="editorial-statement">
                    Resilient systems should feel <span className="ember-highlight">effortless.</span>
                  </p>

                  <p className="editorial-subcopy">{PROFILE.tagline}</p>

                  <div className="editorial-cta-row">
                    <a href="#projects" className="btn btn-ember btn-animated">
                      <span>Explore My Work</span>
                      <ArrowUpRight size={17} className="btn-icon-shift" />
                    </a>

                    <a
                      href={PROFILE.resumeUrl}
                      download="Josiah_Mark_Castor_Resume.pdf"
                      className="btn btn-glass btn-animated"
                    >
                      <Download size={16} />
                      <span>Resume PDF</span>
                    </a>

                    {PROFILE.linkedin && (
                      <a
                        href={PROFILE.linkedin}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn btn-glass btn-animated"
                        aria-label="LinkedIn Profile"
                      >
                        <Linkedin size={16} />
                        <span>LinkedIn</span>
                      </a>
                    )}
                  </div>
                </div>

                <div className="editorial-right">
                  <div className="editorial-top-stat glass-stat-card">
                    <div className="stat-icon-ring">
                      <ShieldCheck size={18} />
                    </div>
                    <div style={{ minWidth: 0 }}>
                      <div className="stat-micro-label">{PROFILE.heroRightCard.eyebrow}</div>
                      <div className="stat-main-value">{PROFILE.heroRightCard.title}</div>
                      <div className="stat-sub-value">{PROFILE.heroRightCard.metric}</div>
                    </div>
                  </div>

                  <div className="editorial-portrait-box" style={portraitStyle}>
                    <img src={PROFILE.photoUrl} alt={PROFILE.photoAlt} />
                    <div className="portrait-overlay-tag">
                      <span>{PROFILE.fullName}</span>
                      <span style={{ overflowWrap: 'anywhere' }}>
                        {PROFILE.rotatingRoles[roleIndex]}
                      </span>
                    </div>
                  </div>

                  <div className="editorial-bottom-stats">
                    <div className="glass-stat-card compact">
                      <div className="compact-top">
                        <span>{PROFILE.heroBottomCards[0].label}</span>
                        <Lock size={14} className="ember-icon" />
                      </div>
                      <div className="compact-value">{PROFILE.heroBottomCards[0].value}</div>
                      <div className="compact-sub">{PROFILE.heroBottomCards[0].sub}</div>
                    </div>

                    <div className="glass-stat-card compact">
                      <div className="compact-top">
                        <span>{PROFILE.heroBottomCards[1].label}</span>
                        <Layers size={14} className="ember-icon" />
                      </div>
                      <div className="compact-value">{PROFILE.heroBottomCards[1].value}</div>
                      <div className="compact-sub">{PROFILE.heroBottomCards[1].sub}</div>
                    </div>
                  </div>
                </div>
              </div>

              <div className="editorial-pillar-bar" aria-label="Core portfolio highlights">
                {PROFILE.pillarStrip.map((pillar) => (
                  <a key={pillar.num} href={pillar.target} className="editorial-pillar-item">
                    <span className="pillar-num">{pillar.num}</span>
                    <span className="pillar-label" style={{ overflowWrap: 'anywhere' }}>
                      {pillar.label}
                    </span>
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}