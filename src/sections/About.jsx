import React from 'react';
import SectionHeader from '../components/SectionHeader';
import ScrollReveal from '../components/ScrollReveal';
import { ABOUT_CONTENT } from '../data/portfolioData';

export default function About() {
  return (
    <section id="about" className="section">
      <div className="container">
        <ScrollReveal>
          <SectionHeader
            eyebrow="01 · Background"
            title="Enterprise Operations with a Security-First Mindset"
            subtitle="Bridging backend software maintenance, production reliability, and practical application security controls."
          />
        </ScrollReveal>

        <div className="about-grid">
          <ScrollReveal delay={80} className="about-prose">
            {ABOUT_CONTENT.paragraphs.map((paragraph, index) => (
              <p key={index}>{paragraph}</p>
            ))}
          </ScrollReveal>

          <div className="about-cards">
            {ABOUT_CONTENT.highlights.map((item, index) => (
              <ScrollReveal key={index} delay={120 + index * 70}>
                <div className="about-highlight-card interactive-card">
                  <div className="about-highlight-label">{item.label}</div>
                  <div className="about-highlight-value">{item.value}</div>
                  <p className="about-highlight-detail">{item.detail}</p>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
