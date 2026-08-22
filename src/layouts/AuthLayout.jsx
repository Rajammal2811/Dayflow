import React from 'react';
import { Outlet } from 'react-router-dom';
import { Briefcase, Users, Shield, Award } from 'lucide-react';

const AuthLayout = () => {
  return (
    <div className="auth-layout">
      {/* Brand Side Panel */}
      <div className="auth-brand-side">
        <div className="auth-brand-content">
          <div className="auth-logo-group">
            <div className="auth-logo-icon">
              <Briefcase size={28} />
            </div>
            <span className="auth-logo-text">Dayflow <span className="logo-accent">HRMS</span></span>
          </div>

          <div className="auth-hero-text">
            <h1>Manage your workforce with absolute clarity.</h1>
            <p>A unified portal designed for employee experience, attendance tracking, leave management, and robust organizational analytics.</p>
          </div>

          <div className="auth-features-list">
            <div className="auth-feature-item">
              <div className="auth-feature-icon">
                <Users size={18} />
              </div>
              <div>
                <h4>Employee Management</h4>
                <p>Track directories, department profiles, and key documents.</p>
              </div>
            </div>

            <div className="auth-feature-item">
              <div className="auth-feature-icon">
                <Shield size={18} />
              </div>
              <div>
                <h4>Secure Admin Controls</h4>
                <p>Role-based access permissions built directly into your workspace.</p>
              </div>
            </div>

            <div className="auth-feature-item">
              <div className="auth-feature-icon">
                <Award size={18} />
              </div>
              <div>
                <h4>Growth & Performance</h4>
                <p>Monitor career goals, performance reviews, and achievements.</p>
              </div>
            </div>
          </div>
        </div>

        <div className="auth-footer-text">
          &copy; {new Date().getFullYear()} Dayflow HRMS. All rights reserved.
        </div>
      </div>

      {/* Form Side Panel */}
      <div className="auth-form-side">
        <Outlet />
      </div>
    </div>
  );
};

export default AuthLayout;
