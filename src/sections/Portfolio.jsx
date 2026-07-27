import React, { useState } from 'react';
import { FaArrowRight } from 'react-icons/fa';
import SectionHeader from '../components/SectionHeader';
import PortfolioModal from '../components/PortfolioModal';

import fintechImg from '../assets/portfolio/fintech.jpg';
import saasImg from '../assets/portfolio/saas.jpg';
import ecommerceImg from '../assets/portfolio/ecommerce.jpg';
import healthImg from '../assets/portfolio/health.jpg';
import realestateImg from '../assets/portfolio/realestate.jpg';
import brandingImg from '../assets/portfolio/branding.jpg';

const projects = [
  {
    id: 1,
    title: 'Real Estate Landing Page',
    category: 'Web Apps',
    filterCategory: 'web',
    image: fintechImg,
    description: 'High-speed web dashboard for institutional digital asset trading and portfolio management.',
    longDescription: 'Aura Capital required a real-time crypto trading interface capable of processing sub-millisecond market feeds while maintaining fluid 60fps chart renders. Built with React, WebSockets, and custom WebGL visualization shaders.',
    highlights: ['Sub-10ms WebSocket Feeds', 'WebGL Chart Integration', 'Dark Theme Glassmorphism', 'Passed ISO27001 Security Audit']
  },
  {
    id: 2,
    title: 'Real Estate Landing Page',
    category: 'Web Apps',
    filterCategory: 'web',
    image: saasImg,
    description: 'Enterprise AI predictive analytics platform with customizable data widgets.',
    longDescription: 'Nexus AI wanted an intuitive dashboard enabling non-technical enterprise executives to run predictive machine learning workflows and inspect real-time anomaly telemetry.',
    highlights: ['Predictive ML Visualization', 'Role-Based Access Control', 'Tailored Dark Theme UI', 'Next.js & Node Backend']
  },
  {
    id: 3,
    title: 'Fitness Dashboard',
    category: 'Branding',
    filterCategory: 'branding',
    image: ecommerceImg,
    description: 'Bespoke headless e-commerce experience for an international haute couture label.',
    longDescription: 'Velour needed a ultra-premium online boutique matching their physical flagship stores. We delivered a headless Shopify application with smooth page transitions and instant product search.',
    highlights: ['Headless Shopify Storefront', 'Frictionless Checkout Flow', 'Sub-second Page Load Speed', '+42% Mobile Conversion Rate']
  },
  {
    id: 4,
    title: 'Travel Booking Website',
    category: 'Mobile',
    filterCategory: 'mobile',
    image: healthImg,
    description: 'Patient telemetry app with live biometric syncing and secure provider video calls.',
    longDescription: 'Pulse Care connects patients with remote doctors. Features HIPAA-compliant encrypted video streaming, bluetooth health monitor syncing, and smart appointment scheduling.',
    highlights: ['HIPAA-Compliant Encrypted Stream', 'Bluetooth IoT Device Sync', 'React Native Cross-Platform', '4.9 Star App Store Rating']
  },
  {
    id: 5,
    title: 'Fashion Store',
    category: 'Web Apps',
    filterCategory: 'web',
    image: realestateImg,
    description: 'Interactive 3D real estate spatial rendering engine for commercial developments.',
    longDescription: 'AeroSpace enables prospective buyers to take interactive 3D virtual tours of unbuilt high-rise real estate properties directly inside web browsers without plugins.',
    highlights: ['Three.js 3D Viewport Engine', 'Dynamic Lighting Shaders', 'Cross-Device VR Readiness', '85% Increase in Pre-Lease Signups']
  },
  {
    id: 6,
    title: 'Business Portfolio',
    category: 'Branding',
    filterCategory: 'branding',
    image: brandingImg,
    description: 'Complete digital brand language, 3D design system, and marketing platform.',
    longDescription: 'A comprehensive brand transformation for a leading Silicon Valley venture studio, including logo identity, motion guidelines, component library, and corporate web portal.',
    highlights: ['Unified Brand Guidelines', 'Custom Design System Tokens', 'Motion Graphics Package', '100% Accessible Web Guidelines']
  }
];

const categories = ['All', 'Web Apps', 'Mobile', 'Branding'];

const Portfolio = () => {
  const [activeFilter, setActiveFilter] = useState('All');
  const [selectedProject, setSelectedProject] = useState(null);

  const filteredProjects = activeFilter === 'All' 
    ? projects 
    : projects.filter(p => p.category === activeFilter);

  return (
    <section id="portfolio" className="section">
      <div className="container">
        <SectionHeader
          badge="Featured Works"
          title="Recent Engineering Highlights"
          subtitle="A showcase of digital products engineered with craftsmanship, speed, and strategic vision."
        />

        <div className="portfolio-filter" role="tablist" aria-label="Portfolio Category Filter">
          {categories.map((cat) => (
            <button
              key={cat}
              className={`filter-btn ${activeFilter === cat ? 'active' : ''}`}
              onClick={() => setActiveFilter(cat)}
              role="tab"
              aria-selected={activeFilter === cat}
            >
              {cat}
            </button>
          ))}
        </div>

        <div className="portfolio-grid">
          {filteredProjects.map((project) => (
            <div
              key={project.id}
              className="portfolio-card"
              onClick={() => setSelectedProject(project)}
              role="button"
              tabIndex={0}
              onKeyDown={(e) => e.key === 'Enter' && setSelectedProject(project)}
              aria-label={`View details for ${project.title}`}
            >
              <div className="portfolio-image-wrapper">
                <img
                  src={project.image}
                  alt={project.title}
                  className="portfolio-img"
                  loading="lazy"
                  decoding='async'
                />
                <div className="portfolio-overlay" />
              </div>
              <div className="portfolio-body">
                <span className="portfolio-category">{project.category}</span>
                <h3 className="portfolio-title">{project.title}</h3>
                <p className="portfolio-desc">{project.description}</p>
                <div className="portfolio-link">
                  <span>View Project Details</span>
                  <FaArrowRight style={{ fontSize: '0.8rem' }} />
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      <PortfolioModal
        item={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </section>
  );
};

export default Portfolio;
