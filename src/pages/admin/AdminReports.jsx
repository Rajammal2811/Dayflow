import React from 'react';
import { FileBarChart, Clock, Calendar, DollarSign, Download, PieChart, TrendingUp } from 'lucide-react';
import Card from '../../components/common/Card';
import StatCard from '../../components/common/StatCard';
import Button from '../../components/Button';
import { mockReportsData } from '../../data/reportsData';

const AdminReports = () => {
  const handleExport = (reportName) => {
    alert(`Exporting ${reportName} report to CSV/PDF... [UI Action]`);
  };

  return (
    <div>
      {/* Page Header */}
      <div className="page-header">
        <div>
          <h1 className="page-header-title">HR Analytics & Reports</h1>
          <p className="page-header-sub">Statistical insights into organization attendance, leave metrics, and payroll</p>
        </div>
        <Button variant="primary" onClick={() => handleExport('Complete HR Analytics')}>
          <Download size={16} /> Export Full Report
        </Button>
      </div>

      {/* Top High-level KPIs */}
      <div className="grid-stats-3">
        <StatCard
          icon={Clock}
          label="Attendance Rate"
          value={`${mockReportsData.attendanceStats.presentRate}%`}
          subtext="Monthly attendance average"
          trend="up"
          trendValue="+1.4%"
          color="green"
        />
        <StatCard
          icon={Calendar}
          label="Leave Approval Rate"
          value={`${mockReportsData.leaveStats.approvalRate}%`}
          subtext="14 of 18 requests approved"
          color="blue"
        />
        <StatCard
          icon={DollarSign}
          label="Total Monthly Outflow"
          value={`₹${mockReportsData.salaryOverview.totalMonthlyPayroll.toLocaleString()}`}
          subtext="Payroll disbursement"
          color="purple"
        />
      </div>

      {/* Main Analytical Cards */}
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '24px', marginBottom: '24px' }}>
        
        {/* Attendance Statistics Card */}
        <Card
          title="Attendance Statistics"
          subtitle="Monthly breakdown of workforce presence"
          action={<Button variant="secondary" className="btn-sm" onClick={() => handleExport('Attendance Logs')}>Export CSV</Button>}
        >
          <div className="chart-bar-list">
            {mockReportsData.attendanceStats.breakdown.map((item) => (
              <div key={item.label} className="chart-bar-item">
                <div className="chart-bar-meta">
                  <span className="chart-bar-label">{item.label}</span>
                  <span className="chart-bar-value">
                    <strong>{item.count}</strong> ({item.percentage})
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

        {/* Leave Statistics Card */}
        <Card
          title="Leave Statistics"
          subtitle="Distribution of leave request statuses & types"
          action={<Button variant="secondary" className="btn-sm" onClick={() => handleExport('Leave Summary')}>Export CSV</Button>}
        >
          <div className="chart-bar-list">
            {mockReportsData.leaveStats.leaveTypeDistribution.map((item) => (
              <div key={item.type} className="chart-bar-item">
                <div className="chart-bar-meta">
                  <span className="chart-bar-label">{item.type}</span>
                  <span className="chart-bar-value">
                    <strong>{item.count}</strong> requests ({item.percentage})
                  </span>
                </div>
                <div className="chart-bar-track">
                  <div
                    className="chart-bar-fill"
                    style={{ width: item.percentage, backgroundColor: 'var(--color-primary-light)' }}
                  />
                </div>
              </div>
            ))}
          </div>
        </Card>

      </div>

      {/* Salary & Payroll Financial Statistics */}
      <Card
        title="Salary & Compensation Overview"
        subtitle="Breakdown of basic salary, allowances, and statutory deductions"
        action={<Button variant="secondary" className="btn-sm" onClick={() => handleExport('Payroll Overview')}>Export CSV</Button>}
      >
        <div className="form-grid-3" style={{ marginBottom: '24px' }}>
          <div style={{ backgroundColor: 'var(--color-bg-page)', padding: '20px', borderRadius: 'var(--radius-md)', border: '1px solid var(--color-border)' }}>
            <span style={{ fontSize: '12px', color: 'var(--color-text-muted)', textTransform: 'uppercase', fontWeight: 600 }}>Total Basic Outflow</span>
            <div style={{ fontSize: '22px', fontWeight: 700, color: 'var(--color-text-dark)', marginTop: '4px' }}>
              ₹{mockReportsData.salaryOverview.totalBasic.toLocaleString()}
            </div>
          </div>
          <div style={{ backgroundColor: 'var(--color-bg-page)', padding: '20px', borderRadius: 'var(--radius-md)', border: '1px solid var(--color-border)' }}>
            <span style={{ fontSize: '12px', color: 'var(--color-text-muted)', textTransform: 'uppercase', fontWeight: 600 }}>Total Allowances</span>
            <div style={{ fontSize: '22px', fontWeight: 700, color: 'var(--color-success)', marginTop: '4px' }}>
              +₹{mockReportsData.salaryOverview.totalAllowances.toLocaleString()}
            </div>
          </div>
          <div style={{ backgroundColor: 'var(--color-bg-page)', padding: '20px', borderRadius: 'var(--radius-md)', border: '1px solid var(--color-border)' }}>
            <span style={{ fontSize: '12px', color: 'var(--color-text-muted)', textTransform: 'uppercase', fontWeight: 600 }}>Total Deductions</span>
            <div style={{ fontSize: '22px', fontWeight: 700, color: 'var(--color-error)', marginTop: '4px' }}>
              -₹{mockReportsData.salaryOverview.totalDeductions.toLocaleString()}
            </div>
          </div>
        </div>

        <div>
          <h4 style={{ fontSize: '14px', fontWeight: 600, color: 'var(--color-text-dark)', marginBottom: '12px' }}>
            Department Payroll Distribution
          </h4>
          <div className="chart-bar-list">
            {mockReportsData.salaryOverview.departmentPayroll.map((dept) => (
              <div key={dept.department} className="chart-bar-item">
                <div className="chart-bar-meta">
                  <span className="chart-bar-label">{dept.department} ({dept.count} employee{dept.count > 1 ? 's' : ''})</span>
                  <span className="chart-bar-value">₹{dept.amount.toLocaleString()}</span>
                </div>
                <div className="chart-bar-track">
                  <div
                    className="chart-bar-fill"
                    style={{
                      width: `${Math.round((dept.amount / mockReportsData.salaryOverview.totalMonthlyPayroll) * 100)}%`,
                      backgroundColor: 'var(--color-primary)'
                    }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      </Card>
    </div>
  );
};

export default AdminReports;
