import React, { useState } from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import AdminSidebar from '../components/admin/AdminSidebar';
import AdminHeader from '../components/admin/AdminHeader';

const pageTitles = {
  '/admin/dashboard': 'Admin Dashboard Overview',
  '/admin/employees': 'Employee Directory & Management',
  '/admin/attendance': 'Organization Attendance Tracking',
  '/admin/leave': 'Leave Approval Management',
  '/admin/payroll': 'Payroll & Compensation',
  '/admin/reports': 'HR Analytics & Reports',
};

const AdminLayout = () => {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const location = useLocation();
  const currentTitle = pageTitles[location.pathname] || 'Admin Portal';

  return (
    <div className="app-layout">
      <AdminSidebar
        isOpen={sidebarOpen}
        onClose={() => setSidebarOpen(false)}
      />
      <div className="app-main">
        <AdminHeader
          title={currentTitle}
          onMenuToggle={() => setSidebarOpen((prev) => !prev)}
        />
        <main className="app-content">
          <Outlet />
        </main>
      </div>
    </div>
  );
};

export default AdminLayout;
