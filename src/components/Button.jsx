import React from 'react';

const Button = ({ 
  children, 
  variant = 'primary', 
  size = 'md', 
  href, 
  onClick, 
  type = 'button',
  ariaLabel,
  className = '',
  icon: Icon
}) => {
  const baseClass = `btn btn-${variant} ${size !== 'md' ? `btn-${size}` : ''} ${className}`.trim();

  if (href) {
    return (
      <a 
        href={href} 
        className={baseClass} 
        onClick={onClick}
        aria-label={ariaLabel}
      >
        {children}
        {Icon && <Icon className="btn-icon" />}
      </a>
    );
  }

  return (
    <button
      type={type}
      className={baseClass}
      onClick={onClick}
      aria-label={ariaLabel}
    >
      {children}
      {Icon && <Icon className="btn-icon" />}
    </button>
  );
};

export default Button;
