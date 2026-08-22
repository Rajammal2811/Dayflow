import React, { useState } from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import EmployeeSidebar from '../components/employee/EmployeeSidebar';
import EmployeeHeader from '../components/employee/EmployeeHeader';

const pageTitles = {
  '/employee/dashboard': 'Employee Dashboard',
  '/employee/profile': 'My Profile',
  '/employee/attendance': 'Attendance Log',
  '/employee/leave': 'Leave Management',
  '/employee/payroll': 'Payroll & Salary Slips',
};

const EmployeeLayout = () => {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const location = useLocation();
  const currentTitle = pageTitles[location.pathname] || 'Employee Portal';

  return (
    <div className="app-layout">
      <EmployeeSidebar
        isOpen={sidebarOpen}
        onClose={() => setSidebarOpen(false)}
      />
      <div className="app-main">
        <EmployeeHeader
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

export default EmployeeLayout;
