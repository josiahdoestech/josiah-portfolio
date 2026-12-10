import React, { useEffect, useState } from 'react';

export default function LoadSplash({ brandText = 'JosiahDoesTech' }) {
  const [phase, setPhase] = useState('enter'); // 'enter' -> 'exit' -> 'done'

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) {
      setPhase('done');
      return;
    }

    const exitTimer = setTimeout(() => {
      setPhase('exit');
    }, 1150);

    const doneTimer = setTimeout(() => {
      setPhase('done');
    }, 1650);

    return () => {
      clearTimeout(exitTimer);
      clearTimeout(doneTimer);
    };
  }, []);

  if (phase === 'done') return null;

  return (
    <div
      className={`jdt-splash ${phase === 'exit' ? 'is-exiting' : ''}`}
      aria-hidden="true"
    >
      <div className="jdt-splash-glow" />
      <div className="jdt-splash-inner">
        <span className="jdt-splash-tag">// INITIALIZING</span>
        <div className="jdt-splash-wordmark">
          <span>Josiah</span>
          <span className="jdt-accent">Does</span>
          <span>Tech</span>
        </div>
        <div className="jdt-splash-bar">
          <div className="jdt-splash-bar-fill" />
        </div>
      </div>
    </div>
  );
}