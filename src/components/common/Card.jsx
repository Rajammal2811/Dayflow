import React from 'react';

const Card = ({ title, subtitle, action, children, className = '', noPadding = false }) => {
  return (
    <div className={`ui-card ${className}`}>
      {(title || action) && (
        <div className="ui-card-header">
          <div>
            {title && <h3 className="ui-card-title">{title}</h3>}
            {subtitle && <p className="ui-card-subtitle">{subtitle}</p>}
          </div>
          {action && <div className="ui-card-action">{action}</div>}
        </div>
      )}
      <div className={`ui-card-body ${noPadding ? 'ui-card-body--no-padding' : ''}`}>
        {children}
      </div>
    </div>
  );
};

export default Card;
