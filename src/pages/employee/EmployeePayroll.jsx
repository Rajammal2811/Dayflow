import React from 'react';
import { DollarSign, FileText, TrendingUp, Download } from 'lucide-react';

const EmployeePayroll = () => {
  return (
    <div className="emp-placeholder-page">
      <div className="emp-placeholder-icon">
        <DollarSign size={48} />
      </div>
      <h1 className="emp-placeholder-title">Payroll</h1>
      <p className="emp-placeholder-desc">
        View salary breakdowns, download payslips, and track your earnings history.
        <br />
        This section is coming soon.
      </p>
      <div className="emp-placeholder-features">
        <div className="emp-placeholder-feature">
          <FileText size={16} /> Payslips
        </div>
        <div className="emp-placeholder-feature">
          <TrendingUp size={16} /> Salary History
        </div>
        <div className="emp-placeholder-feature">
          <DollarSign size={16} /> Tax & Deductions
        </div>
        <div className="emp-placeholder-feature">
          <Download size={16} /> Download Reports
        </div>
      </div>
    </div>
  );
};

export default EmployeePayroll;
