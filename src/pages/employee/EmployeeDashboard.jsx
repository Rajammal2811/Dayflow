import React, { useState } from 'react';
import {
  Clock,
  Calendar,
  DollarSign,
  TrendingUp,
  LogIn,
  LogOut,
  FileText,
  User,
  Bell,
  CheckCircle,
  Zap,
  MapPin,
  Coffee,
  ArrowRight
} from 'lucide-react';
import { Link } from 'react-router-dom';
import StatCard from '../../components/common/StatCard';
import Card from '../../components/common/Card';
import Badge from '../../components/common/Badge';
import { mockCurrentEmployee } from '../../data/employeesData';
import { mockTodayAttendance } from '../../data/attendanceData';
import { mockLeaveBalances, mockEmployeeLeaveRequests } from '../../data/leaveData';
import { mockSalarySummary } from '../../data/payrollData';

const EmployeeDashboard = () => {
  const [isCheckedIn, setIsCheckedIn] = useState(mockTodayAttendance.isCheckedIn);
  const [checkInTime] = useState(mockTodayAttendance.checkIn);
  const [checkOutTime, setCheckOutTime] = useState(null);

  const handleCheckOut = () => {
    const now = new Date();
    const timeStr = now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    setCheckOutTime(timeStr);
    setIsCheckedIn(false);
  };

  const handleCheckIn = () => {
    setIsCheckedIn(true);
    setCheckOutTime(null);
  };

  return (
    <div>
      {/* Welcome Banner */}
      <div style={{
        background: 'linear-gradient(135deg, #1e40af 0%, #3b82f6 100%)',
        borderRadius: 'var(--radius-lg)',
        padding: '28px 32px',
        color: '#ffffff',
        marginBottom: '24px',
        boxShadow: 'var(--shadow-md)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        flexWrap: 'wrap',
        gap: '16px'
      }}>
        <div>
          <p style={{ opacity: 0.9, fontSize: '14px', marginBottom: '4px' }}>
            Welcome back, <strong style={{ color: '#93c5fd' }}>{mockCurrentEmployee.fullName}</strong> 👋
          </p>
          <h1 style={{ fontSize: '26px', fontWeight: 700, margin: 0, color: '#ffffff', letterSpacing: '-0.5px' }}>
            Employee Dashboard
          </h1>
          <p style={{ opacity: 0.8, fontSize: '13px', marginTop: '6px' }}>
            {mockCurrentEmployee.department} · {mockCurrentEmployee.designation} · ID: {mockCurrentEmployee.id}
          </p>
        </div>
        <div style={{ display: 'flex', gap: '10px' }}>
          <Link to="/employee/profile" className="btn btn-secondary" style={{ color: 'var(--color-primary-dark)' }}>
            <User size={16} /> My Profile
          </Link>
          <Link to="/employee/leave" className="btn btn-secondary" style={{ color: 'var(--color-primary-dark)' }}>
            <Calendar size={16} /> Apply Leave
          </Link>
        </div>
      </div>

      {/* KPI Stats */}
      <div className="grid-stats-4">
        <StatCard
          icon={Clock}
          label="Today's Hours"
          value={isCheckedIn ? mockTodayAttendance.workHours : '0h 00m'}
          subtext={`Break: ${mockTodayAttendance.breakTime}`}
          trend="up"
          trendValue="On Track"
          color="blue"
        />
        <StatCard
          icon={Calendar}
          label="Leave Balance"
          value="13 Days"
          subtext="Annual + Casual"
          trend="up"
          trendValue="Available"
          color="green"
        />
        <StatCard
          icon={DollarSign}
          label="Net Salary"
          value={`₹${mockSalarySummary.netSalary.toLocaleString()}`}
          subtext={`${mockSalarySummary.payPeriod} · ${mockSalarySummary.status}`}
          color="purple"
        />
        <StatCard
          icon={TrendingUp}
          label="Attendance Rate"
          value="96.4%"
          subtext="August 2026"
          trend="up"
          trendValue="+2.1%"
          color="orange"
        />
      </div>

      {/* Main Grid */}
      <div style={{ display: 'grid', gridTemplateColumns: '1.4fr 1fr', gap: '24px' }}>
        
        {/* Left Column */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
          
          {/* Today's Attendance Card */}
          <Card
            title="Today's Attendance"
            action={<Badge variant={isCheckedIn ? 'success' : 'neutral'}>{isCheckedIn ? 'Checked In' : 'Checked Out'}</Badge>}
          >
            <div style={{
              display: 'grid',
              gridTemplateColumns: '1fr 1fr 1fr',
              gap: '12px',
              backgroundColor: 'var(--color-bg-page)',
              padding: '16px',
              borderRadius: 'var(--radius-md)',
              border: '1px solid var(--color-border)',
              marginBottom: '16px'
            }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                <LogIn size={20} style={{ color: 'var(--color-success)' }} />
                <div>
                  <div style={{ fontSize: '11px', color: 'var(--color-text-muted)', textTransform: 'uppercase', fontWeight: 600 }}>Check In</div>
                  <div style={{ fontSize: '15px', fontWeight: 700, color: 'var(--color-text-dark)' }}>{checkInTime}</div>
                </div>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '10px', borderLeft: '1px solid var(--color-border)', paddingLeft: '12px' }}>
                <LogOut size={20} style={{ color: checkOutTime ? 'var(--color-error)' : 'var(--color-text-light)' }} />
                <div>
                  <div style={{ fontSize: '11px', color: 'var(--color-text-muted)', textTransform: 'uppercase', fontWeight: 600 }}>Check Out</div>
                  <div style={{ fontSize: '15px', fontWeight: 700, color: 'var(--color-text-dark)' }}>{checkOutTime || '--:--'}</div>
                </div>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '10px', borderLeft: '1px solid var(--color-border)', paddingLeft: '12px' }}>
                <Coffee size={20} style={{ color: '#d97706' }} />
                <div>
                  <div style={{ fontSize: '11px', color: 'var(--color-text-muted)', textTransform: 'uppercase', fontWeight: 600 }}>Break</div>
                  <div style={{ fontSize: '15px', fontWeight: 700, color: 'var(--color-text-dark)' }}>{mockTodayAttendance.breakTime}</div>
                </div>
              </div>
            </div>

            <div style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '13px', color: 'var(--color-text-muted)', marginBottom: '20px' }}>
              <MapPin size={14} />
              <span>Location: {mockTodayAttendance.location}</span>
            </div>

            <div style={{ display: 'flex', gap: '12px' }}>
              {isCheckedIn ? (
                <button className="btn btn-danger" onClick={handleCheckOut} style={{ flex: 1 }}>
                  <LogOut size={16} /> Check Out Now
                </button>
              ) : (
                <button className="btn btn-success" onClick={handleCheckIn} style={{ flex: 1 }}>
                  <LogIn size={16} /> Check In Now
                </button>
              )}
              <Link to="/employee/attendance" className="btn btn-secondary">
                View Full Log
              </Link>
            </div>
          </Card>

          {/* Leave Balance Card */}
          <Card
            title="Leave Balances"
            action={<Link to="/employee/leave" style={{ fontSize: '13px', fontWeight: 600 }}>Manage Leaves →</Link>}
          >
            <div className="chart-bar-list">
              {mockLeaveBalances.map((item) => {
                const pct = Math.round((item.used / item.total) * 100);
                return (
                  <div key={item.id} className="chart-bar-item">
                    <div className="chart-bar-meta">
                      <span className="chart-bar-label">{item.type}</span>
                      <span className="chart-bar-value">
                        <strong>{item.remaining}</strong> days left ({item.used}/{item.total} used)
                      </span>
                    </div>
                    <div className="chart-bar-track">
                      <div className="chart-bar-fill" style={{ width: `${pct}%`, backgroundColor: item.color }} />
                    </div>
                  </div>
                );
              })}
            </div>
          </Card>

        </div>

        {/* Right Column */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
          
          {/* Quick Actions Card */}
          <Card title="Quick Actions">
            <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
              <Link to="/employee/leave" className="btn btn-secondary" style={{ justifyContent: 'space-between' }}>
                <span style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                  <Calendar size={16} style={{ color: 'var(--color-primary-light)' }} /> Apply Leave Request
                </span>
                <ArrowRight size={14} />
              </Link>
              <Link to="/employee/payroll" className="btn btn-secondary" style={{ justifyContent: 'space-between' }}>
                <span style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                  <FileText size={16} style={{ color: 'var(--color-success)' }} /> View Latest Payslip
                </span>
                <ArrowRight size={14} />
              </Link>
              <Link to="/employee/profile" className="btn btn-secondary" style={{ justifyContent: 'space-between' }}>
                <span style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                  <User size={16} style={{ color: '#9333ea' }} /> Update Profile Details
                </span>
                <ArrowRight size={14} />
              </Link>
            </div>
          </Card>

          {/* Pending Requests */}
          <Card title="My Recent Requests">
            <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
              {mockEmployeeLeaveRequests.slice(0, 3).map((req) => (
                <div
                  key={req.id}
                  style={{
                    padding: '12px 14px',
                    borderRadius: 'var(--radius-md)',
                    border: '1px solid var(--color-border)',
                    backgroundColor: 'var(--color-bg-page)'
                  }}
                >
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '6px' }}>
                    <span style={{ fontWeight: 600, fontSize: '13px', color: 'var(--color-text-dark)' }}>{req.type}</span>
                    <Badge variant={req.status === 'Approved' ? 'success' : req.status === 'Pending' ? 'warning' : 'danger'}>
                      {req.status}
                    </Badge>
                  </div>
                  <div style={{ fontSize: '12px', color: 'var(--color-text-muted)' }}>
                    {req.startDate} to {req.endDate} ({req.days} days)
                  </div>
                </div>
              ))}
            </div>
          </Card>

          {/* Salary Summary Card */}
          <Card title="Latest Salary Summary">
            <div style={{
              backgroundColor: 'var(--color-primary-soft)',
              padding: '16px',
              borderRadius: 'var(--radius-md)',
              border: '1px solid #bfdbfe',
              marginBottom: '16px'
            }}>
              <div style={{ fontSize: '12px', color: 'var(--color-text-muted)', marginBottom: '4px' }}>
                {mockSalarySummary.payPeriod} Net Pay
              </div>
              <div style={{ fontSize: '24px', fontWeight: 700, color: 'var(--color-primary-dark)' }}>
                ₹{mockSalarySummary.netSalary.toLocaleString()}
              </div>
              <div style={{ fontSize: '12px', color: 'var(--color-success)', display: 'flex', alignItems: 'center', gap: '4px', marginTop: '6px' }}>
                <CheckCircle size={14} /> Credited on {mockSalarySummary.payDate}
              </div>
            </div>
            <Link to="/employee/payroll" className="btn btn-primary btn-full">
              View Payroll Details
            </Link>
          </Card>

        </div>

      </div>
    </div>
  );
};

export default EmployeeDashboard;
