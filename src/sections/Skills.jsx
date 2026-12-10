import React, { useState } from 'react';
import SectionHeader from '../components/SectionHeader';
import ScrollReveal from '../components/ScrollReveal';
import { SKILL_CATEGORIES } from '../data/portfolioData';

const EVIDENCE_FILTERS = [
  'All',
  'Professional Experience',
  'Hands-on Experience',
  'Training / Foundational Knowledge',
  'Communication & Docs',
];

function getEvidenceBadgeClass(evidence) {
  if (evidence.includes('Professional')) return 'evidence-badge evidence-professional';
  if (evidence.includes('Hands-on')) return 'evidence-badge evidence-handson';
  return 'evidence-badge evidence-training';
}

export default function Skills() {
  const [evidenceFilter, setEvidenceFilter] = useState('All');

  const visibleGroups = SKILL_CATEGORIES.filter((g) => {
    if (evidenceFilter === 'All') return true;
    if (evidenceFilter === 'Communication & Docs') {
      return (
        g.category.toLowerCase().includes('communication') ||
        g.category.toLowerCase().includes('documentation') ||
        g.category.toLowerCase().includes('operations')
      );
    }
    return g.evidence.includes(evidenceFilter.split(' ')[0]);
  });

  return (
    <section id="skills" className="section">
      <div className="container">
        <ScrollReveal>
          <SectionHeader
            eyebrow="04 · Capabilities & Strengths"
            title="Technical, Operational & Communication Skills"
            subtitle="Filter by background—covering production banking work, hands-on tools, training, and cross-team coordination."
          />
        </ScrollReveal>

        <div className="filter-bar" role="tablist" aria-label="Filter skills by category or evidence level">
          {EVIDENCE_FILTERS.map((label) => {
            const active = evidenceFilter === label;
            return (
              <button
                key={label}
                type="button"
                role="tab"
                aria-selected={active}
                className={`filter-pill ${active ? 'active' : ''}`}
                onClick={() => setEvidenceFilter(label)}
              >
                {label}
              </button>
            );
          })}
        </div>

        <div className="skills-grid">
          {visibleGroups.map((group, idx) => (
            <ScrollReveal key={group.category} delay={idx * 60}>
              <div className="skill-card interactive-card">
                <div>
                  <div className="skill-card-top">
                    <h3 className="skill-card-title">{group.category}</h3>
                    <span className={getEvidenceBadgeClass(group.evidence)}>{group.evidence}</span>
                  </div>
                  <p className="skill-card-desc">{group.description}</p>
                </div>

                <div className="tag-row">
                  {group.skills.map((skill) => (
                    <span key={skill} className="tech-tag interactive-tag">
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}