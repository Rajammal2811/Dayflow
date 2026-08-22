import React from 'react';
import { Calendar, FileText, CheckCircle, XCircle } from 'lucide-react';

const EmployeeLeave = () => {
  return (
    <div className="emp-placeholder-page">
      <div className="emp-placeholder-icon">
        <Calendar size={48} />
      </div>
      <h1 className="emp-placeholder-title">Leave Management</h1>
      <p className="emp-placeholder-desc">
        Apply for leaves, track your leave balance, and view approval status for all requests.
        <br />
        This section is coming soon.
      </p>
      <div className="emp-placeholder-features">
        <div className="emp-placeholder-feature">
          <FileText size={16} /> Apply for Leave
        </div>
        <div className="emp-placeholder-feature">
          <Calendar size={16} /> Leave Calendar
        </div>
        <div className="emp-placeholder-feature">
          <CheckCircle size={16} /> Approved Leaves
        </div>
        <div className="emp-placeholder-feature">
          <XCircle size={16} /> Rejected / Cancelled
        </div>
      </div>
    </div>
  );
};

export default EmployeeLeave;
