import React, { useState, useEffect } from 'react';
import { Mail, Linkedin, MapPin, Download, Copy, Check, ArrowUpRight } from 'lucide-react';
import SectionHeader from '../components/SectionHeader';
import ScrollReveal from '../components/ScrollReveal';
import { PROFILE } from '../data/portfolioData';

export default function Contact() {
  const [copied, setCopied] = useState(false);
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const checkMobile = () => {
      const mobileUa = /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(
        navigator.userAgent
      );
      const narrowTouch = window.matchMedia('(max-width: 768px) and (pointer: coarse)').matches;
      setIsMobile(mobileUa || narrowTouch);
    };

    checkMobile();
    window.addEventListener('resize', checkMobile);
    return () => window.removeEventListener('resize', checkMobile);
  }, []);

  const subject = 'Portfolio Inquiry';

  const gmailComposeUrl = `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(
    PROFILE.email
  )}&su=${encodeURIComponent(subject)}`;

  const mailtoUrl = `mailto:${PROFILE.email}?subject=${encodeURIComponent(subject)}`;

  const emailHref = isMobile ? mailtoUrl : gmailComposeUrl;

  const googleMapsUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
    PROFILE.location
  )}`;

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      setCopied(false);
    }
  };

  return (
    <section id="contact" className="section">
      <div className="container">
        <ScrollReveal>
          <SectionHeader
            eyebrow="07 · Contact"
            title="Connect for Application Support, Backend & Security Roles"
            subtitle="Available for technical discussions regarding Information Security, Application Security, Security Operations, and Enterprise Application Support."
          />
        </ScrollReveal>

        <ScrollReveal delay={90}>
          <div className="contact-panel">
            <div>
              <h3 style={{ fontSize: '1.25rem', fontWeight: 600, marginBottom: '10px' }}>
                Direct Channels &amp; Resume
              </h3>
              <p style={{ color: 'var(--text-muted)', fontSize: '0.95rem', marginBottom: '22px', lineHeight: 1.65 }}>
                You can reach out directly via email or LinkedIn, or download a formatted PDF copy of my latest resume for internal review.
              </p>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '12px' }}>
                <a
                  href={emailHref}
                  target={isMobile ? undefined : '_blank'}
                  rel={isMobile ? undefined : 'noopener noreferrer'}
                  className="btn btn-ember btn-animated"
                >
                  <Mail size={16} />
                  <span>Send Email</span>
                </a>
                <a
                  href={PROFILE.resumeUrl}
                  download="Josiah_Mark_Castor_Resume.pdf"
                  className="btn btn-glass btn-animated"
                >
                  <Download size={16} />
                  <span>Download Resume</span>
                </a>
              </div>
            </div>

            <div className="contact-links">
              <div className="contact-link-item">
                <span className="contact-link-left">
                  <Mail size={16} className="ember-icon" />
                  <span>{PROFILE.email}</span>
                </span>
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className="btn btn-ghost"
                  style={{ padding: '5px 10px', fontSize: '0.75rem' }}
                  aria-label="Copy email address"
                >
                  {copied ? <Check size={14} color="#6ee7b7" /> : <Copy size={14} />}
                  <span>{copied ? 'Copied' : 'Copy'}</span>
                </button>
              </div>

              {PROFILE.linkedin && (
                <a
                  href={PROFILE.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="contact-link-item"
                >
                  <span className="contact-link-left">
                    <Linkedin size={16} className="ember-icon" />
                    <span>linkedin.com/in/josiahmarkcastor</span>
                  </span>
                  <ArrowUpRight size={16} />
                </a>
              )}

              {PROFILE.location && (
                <a
                  href={googleMapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="contact-link-item"
                >
                  <span className="contact-link-left">
                    <MapPin size={16} className="ember-icon" />
                    <span>{PROFILE.location}</span>
                  </span>
                  <ArrowUpRight size={16} />
                </a>
              )}
            </div>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}