import React from 'react';
import { TrendingUp, TrendingDown } from 'lucide-react';

const StatCard = ({ icon: Icon, label, value, subtext, trend, trendValue, color = 'blue' }) => {
  return (
    <div className={`ui-stat-card ui-stat-card--${color}`}>
      <div className="ui-stat-card-top">
        <div className="ui-stat-card-icon-wrap">
          {Icon && <Icon size={20} />}
        </div>
        {trend && (
          <span className={`ui-stat-trend ui-stat-trend--${trend}`}>
            {trend === 'up' ? <TrendingUp size={12} /> : <TrendingDown size={12} />}
            {trendValue}
          </span>
        )}
      </div>
      <div className="ui-stat-card-main">
        <p className="ui-stat-label">{label}</p>
        <h3 className="ui-stat-value">{value}</h3>
        {subtext && <p className="ui-stat-subtext">{subtext}</p>}
      </div>
    </div>
  );
};

export default StatCard;
