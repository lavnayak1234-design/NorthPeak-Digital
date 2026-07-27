import React from 'react';
import { FaLayerGroup, FaBolt, FaInfinity, FaShieldAlt, FaGlobe, FaCubes } from 'react-icons/fa';

const clients = [
  { name: 'Apex Dynamics', icon: FaLayerGroup },
  { name: 'Pulse Health', icon: FaBolt },
  { name: 'Veloce Labs', icon: FaInfinity },
  { name: 'Quantum AI', icon: FaCubes },
  { name: 'Zenith Capital', icon: FaShieldAlt },
  { name: 'NovaPay', icon: FaGlobe },
];

const TrustedBy = () => {
  return (
    <section className="trusted-section" aria-label="Trusted Clients">
      <div className="container">
        <p className="trusted-label">Trusted by Industry Pioneers &amp; Fast-Growing Tech Brands</p>
      </div>
      
      <div className="marquee-container">
        {/* Render twice for seamless loop */}
        <div className="marquee-track">
          {clients.concat(clients).concat(clients).map((client, index) => {
            const Icon = client.icon;
            return (
              <div key={index} className="client-logo">
                <Icon style={{ color: 'var(--accent-primary)' }} />
                <span>{client.name}</span>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default TrustedBy;
