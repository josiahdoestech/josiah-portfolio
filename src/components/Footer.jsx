import React from 'react';
import { ArrowUp } from 'lucide-react';
import { PROFILE } from '../data/portfolioData';

export default function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="site-footer">
      <div className="container footer-inner">
        <div>
          &copy; {year} {PROFILE.fullName}. Built with React &amp; Vite.
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
          <span>{PROFILE.location}</span>
          <a href="#home" className="back-to-top" aria-label="Back to top">
            <ArrowUp size={14} />
            <span>Top</span>
          </a>
        </div>
      </div>
    </footer>
  );
}
