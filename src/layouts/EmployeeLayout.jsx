import React, { useState } from 'react';
import { Outlet } from 'react-router-dom';
import '../styles/employee-dashboard.css';
import EmployeeSidebar from '../components/employee/EmployeeSidebar';
import EmployeeHeader from '../components/employee/EmployeeHeader';

const EmployeeLayout = () => {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  return (
    <div className="emp-layout">
      <EmployeeSidebar
        isOpen={sidebarOpen}
        onClose={() => setSidebarOpen(false)}
      />
      <div className="emp-layout-main">
        <EmployeeHeader onMenuToggle={() => setSidebarOpen((prev) => !prev)} />
        <main className="emp-layout-content">
          <Outlet />
        </main>
      </div>
    </div>
  );
};

export default EmployeeLayout;
