import React from 'react';
import { FaCheck } from 'react-icons/fa';
import SectionHeader from '../components/SectionHeader';
import Button from '../components/Button';

const plans = [
  {
    name: 'Basic',
    price: '$4,500',
    period: '/ project',
    description: 'Perfect for small businesses.',
    featured: false,
    buttonText: 'Get Started',
    buttonVariant: 'secondary',
    features: [
      'Custom React + Vite single-page app',
      'Mobile-first responsive design',
      'Essential GSAP micro-animations',
      'SEO & OpenGraph meta tags',
      'Lighthouse 95+ performance guarantee',
      '2 Weeks sprint delivery'
    ]
  },
  {
    name: 'Standard',
    price: '$9,800',
    period: '/ project',
    description: 'Ideal for growing companies.',
    featured: true,
    popularBadge: 'Most Popular',
    buttonText: 'Start Growth Sprint',
    buttonVariant: 'primary',
    features: [
      'Multi-page full-stack web application',
      'Bespoke design system & component library',
      'Advanced GSAP & canvas animations',
      'CMS / API & database integration',
      'Accessibility WCAG AA compliance',
      'Priority code review & 30-day support',
      '4 Weeks sprint delivery'
    ]
  },
  {
    name: 'Premium',
    price: '$18,500+',
    period: '/ project',
    description: 'Best for enterprise solutions.',
    featured: false,
    buttonText: 'Contact Sales',
    buttonVariant: 'secondary',
    features: [
      'End-to-end web & native mobile applications',
      'Custom AI / ML workflow integration',
      'Dedicated lead architect & UX lead',
      'Serverless cloud & DevOps setup',
      'Custom SLA & 24/7 incident monitoring',
      'Security audit & penetration testing'
    ]
  }
];

const Pricing = () => {
  return (
    <section id="pricing" className="section" style={{ background: 'var(--bg-secondary)' }}>
      <div className="container">
        <SectionHeader
          badge="Transparent Investment"
          title="Predictable Pricing for High Outcomes"
          subtitle="Clear project scopes with zero surprise fees. High-impact engineering tailored to your growth phase."
        />

        <div className="pricing-grid">
          {plans.map((plan, index) => (
            <div
              key={index}
              className={`pricing-card ${plan.featured ? 'featured' : ''}`}
            >
              {plan.featured && (
                <div className="popular-badge">{plan.popularBadge}</div>
              )}

              <div className="pricing-header">
                <h3>{plan.name}</h3>
                <p>{plan.description}</p>
              </div>

              <div className="pricing-price">
                {plan.price} <span>{plan.period}</span>
              </div>

              <ul className="pricing-features">
                {plan.features.map((feature, i) => (
                  <li key={i} className="feature-item">
                    <FaCheck className="feature-icon" />
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>

              <Button
                href="#contact"
                variant={plan.buttonVariant}
                style={{ width: '100%' }}
              >
                {plan.buttonText}
              </Button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Pricing;
