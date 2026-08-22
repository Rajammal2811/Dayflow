import React from 'react';
import { Menu, Bell, Search, Shield } from 'lucide-react';

const AdminHeader = ({ onMenuToggle, title = 'Admin Portal' }) => {
  return (
    <header className="app-header">
      <div className="app-header-left">
        <button
          className="app-header-menu-toggle"
          onClick={onMenuToggle}
          aria-label="Toggle navigation menu"
        >
          <Menu size={20} />
        </button>
        <h2 className="app-header-title">{title}</h2>
      </div>

      <div className="app-header-search">
        <Search size={16} className="app-header-search-icon" />
        <input
          type="text"
          placeholder="Search employees, records..."
          className="app-header-search-input"
          aria-label="Search HRMS"
        />
      </div>

      <div className="app-header-right">
        <button className="app-header-notif-btn" aria-label="Admin Notifications">
          <Bell size={18} />
          <span className="app-header-notif-badge">5</span>
        </button>

        <div className="app-header-user-profile">
          <div className="app-header-user-avatar" style={{ background: 'linear-gradient(135deg, #1e40af, #3b82f6)' }}>
            <Shield size={16} />
          </div>
          <div className="app-header-user-meta">
            <span className="app-header-user-name">Suresh Kumar</span>
            <span className="app-header-user-role">HR Administrator</span>
          </div>
        </div>
      </div>
    </header>
  );
};

export default AdminHeader;
