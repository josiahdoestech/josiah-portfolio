import React, { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import SectionHeader from '../components/SectionHeader';
import ScrollReveal from '../components/ScrollReveal';
import { EXPERIENCE } from '../data/portfolioData';

export default function Experience() {
  const [expandedIds, setExpandedIds] = useState({ metrobank: false });

  const toggleExpand = (id) => {
    setExpandedIds((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  return (
    <section id="experience" className="section">
      <div className="container">
        <ScrollReveal>
          <SectionHeader
            eyebrow="02 · Experience"
            title="Work History & Technical Contributions"
            subtitle="Documented experience across enterprise banking systems, academic technical mentorship, and hardware diagnostics."
          />
        </ScrollReveal>

        <div className="timeline">
          {EXPERIENCE.map((item, idx) => {
            const isExpanded = Boolean(expandedIds[item.id]);
            return (
              <ScrollReveal key={item.id} delay={idx * 80}>
                <article className="timeline-card interactive-card">
                  <div className="timeline-top">
                    <div>
                      <h3 className="timeline-role">{item.role}</h3>
                      <div className="timeline-org">
                        {item.organization} &middot; {item.location}
                      </div>
                    </div>

                    <div className="timeline-meta">
                      <span>{item.period}</span>
                      <span>{item.type}</span>
                    </div>
                  </div>

                  <p className="timeline-summary">{item.summary}</p>

                  <button
                    type="button"
                    className="expand-toggle-btn"
                    aria-expanded={isExpanded}
                    onClick={() => toggleExpand(item.id)}
                  >
                    <span>{isExpanded ? 'Hide responsibilities' : `View responsibilities (${item.responsibilities.length})`}</span>
                    <ChevronDown
                      size={16}
                      className={`chevron-icon ${isExpanded ? 'rotated' : ''}`}
                    />
                  </button>

                  <div className={`collapsible-panel ${isExpanded ? 'expanded' : ''}`}>
                    <div className="collapsible-inner">
                      <ul className="timeline-list">
                        {item.responsibilities.map((bullet, bIdx) => (
                          <li key={bIdx}>{bullet}</li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  <div className="tag-row" aria-label="Technologies used">
                    {item.technologies.map((tech) => (
                      <span key={tech} className="tech-tag interactive-tag">
                        {tech}
                      </span>
                    ))}
                  </div>
                </article>
              </ScrollReveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
