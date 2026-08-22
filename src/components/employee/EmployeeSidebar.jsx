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
  Bell,
  ChevronRight,
} from 'lucide-react';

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
      {/* Overlay for mobile */}
      {isOpen && (
        <div
          className="emp-sidebar-overlay"
          onClick={onClose}
          aria-label="Close sidebar"
        />
      )}

      <aside className={`emp-sidebar ${isOpen ? 'emp-sidebar--open' : ''}`}>
        {/* Sidebar Header */}
        <div className="emp-sidebar-header">
          <div className="emp-sidebar-logo">
            <div className="emp-sidebar-logo-icon">
              <Briefcase size={20} />
            </div>
            <span className="emp-sidebar-logo-text">
              Dayflow <span className="emp-sidebar-logo-accent">HRMS</span>
            </span>
          </div>
          <button
            className="emp-sidebar-close"
            onClick={onClose}
            aria-label="Close sidebar"
          >
            <X size={18} />
          </button>
        </div>

        {/* Employee Avatar */}
        <div className="emp-sidebar-profile">
          <div className="emp-sidebar-avatar">
            <span>RS</span>
            <span className="emp-sidebar-avatar-status" />
          </div>
          <div className="emp-sidebar-profile-info">
            <p className="emp-sidebar-profile-name">Rajammal S.</p>
            <p className="emp-sidebar-profile-role">Software Engineer</p>
          </div>
          <button className="emp-sidebar-notif" aria-label="Notifications">
            <Bell size={16} />
            <span className="emp-sidebar-notif-badge">3</span>
          </button>
        </div>

        {/* Navigation */}
        <nav className="emp-sidebar-nav">
          <p className="emp-sidebar-nav-label">Main Menu</p>
          <ul className="emp-sidebar-nav-list">
            {navItems.map(({ to, icon: Icon, label }) => (
              <li key={to}>
                <NavLink
                  to={to}
                  className={({ isActive }) =>
                    `emp-sidebar-nav-item ${isActive ? 'emp-sidebar-nav-item--active' : ''}`
                  }
                  onClick={onClose}
                >
                  <Icon size={18} className="emp-sidebar-nav-icon" />
                  <span>{label}</span>
                  <ChevronRight size={14} className="emp-sidebar-nav-chevron" />
                </NavLink>
              </li>
            ))}
          </ul>
        </nav>

        {/* Footer */}
        <div className="emp-sidebar-footer">
          <button className="emp-sidebar-logout" aria-label="Logout">
            <LogOut size={16} />
            <span>Sign Out</span>
          </button>
        </div>
      </aside>
    </>
  );
};

export default EmployeeSidebar;
