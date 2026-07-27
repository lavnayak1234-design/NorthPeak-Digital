import React from 'react';
import { FaLaptopCode, FaCode, FaMobileAlt, FaCloud, FaBrain, FaTachometerAlt } from 'react-icons/fa';
import SectionHeader from '../components/SectionHeader';

const services = [
  {
    icon: FaLaptopCode,
    title: "Website Design",
    description:
      "Modern and responsive websites designed to deliver a smooth user experience across all devices.",
  },

  {
    icon: FaCode,
    title: "Web Development",
    description:
      "Fast, secure and scalable websites built with modern technologies like React and JavaScript.",
  },
  {
    icon: FaMobileAlt,
    title: "UI/UX Design",
    description:
      "Clean user interfaces and intuitive user experiences focused on simplicity and usability.",
  },
  {
    icon: FaCloud,
   title: "E-commerce Solutions",
    description:
      "Professional online stores with secure checkout, product management and responsive layouts.",
  },
  {
    icon: FaBrain,
    title: "SEO Optimization",
    description:
      "Improve your website visibility with clean code, fast loading speed and SEO best practices.",
  },
  {
    icon: FaTachometerAlt,
    title: "Website Maintenance",
    description:
      "Regular updates, bug fixing and performance improvements to keep your website running smoothly.",
  },
];

const Services = () => {
  return (
    <section id="services" className="section">
      <div className="container">
        <SectionHeader
          badge="Core Capabilities"
          title="Engineered for Scalability & Conversion"
          subtitle="We deliver end-to-end digital solutions that combine modern aesthetics with robust engineering."
        />

        <div className="services-grid">
          {services.map((service, index) => {
            const Icon = service.icon;
            return (
              <div key={index} className="service-card">
                <div className="service-icon-box">
                  <Icon />
                </div>
                <h3>{service.title}</h3>
                <p>{service.description}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Services;
