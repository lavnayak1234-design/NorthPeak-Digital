import React from 'react';
import SectionHeader from '../components/SectionHeader';

const steps = [
  {
    number: '01',
    title: 'Discovery & Audit',
    description: 'We analyze your market position, technical requirements, user personas, and KPIs to map out clear measurable project goals.',
  },
  {
    number: '02',
    title: 'Strategic Planning',
    description: 'We construct full wireframes, component design systems, system architecture diagrams, and a sprint roadmap with zero guesswork.',
  },
  {
    number: '03',
    title: 'Agile Development',
    description: 'Iterative sprint execution with clean React code, automated test integration, daily push updates, and weekly client reviews.',
  },
  {
    number: '04',
    title: 'Launch & Scale',
    description: 'Seamless cloud deployment, Lighthouse optimization, monitoring alerts setup, and post-launch hyper-care support.',
  },
];

const Process = () => {
  return (
    <section id="process" className="section" style={{ background: 'var(--bg-secondary)' }}>
      <div className="container">
        <SectionHeader
          badge="Execution Methodology"
          title="From Concept to High-Impact Launch"
          subtitle="Our battle-tested 4-step framework guarantees on-time delivery without compromising quality."
        />

        <div className="process-timeline">
          {steps.map((step, index) => (
            <div key={index} className="process-step">
              <div className="step-number">{step.number}</div>
              <h3>{step.title}</h3>
              <p>{step.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Process;
