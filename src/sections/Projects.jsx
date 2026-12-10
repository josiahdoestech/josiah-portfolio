import React, { useState } from 'react';
import { Lock, ArrowRight, ChevronDown, ExternalLink, Github } from 'lucide-react';
import SectionHeader from '../components/SectionHeader';
import ScrollReveal from '../components/ScrollReveal';
import { CASE_STUDIES } from '../data/portfolioData';

const FILTERS = ['All', 'Security & IAM', 'Operations & Observability', 'Backend & APIs'];

export default function Projects() {
  const [selectedFilter, setSelectedFilter] = useState('All');
  const [openDetails, setOpenDetails] = useState({ 'kafka-security-hardening': false });

  const filteredStudies =
    selectedFilter === 'All'
      ? CASE_STUDIES
      : CASE_STUDIES.filter((s) => s.category === selectedFilter);

  const toggleDetails = (id) => {
    setOpenDetails((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  return (
    <section id="projects" className="section">
      <div className="container">
        <ScrollReveal>
          <SectionHeader
            eyebrow="03 · Selected Case Studies"
            title="Enterprise Systems & Security Implementations"
            subtitle="Filter by domain or inspect architectural flows and trade-offs across sanitized enterprise banking case studies and engineering utilities."
          />
        </ScrollReveal>

        <div className="filter-bar" role="tablist" aria-label="Filter case studies by domain">
          {FILTERS.map((filter) => {
            const active = selectedFilter === filter;
            return (
              <button
                key={filter}
                type="button"
                role="tab"
                aria-selected={active}
                className={`filter-pill ${active ? 'active' : ''}`}
                onClick={() => setSelectedFilter(filter)}
              >
                {filter}
              </button>
            );
          })}
        </div>

        <div className="projects-grid">
          {filteredStudies.map((study, idx) => {
            const isOpen = Boolean(openDetails[study.id]);
            return (
              <ScrollReveal key={study.id} delay={idx * 70}>
                <article className="case-card interactive-card">
                  <div className="case-header">
                    <div>
                      <div className="case-category">{study.categoryLabel}</div>
                      <h3 className="case-title">{study.title}</h3>
                    </div>

                    <div className="case-sanitized-badge" title={study.sanitizationNote}>
                      <Lock size={13} />
                      <span>{study.repoUrl ? 'Sanitized Workflow' : 'Sanitized Enterprise Case Study'}</span>
                    </div>
                  </div>

                  <p className="case-overview">{study.overview}</p>

                  <div className="arch-flow" aria-label="System Architecture Flow">
                    {study.architecture.map((node, index) => (
                      <React.Fragment key={node}>
                        <span className="arch-node">{node}</span>
                        {index < study.architecture.length - 1 && (
                          <ArrowRight size={15} className="arch-arrow pulse-arrow" aria-hidden="true" />
                        )}
                      </React.Fragment>
                    ))}
                  </div>

                  <button
                    type="button"
                    className="expand-toggle-btn"
                    aria-expanded={isOpen}
                    onClick={() => toggleDetails(study.id)}
                  >
                    <span>{isOpen ? 'Collapse case study breakdown' : 'Expand problem, approach & outcome'}</span>
                    <ChevronDown
                      size={16}
                      className={`chevron-icon ${isOpen ? 'rotated' : ''}`}
                    />
                  </button>

                  <div className={`collapsible-panel ${isOpen ? 'expanded' : ''}`}>
                    <div className="collapsible-inner">
                      <div className="case-details-grid">
                        <div className="case-detail-block">
                          <h4>Problem &amp; Requirement</h4>
                          <p>{study.problem}</p>
                        </div>

                        <div className="case-detail-block">
                          <h4>Role &amp; Contribution</h4>
                          <p>{study.role}</p>
                        </div>

                        <div className="case-detail-block">
                          <h4>Technical Approach</h4>
                          <p>{study.approach}</p>
                        </div>

                        <div className="case-detail-block">
                          <h4>Operational Outcome &amp; Trade-offs</h4>
                          <p>
                            {study.outcome} {study.tradeoffs}
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>

                  {(study.repoUrl || study.externalUrl) && (
                    <div style={{ display: 'flex', flexWrap: 'wrap', gap: '10px', marginBottom: '16px' }}>
                      {study.repoUrl && (
                        <a
                          href={study.repoUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="btn btn-glass btn-animated"
                          style={{ padding: '7px 14px', fontSize: '0.82rem' }}
                        >
                          <Github size={15} />
                          <span>View on GitHub</span>
                        </a>
                      )}
                      {study.externalUrl && (
                        <a
                          href={study.externalUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="btn btn-glass btn-animated"
                          style={{ padding: '7px 14px', fontSize: '0.82rem' }}
                        >
                          <ExternalLink size={15} />
                          <span>{study.externalLabel || 'Open Link'}</span>
                        </a>
                      )}
                    </div>
                  )}

                  <div className="tag-row" aria-label="Tools and technologies">
                    {study.tools.map((tool) => (
                      <span key={tool} className="tech-tag interactive-tag">
                        {tool}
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