import React from 'react';
import SectionHeader from '../components/SectionHeader';
import ScrollReveal from '../components/ScrollReveal';
import { SECURITY_FOCUS } from '../data/portfolioData';

export default function Cybersecurity() {
  return (
    <section id="cybersecurity" className="section">
      <div className="container">
        <ScrollReveal>
          <SectionHeader
            eyebrow="06 · Security Focus & Growth"
            title="Cybersecurity Foundation & Continuous Learning"
            subtitle={SECURITY_FOCUS.intro}
          />
        </ScrollReveal>

        <div className="security-grid">
          {SECURITY_FOCUS.appliedPractices.map((item, idx) => (
            <ScrollReveal key={item.title} delay={idx * 60}>
              <div className="security-card interactive-card">
                <h3>{item.title}</h3>
                <p>{item.detail}</p>
              </div>
            </ScrollReveal>
          ))}
        </div>

        <ScrollReveal delay={180}>
          <div className="roadmap-box">
            <div className="roadmap-header">
              <h3>Dedicated Security Lab &amp; Documentation Workspace</h3>
              <span className="roadmap-note">Structured slots for upcoming hands-on lab write-ups</span>
            </div>

            <div className="roadmap-grid">
              {SECURITY_FOCUS.roadmapSlots.map((slot) => (
                <div key={slot.title} className="roadmap-item interactive-card">
                  <span className="roadmap-status">{slot.status}</span>
                  <h4>{slot.title}</h4>
                  <p>{slot.detail}</p>
                </div>
              ))}
            </div>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
