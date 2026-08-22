import React from 'react';
import { NavLink } from 'react-router-dom';
import {
  LayoutDashboard,
  Users,
  Clock,
  Calendar,
  DollarSign,
  FileBarChart,
  Shield,
  X,
  LogOut,
} from 'lucide-react';

const adminNavItems = [
  { to: '/admin/dashboard', icon: LayoutDashboard, label: 'Dashboard' },
  { to: '/admin/employees', icon: Users, label: 'Employees' },
  { to: '/admin/attendance', icon: Clock, label: 'Attendance' },
  { to: '/admin/leave', icon: Calendar, label: 'Leave Management' },
  { to: '/admin/payroll', icon: DollarSign, label: 'Payroll' },
  { to: '/admin/reports', icon: FileBarChart, label: 'Reports' },
];

const AdminSidebar = ({ isOpen, onClose }) => {
  return (
    <>
      <div
        className={`app-sidebar-overlay ${isOpen ? 'app-sidebar-overlay--open' : ''}`}
        onClick={onClose}
        aria-label="Close sidebar overlay"
      />

      <aside className={`app-sidebar ${isOpen ? 'app-sidebar--open' : ''}`}>
        {/* Brand Header */}
        <div className="app-sidebar-header">
          <NavLink to="/admin/dashboard" className="app-sidebar-brand">
            <div className="app-sidebar-logo-icon">
              <Shield size={20} />
            </div>
            <span className="app-sidebar-brand-name">
              Dayflow <span className="app-sidebar-brand-badge">Admin</span>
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
          <div className="app-sidebar-avatar" style={{ background: 'linear-gradient(135deg, #1e40af, #3b82f6)' }}>
            AD
          </div>
          <div className="app-sidebar-user-info">
            <p className="app-sidebar-user-name">Suresh Kumar</p>
            <p className="app-sidebar-user-role">HR Admin / Director</p>
          </div>
        </div>

        {/* Navigation */}
        <nav className="app-sidebar-nav">
          <p className="app-sidebar-nav-section">Administration</p>
          <ul className="app-sidebar-nav-list">
            {adminNavItems.map(({ to, icon: Icon, label }) => (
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

export default AdminSidebar;
