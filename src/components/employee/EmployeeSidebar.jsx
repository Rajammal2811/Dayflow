import React from 'react';
import { NavLink } from 'react-router-dom';
import {
  LayoutDashboard,
  User,
  Clock,
  Calendar,
  DollarSign,
  Briefcase,
  X,
  LogOut,
} from 'lucide-react';
import { mockCurrentEmployee } from '../../data/employeesData';

const navItems = [
  { to: '/employee/dashboard', icon: LayoutDashboard, label: 'Dashboard' },
  { to: '/employee/profile', icon: User, label: 'My Profile' },
  { to: '/employee/attendance', icon: Clock, label: 'Attendance' },
  { to: '/employee/leave', icon: Calendar, label: 'Leave Management' },
  { to: '/employee/payroll', icon: DollarSign, label: 'Payroll' },
];

const EmployeeSidebar = ({ isOpen, onClose }) => {
  return (
    <>
      <div
        className={`app-sidebar-overlay ${isOpen ? 'app-sidebar-overlay--open' : ''}`}
        onClick={onClose}
        aria-label="Close sidebar overlay"
      />

      <aside className={`app-sidebar ${isOpen ? 'app-sidebar--open' : ''}`}>
        {/* Brand */}
        <div className="app-sidebar-header">
          <NavLink to="/employee/dashboard" className="app-sidebar-brand">
            <div className="app-sidebar-logo-icon">
              <Briefcase size={20} />
            </div>
            <span className="app-sidebar-brand-name">
              Dayflow <span className="app-sidebar-brand-badge">Employee</span>
            </span>
          </NavLink>
          <button
            className="app-sidebar-close"
            onClick={onClose}
            aria-label="Close sidebar"
          >
            <X size={18} />
          </button>
        </div>

        {/* User Card */}
        <div className="app-sidebar-user">
          <div className="app-sidebar-avatar">{mockCurrentEmployee.avatar}</div>
          <div className="app-sidebar-user-info">
            <p className="app-sidebar-user-name">{mockCurrentEmployee.fullName}</p>
            <p className="app-sidebar-user-role">{mockCurrentEmployee.designation}</p>
          </div>
        </div>

        {/* Navigation */}
        <nav className="app-sidebar-nav">
          <p className="app-sidebar-nav-section">Main Menu</p>
          <ul className="app-sidebar-nav-list">
            {navItems.map(({ to, icon: Icon, label }) => (
              <li key={to}>
                <NavLink
                  to={to}
                  className={({ isActive }) =>
                    `app-sidebar-nav-item ${isActive ? 'app-sidebar-nav-item--active' : ''}`
                  }
                  onClick={onClose}
                >
                  <Icon size={18} />
                  <span>{label}</span>
                </NavLink>
              </li>
            ))}
          </ul>
        </nav>

        {/* Logout Footer */}
        <div className="app-sidebar-footer">
          <NavLink to="/login" className="app-sidebar-logout-btn">
            <LogOut size={18} />
            <span>Sign Out</span>
          </NavLink>
        </div>
      </aside>
    </>
  );
};

export default EmployeeSidebar;
