import React, { useEffect, useState, useRef } from 'react';
import './HowItWorks.css';

const steps = [
  {
    number: '01',
    title: 'Crie sua campanha',
    desc: 'Configure rapidamente com objetivos claros para o seu negócio.',
  },
  {
    number: '02',
    title: 'Defina seu público',
    desc: 'Segmente por idade, local, interesses e comportamento.',
  },
  {
    number: '03',
    title: 'Publique anúncios',
    desc: 'Lance nos principais canais digitais em poucos cliques.',
  },
  {
    number: '04',
    title: 'Receba leads',
    desc: 'Acompanhe resultados e receba contatos em tempo real.',
  },
];

const HowItWorks = () => {
  const sectionRef = useRef(null);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      if (!sectionRef.current) return;
      const rect = sectionRef.current.getBoundingClientRect();
      const vh = window.innerHeight;
      let p = ((vh * 0.9 - rect.top) / (vh * 0.75)) * 100;
      setProgress(Math.max(0, Math.min(100, p)));
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <section className="hiw-section" ref={sectionRef}>
      {/* Header */}
      <div className="hiw-header">
        <p className="hiw-eyebrow">Como funciona</p>
        <h2 className="hiw-title">
          Do zero ao primeiro lead{' '}
          <span className="hiw-gradient">em minutos</span>
        </h2>
      </div>

      {/* Timeline */}
      <div className="hiw-timeline">
        {/* Track */}
        <div className="hiw-track">
          <div className="hiw-track-fill" style={{ width: `${progress}%` }} />
          <div className="hiw-track-dot" style={{ left: `${progress}%` }} />
        </div>

        {/* Steps */}
        <div className="hiw-steps">
          {steps.map((step, i) => {
            const threshold = (i / (steps.length - 1)) * 100;
            const active = progress >= threshold;
            return (
              <div key={i} className={`hiw-step${active ? ' active' : ''}`}>
                {/* Bubble */}
                <div className="hiw-bubble">
                  <span className="hiw-num">{step.number}</span>
                  {active && <span className="hiw-ring" />}
                </div>
                {/* Info */}
                <div className="hiw-info">
                  <h3 className="hiw-step-title">{step.title}</h3>
                  <p className="hiw-step-desc">{step.desc}</p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default HowItWorks;
