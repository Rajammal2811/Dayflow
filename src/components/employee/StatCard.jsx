import React from 'react';
import { TrendingUp, TrendingDown } from 'lucide-react';

/**
 * StatCard – a single KPI tile on the Employee Dashboard.
 *
 * Props:
 *  - icon       React element  (Lucide icon)
 *  - label      string         Card title
 *  - value      string|number  Primary metric value
 *  - sub        string         Secondary detail text (optional)
 *  - trend      'up'|'down'    Direction indicator (optional)
 *  - trendVal   string         Trend percentage text (optional)
 *  - accent     string         CSS variable name for the card accent color (optional)
 */
const StatCard = ({ icon, label, value, sub, trend, trendVal, accent = '--emp-accent-purple' }) => {
  return (
    <div className="stat-card" style={{ '--card-accent': `var(${accent})` }}>
      <div className="stat-card-header">
        <div className="stat-card-icon-wrap">{icon}</div>
        {trend && (
          <span className={`stat-card-trend stat-card-trend--${trend}`}>
            {trend === 'up' ? <TrendingUp size={12} /> : <TrendingDown size={12} />}
            {trendVal}
          </span>
        )}
      </div>
      <div className="stat-card-body">
        <p className="stat-card-label">{label}</p>
        <p className="stat-card-value">{value}</p>
        {sub && <p className="stat-card-sub">{sub}</p>}
      </div>
      <div className="stat-card-glow" />
    </div>
  );
};

export default StatCard;
