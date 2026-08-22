import React from 'react';
import { Menu, Bell, Search, ChevronDown } from 'lucide-react';

const EmployeeHeader = ({ onMenuToggle }) => {
  const currentDate = new Date().toLocaleDateString('en-IN', {
    weekday: 'long',
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });

  return (
    <header className="emp-header">
      {/* Left: Menu + Breadcrumb */}
      <div className="emp-header-left">
        <button
          className="emp-header-menu-btn"
          onClick={onMenuToggle}
          aria-label="Toggle sidebar"
        >
          <Menu size={20} />
        </button>
        <div className="emp-header-breadcrumb">
          <span className="emp-header-breadcrumb-root">Employee Portal</span>
          <span className="emp-header-breadcrumb-sep">/</span>
          <span className="emp-header-breadcrumb-current">Dashboard</span>
        </div>
      </div>

      {/* Center: Search */}
      <div className="emp-header-search">
        <Search size={16} className="emp-header-search-icon" />
        <input
          type="text"
          placeholder="Search…"
          className="emp-header-search-input"
          aria-label="Search"
        />
      </div>

      {/* Right: Date, Notifications, Avatar */}
      <div className="emp-header-right">
        <span className="emp-header-date">{currentDate}</span>

        <button className="emp-header-notif-btn" aria-label="Notifications">
          <Bell size={18} />
          <span className="emp-header-notif-badge">3</span>
        </button>

        <div className="emp-header-user">
          <div className="emp-header-avatar">RS</div>
          <div className="emp-header-user-info">
            <p className="emp-header-user-name">Rajammal S.</p>
            <p className="emp-header-user-role">Software Engineer</p>
          </div>
          <ChevronDown size={14} className="emp-header-user-chevron" />
        </div>
      </div>
    </header>
  );
};

export default EmployeeHeader;
