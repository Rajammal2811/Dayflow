import React from 'react';
import { ArrowRight } from 'lucide-react';

/**
 * QuickActionCard – a clickable quick-action tile.
 *
 * Props:
 *  - icon    React element  (Lucide icon)
 *  - label   string         Action title
 *  - desc    string         Short description
 *  - accent  string         CSS color accent variable
 *  - onClick function       Click handler (optional)
 */
const QuickActionCard = ({ icon, label, desc, accent = '--emp-accent-purple', onClick }) => {
  return (
    <button
      className="quick-action-card"
      style={{ '--card-accent': `var(${accent})` }}
      onClick={onClick}
      type="button"
    >
      <div className="quick-action-icon-wrap">{icon}</div>
      <div className="quick-action-body">
        <p className="quick-action-label">{label}</p>
        <p className="quick-action-desc">{desc}</p>
      </div>
      <ArrowRight size={16} className="quick-action-arrow" />
    </button>
  );
};

export default QuickActionCard;
