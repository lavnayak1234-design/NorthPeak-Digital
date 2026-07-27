import React, { useEffect } from 'react';
import { FaTimes, FaExternalLinkAlt, FaCheckCircle } from 'react-icons/fa';
import Button from './Button';

const PortfolioModal = ({ item, onClose }) => {
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };
    if (item) {
      document.body.style.overflow = 'hidden';
      window.addEventListener('keydown', handleKeyDown);
    }
    return () => {
      document.body.style.overflow = 'unset';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [item, onClose]);

  if (!item) return null;

  return (
    <div 
      className="modal-overlay active" 
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-title"
    >
      <div 
        className="modal-content" 
        onClick={(e) => e.stopPropagation()}
      >
        <button 
          className="modal-close" 
          onClick={onClose}
          aria-label="Close dialog"
        >
          <FaTimes />
        </button>

        <div style={{ borderRadius: '12px', overflow: 'hidden', marginBottom: '24px', aspectRatio: '16/9' }}>
          <img 
            src={item.image} 
            alt={item.title} 
            style={{ width: '100%', height: '100%', objectFit: 'cover' }} 
          />
        </div>

        <span className="badge" style={{ marginBottom: '12px' }}>{item.category}</span>
        <h3 id="modal-title" style={{ fontSize: '1.8rem', marginBottom: '16px' }}>{item.title}</h3>
        <p style={{ color: 'var(--text-secondary)', marginBottom: '24px', lineHeight: '1.7' }}>
          {item.longDescription || item.description}
        </p>

        {item.highlights && (
          <div style={{ marginBottom: '24px' }}>
            <h4 style={{ fontSize: '1.1rem', marginBottom: '12px', color: 'var(--text-primary)' }}>Key Deliverables & Stack</h4>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '12px' }}>
              {item.highlights.map((highlight, idx) => (
                <div key={idx} style={{ display: 'flex', alignItems: 'center', gap: '8px', color: 'var(--text-secondary)', fontSize: '0.9rem' }}>
                  <FaCheckCircle style={{ color: 'var(--accent-secondary)' }} />
                  <span>{highlight}</span>
                </div>
              ))}
            </div>
          </div>
        )}

        <div style={{ display: 'flex', gap: '16px', marginTop: '32px' }}>
          <Button href="#contact" variant="primary" onClick={onClose} icon={FaExternalLinkAlt}>
            Request Similar Project
          </Button>
          <Button variant="secondary" onClick={onClose}>
            Close Window
          </Button>
        </div>
      </div>
    </div>
  );
};

export default PortfolioModal;
