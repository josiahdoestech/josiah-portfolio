import React from 'react';
import { GraduationCap, Award } from 'lucide-react';
import SectionHeader from '../components/SectionHeader';
import ScrollReveal from '../components/ScrollReveal';
import { EDUCATION, CERTIFICATIONS_AND_TRAINING } from '../data/portfolioData';

export default function Certifications() {
  return (
    <section id="certifications" className="section">
      <div className="container">
        <ScrollReveal>
          <SectionHeader
            eyebrow="05 · Education & Credentials"
            title="Academic Background, Certifications & Training"
            subtitle="Formal degree credentials distinguished clearly from industry certifications, bootcamps, and applied technical workshops."
          />
        </ScrollReveal>

        <div className="credentials-layout">
          <ScrollReveal delay={70}>
            <div className="edu-card interactive-card">
              <div className="cert-type-badge" style={{ display: 'inline-flex', alignItems: 'center', gap: '6px' }}>
                <GraduationCap size={14} />
                <span>Academic Degree</span>
              </div>
              <h3 className="cert-title">{EDUCATION.degree}</h3>
              <div className="cert-meta" style={{ color: '#6ee7b7', fontWeight: 500 }}>
                {EDUCATION.honors} &middot; Class of {EDUCATION.year}
              </div>
              <p className="cert-desc">
                {EDUCATION.institution}, {EDUCATION.location}
              </p>
            </div>
          </ScrollReveal>

          <div className="cert-list">
            {CERTIFICATIONS_AND_TRAINING.map((item, idx) => (
              <ScrollReveal key={item.title} delay={100 + idx * 70}>
                <div className="cert-card interactive-card">
                  <div className="cert-type-badge" style={{ display: 'inline-flex', alignItems: 'center', gap: '6px' }}>
                    <Award size={14} />
                    <span>{item.type}</span>
                  </div>
                  <h3 className="cert-title">{item.title}</h3>
                  <div className="cert-meta">
                    {item.issuer} &middot; {item.date}
                  </div>
                  <p className="cert-desc">{item.details}</p>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
