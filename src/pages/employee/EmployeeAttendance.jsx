import React from 'react';
import { Clock, Calendar, CheckCircle, TrendingUp } from 'lucide-react';

const EmployeeAttendance = () => {
  return (
    <div className="emp-placeholder-page">
      <div className="emp-placeholder-icon">
        <Clock size={48} />
      </div>
      <h1 className="emp-placeholder-title">Attendance</h1>
      <p className="emp-placeholder-desc">
        View your monthly attendance log, daily check-in/out records, and work hour summaries.
        <br />
        This section is coming soon.
      </p>
      <div className="emp-placeholder-features">
        <div className="emp-placeholder-feature">
          <Calendar size={16} /> Monthly Calendar
        </div>
        <div className="emp-placeholder-feature">
          <CheckCircle size={16} /> Daily Records
        </div>
        <div className="emp-placeholder-feature">
          <Clock size={16} /> Work Hours
        </div>
        <div className="emp-placeholder-feature">
          <TrendingUp size={16} /> Attendance Report
        </div>
      </div>
    </div>
  );
};

export default EmployeeAttendance;
