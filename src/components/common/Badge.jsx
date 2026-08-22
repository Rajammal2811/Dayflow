import React from 'react';

const Badge = ({ variant = 'info', children, icon: Icon, className = '' }) => {
  // variants: success, warning, danger, info, neutral, purple
  return (
    <span className={`ui-badge ui-badge--${variant} ${className}`}>
      {Icon && <Icon size={12} className="ui-badge-icon" />}
      {children}
    </span>
  );
};

export default Badge;
