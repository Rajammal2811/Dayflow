import React from 'react';
import { Menu, Bell, Search } from 'lucide-react';
import { mockCurrentEmployee } from '../../data/employeesData';

const EmployeeHeader = ({ onMenuToggle, title = 'Employee Portal' }) => {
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
          placeholder="Search portal..."
          className="app-header-search-input"
          aria-label="Search portal"
        />
      </div>

      <div className="app-header-right">
        <button className="app-header-notif-btn" aria-label="Notifications">
          <Bell size={18} />
          <span className="app-header-notif-badge">3</span>
        </button>

        <div className="app-header-user-profile">
          <div className="app-header-user-avatar">{mockCurrentEmployee.avatar}</div>
          <div className="app-header-user-meta">
            <span className="app-header-user-name">{mockCurrentEmployee.fullName}</span>
            <span className="app-header-user-role">{mockCurrentEmployee.department}</span>
          </div>
        </div>
      </div>
    </header>
  );
};

export default EmployeeHeader;
