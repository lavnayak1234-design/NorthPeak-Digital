import React from 'react';
import { FaCheckDouble, FaChartPie, FaUsers, FaBolt } from 'react-icons/fa';
import SectionHeader from '../components/SectionHeader';

const reasons = [
  {
    icon: FaCheckDouble,
    title: 'Clean Code & Architecture',
    description: 'We adhere to strict modular code design, comprehensive automated testing, and zero technical debt guaranteeing long-term agility.',
  },
  {
    icon: FaChartPie,
    title: 'Data-Driven UX Insights',
    description: 'Every layout, CTA placement, and interactive element is designed based on empirical user behavior research and conversion science.',
  },
  {
    icon: FaUsers,
    title: 'Direct Senior Engineering',
    description: 'No middle managers or juniors learning on your dime. You work directly with veteran lead engineers and senior product designers.',
  },
  {
    icon: FaBolt,
    title: 'Blazing Performance First',
    description: 'Optimized for instant initial render times, sub-100ms interaction latency, and perfect 95+ Lighthouse performance scores.',
  },
];

const WhyUs = () => {
  return (
    <section id="why-us" className="section" style={{ background: 'var(--bg-secondary)' }}>
      <div className="container">
        <SectionHeader
          badge="Why Choose Us"
          title="The NorthPeak Edge"
          subtitle="How we partner with tech creators to outpace competition and ship market-leading software."
        />

        <div className="why-grid">
          {reasons.map((reason, index) => {
            const Icon = reason.icon;
            return (
              <div key={index} className="why-card">
                <div className="why-icon-wrapper">
                  <Icon />
                </div>
                <div>
                  <h3>{reason.title}</h3>
                  <p>{reason.description}</p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default WhyUs;
