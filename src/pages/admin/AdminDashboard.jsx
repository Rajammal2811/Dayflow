import React from 'react';
import { Users, Clock, Calendar, AlertCircle, TrendingUp, DollarSign, ArrowUpRight, Activity } from 'lucide-react';
import { Link } from 'react-router-dom';
import StatCard from '../../components/common/StatCard';
import Card from '../../components/common/Card';
import Badge from '../../components/common/Badge';
import { mockEmployeesList } from '../../data/employeesData';
import { mockAttendanceStats } from '../../data/attendanceData';
import { mockAdminLeaveRequests } from '../../data/leaveData';
import { mockReportsData } from '../../data/reportsData';

const AdminDashboard = () => {
  const pendingLeaves = mockAdminLeaveRequests.filter((r) => r.status === 'Pending');

  return (
    <div>
      {/* Welcome Banner */}
      <div
        style={{
          background: 'linear-gradient(135deg, #1e3a8a 0%, #1e40af 100%)',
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
        }}
      >
        <div>
          <span style={{ fontSize: '12px', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '1px', background: 'rgba(255,255,255,0.15)', padding: '3px 10px', borderRadius: 'var(--radius-sm)' }}>
            Admin Portal
          </span>
          <h1 style={{ fontSize: '26px', fontWeight: 700, margin: '8px 0 4px', color: '#ffffff', letterSpacing: '-0.5px' }}>
            HR Overview Dashboard
          </h1>
          <p style={{ opacity: 0.85, fontSize: '13px' }}>
            Monitor organization workforce metrics, leave requests, and payroll summary
          </p>
        </div>
        <div style={{ display: 'flex', gap: '10px' }}>
          <Link to="/admin/employees" className="btn btn-secondary" style={{ color: 'var(--color-primary-dark)' }}>
            <Users size={16} /> Employee Directory
          </Link>
          <Link to="/admin/leave" className="btn btn-secondary" style={{ color: 'var(--color-primary-dark)' }}>
            <Calendar size={16} /> Review Leaves ({pendingLeaves.length})
          </Link>
        </div>
      </div>

      {/* KPI Cards */}
      <div className="grid-stats-4">
        <StatCard
          icon={Users}
          label="Total Employees"
          value={mockEmployeesList.length}
          subtext="Active in organization"
          trend="up"
          trendValue="+3 this month"
          color="blue"
        />
        <StatCard
          icon={Clock}
          label="Present Today"
          value={mockAttendanceStats.presentToday}
          subtext={`${mockAttendanceStats.attendancePercentage}% attendance rate`}
          trend="up"
          trendValue="High"
          color="green"
        />
        <StatCard
          icon={Calendar}
          label="On Leave Today"
          value={mockAttendanceStats.onLeaveToday}
          subtext="Approved absences"
          color="orange"
        />
        <StatCard
          icon={AlertCircle}
          label="Pending Leave Requests"
          value={pendingLeaves.length}
          subtext="Requires admin review"
          color="red"
        />
      </div>

      {/* Main Content Grid */}
      <div style={{ display: 'grid', gridTemplateColumns: '1.4fr 1fr', gap: '24px' }}>
        
        {/* Left Column */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
          
          {/* Attendance Overview Chart Widget */}
          <Card
            title="Today's Attendance Breakdown"
            action={<Link to="/admin/attendance" style={{ fontSize: '13px', fontWeight: 600 }}>View Details →</Link>}
          >
            <div className="chart-bar-list">
              {mockReportsData.attendanceStats.breakdown.map((item) => (
                <div key={item.label} className="chart-bar-item">
                  <div className="chart-bar-meta">
                    <span className="chart-bar-label">{item.label}</span>
                    <span className="chart-bar-value">
                      <strong>{item.count}</strong> employees ({item.percentage})
                    </span>
                  </div>
                  <div className="chart-bar-track">
                    <div
                      className="chart-bar-fill"
                      style={{ width: item.percentage, backgroundColor: item.color }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </Card>

          {/* Pending Leave Requests Overview */}
          <Card
            title="Pending Leave Approval Queue"
            subtitle={`${pendingLeaves.length} request(s) awaiting your action`}
            action={<Link to="/admin/leave" style={{ fontSize: '13px', fontWeight: 600 }}>Manage Queue →</Link>}
          >
            <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
              {pendingLeaves.map((req) => (
                <div
                  key={req.id}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    padding: '14px',
                    borderRadius: 'var(--radius-md)',
                    border: '1px solid var(--color-border)',
                    backgroundColor: 'var(--color-bg-page)',
                    flexWrap: 'wrap',
                    gap: '10px'
                  }}
                >
                  <div>
                    <div style={{ fontWeight: 600, fontSize: '14px', color: 'var(--color-text-dark)' }}>
                      {req.employee} ({req.department})
                    </div>
                    <div style={{ fontSize: '12px', color: 'var(--color-text-muted)', marginTop: '2px' }}>
                      {req.type} · {req.startDate} to {req.endDate} ({req.days} days)
                    </div>
                  </div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                    <Badge variant="warning">Pending</Badge>
                    <Link to="/admin/leave" className="btn btn-secondary btn-sm">
                      Review
                    </Link>
                  </div>
                </div>
              ))}
            </div>
          </Card>

        </div>

        {/* Right Column */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
          
          {/* Salary Overview Card */}
          <Card title="Monthly Salary Overview">
            <div style={{
              backgroundColor: 'var(--color-bg-page)',
              padding: '16px',
              borderRadius: 'var(--radius-md)',
              border: '1px solid var(--color-border)',
              marginBottom: '16px'
            }}>
              <span style={{ fontSize: '12px', color: 'var(--color-text-muted)' }}>Total Monthly Payroll</span>
              <div style={{ fontSize: '24px', fontWeight: 700, color: 'var(--color-text-dark)', marginTop: '2px' }}>
                ₹{mockReportsData.salaryOverview.totalMonthlyPayroll.toLocaleString()}
              </div>
              <div style={{ fontSize: '12px', color: 'var(--color-text-muted)', marginTop: '4px' }}>
                Average Salary: ₹{mockReportsData.salaryOverview.averageSalary.toLocaleString()}
              </div>
            </div>
            <Link to="/admin/payroll" className="btn btn-primary btn-full">
              Go to Payroll Management
            </Link>
          </Card>

          {/* Department Breakdown */}
          <Card title="Department Payroll Allocation">
            <div className="chart-bar-list">
              {mockReportsData.salaryOverview.departmentPayroll.map((dept) => (
                <div key={dept.department} className="chart-bar-item">
                  <div className="chart-bar-meta">
                    <span className="chart-bar-label">{dept.department}</span>
                    <span className="chart-bar-value">₹{dept.amount.toLocaleString()}</span>
                  </div>
                  <div className="chart-bar-track">
                    <div
                      className="chart-bar-fill"
                      style={{
                        width: `${Math.round((dept.amount / mockReportsData.salaryOverview.totalMonthlyPayroll) * 100)}%`,
                        backgroundColor: 'var(--color-primary-light)'
                      }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </Card>

          {/* Recent Activity */}
          <Card title="Recent HR Operations">
            <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
              <div style={{ display: 'flex', alignItems: 'flex-start', gap: '10px', fontSize: '13px' }}>
                <Activity size={16} style={{ color: 'var(--color-primary-light)', marginTop: '2px' }} />
                <div>
                  <div style={{ fontWeight: 600, color: 'var(--color-text-dark)' }}>July Payroll processed successfully</div>
                  <div style={{ fontSize: '11px', color: 'var(--color-text-muted)' }}>Today at 08:30 AM</div>
                </div>
              </div>
              <div style={{ display: 'flex', alignItems: 'flex-start', gap: '10px', fontSize: '13px' }}>
                <Activity size={16} style={{ color: 'var(--color-success)', marginTop: '2px' }} />
                <div>
                  <div style={{ fontWeight: 600, color: 'var(--color-text-dark)' }}>New Employee Arjun Patel added</div>
                  <div style={{ fontSize: '11px', color: 'var(--color-text-muted)' }}>Yesterday</div>
                </div>
              </div>
            </div>
          </Card>

        </div>

      </div>
    </div>
  );
};

export default AdminDashboard;
