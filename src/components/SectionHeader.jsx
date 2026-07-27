import React from 'react';

const SectionHeader = ({ badge, title, subtitle, align = 'center', className = '' }) => {
  return (
    <div className={`section-header ${align === 'left' ? 'text-left' : ''} ${className}`}>
      {badge && <span className="badge">{badge}</span>}
      {title && <h2>{title}</h2>}
      {subtitle && <p>{subtitle}</p>}
    </div>
  );
};

export default SectionHeader;
