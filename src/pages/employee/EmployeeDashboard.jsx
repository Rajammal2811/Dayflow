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
  XCircle,
  AlertCircle,
  ArrowUpRight,
  Zap,
  Award,
  Target,
  Activity,
  MapPin,
  Coffee,
  Laptop,
} from 'lucide-react';
import StatCard from '../../components/employee/StatCard';
import QuickActionCard from '../../components/employee/QuickActionCard';

/* ─────────────────────────────────────────
   Temporary frontend data (no backend)
───────────────────────────────────────── */
const EMPLOYEE = {
  name: 'Rajammal S.',
  firstName: 'Rajammal',
  role: 'Software Engineer',
  department: 'Engineering',
  employeeId: 'EMP-2024-0042',
  joinDate: 'Jan 15, 2023',
};

const TODAY_ATTENDANCE = {
  checkIn: '09:02 AM',
  checkOut: null,
  status: 'Present',
  workHours: '5h 38m',
  breakTime: '30m',
  location: 'Office – Block A',
};

const LEAVE_BALANCE = [
  { type: 'Annual Leave', used: 8, total: 21, color: '--emp-accent-purple' },
  { type: 'Sick Leave', used: 2, total: 10, color: '--emp-accent-blue' },
  { type: 'Casual Leave', used: 1, total: 7, color: '--emp-accent-teal' },
];

const PENDING_LEAVES = [
  {
    id: 'LV-001',
    type: 'Annual Leave',
    from: 'Aug 28, 2026',
    to: 'Aug 30, 2026',
    days: 3,
    status: 'Pending',
    reason: 'Family function',
  },
  {
    id: 'LV-002',
    type: 'Sick Leave',
    from: 'Sep 05, 2026',
    to: 'Sep 05, 2026',
    days: 1,
    status: 'Approved',
    reason: 'Medical appointment',
  },
];

const SALARY = {
  gross: '₹85,000',
  net: '₹71,250',
  deductions: '₹13,750',
  month: 'July 2026',
  status: 'Credited',
  creditedOn: 'Aug 01, 2026',
};

const RECENT_ACTIVITY = [
  {
    id: 1,
    icon: LogIn,
    text: 'Checked in at 09:02 AM',
    time: 'Today',
    type: 'success',
  },
  {
    id: 2,
    icon: FileText,
    text: 'Leave request LV-001 submitted',
    time: 'Yesterday',
    type: 'info',
  },
  {
    id: 3,
    icon: DollarSign,
    text: 'Salary credited for July 2026',
    time: 'Aug 01',
    type: 'success',
  },
  {
    id: 4,
    icon: CheckCircle,
    text: 'Performance review submitted',
    time: 'Jul 28',
    type: 'success',
  },
  {
    id: 5,
    icon: Bell,
    text: 'Policy update: WFH guidelines revised',
    time: 'Jul 25',
    type: 'info',
  },
];

const ANNOUNCEMENTS = [
  {
    id: 1,
    title: 'Company Outing – Sep 2026',
    desc: 'Annual team outing scheduled for September 20th at Mahabalipuram.',
    tag: 'Event',
  },
  {
    id: 2,
    title: 'New Leave Policy',
    desc: 'Updated carry-forward rules effective from Q4 2026. Please review.',
    tag: 'Policy',
  },
];

/* ─────────────────────────────────────────
   Helper: Status badge
───────────────────────────────────────── */
const StatusBadge = ({ status }) => {
  const map = {
    Pending: { cls: 'badge--warning', icon: AlertCircle },
    Approved: { cls: 'badge--success', icon: CheckCircle },
    Rejected: { cls: 'badge--danger', icon: XCircle },
    Present: { cls: 'badge--success', icon: CheckCircle },
    Credited: { cls: 'badge--success', icon: CheckCircle },
  };
  const { cls = 'badge--info', icon: Icon = AlertCircle } = map[status] || {};
  return (
    <span className={`status-badge ${cls}`}>
      <Icon size={11} />
      {status}
    </span>
  );
};

/* ─────────────────────────────────────────
   Helper: Leave progress bar
───────────────────────────────────────── */
const LeaveBar = ({ type, used, total, color }) => {
  const pct = Math.min((used / total) * 100, 100);
  return (
    <div className="leave-bar-item">
      <div className="leave-bar-header">
        <span className="leave-bar-type">{type}</span>
        <span className="leave-bar-count">
          <strong>{used}</strong>/{total} days used
        </span>
      </div>
      <div className="leave-bar-track">
        <div
          className="leave-bar-fill"
          style={{ width: `${pct}%`, background: `var(${color})` }}
        />
      </div>
    </div>
  );
};

/* ─────────────────────────────────────────
   Main Dashboard Page
───────────────────────────────────────── */
const EmployeeDashboard = () => {
  const [checkedIn, setCheckedIn] = useState(true);
  const [checkInTime] = useState(TODAY_ATTENDANCE.checkIn);
  const [checkOutTime, setCheckOutTime] = useState(null);

  const handleCheckOut = () => {
    const now = new Date();
    const h = now.getHours();
    const m = now.getMinutes().toString().padStart(2, '0');
    const ampm = h >= 12 ? 'PM' : 'AM';
    const hour = ((h + 11) % 12) + 1;
    setCheckOutTime(`${hour}:${m} ${ampm}`);
    setCheckedIn(false);
  };

  const handleCheckIn = () => {
    setCheckedIn(true);
    setCheckOutTime(null);
  };

  const greeting = () => {
    const h = new Date().getHours();
    if (h < 12) return 'Good Morning';
    if (h < 17) return 'Good Afternoon';
    return 'Good Evening';
  };

  return (
    <div className="emp-dashboard">

      {/* ── Welcome Banner ── */}
      <section className="dash-welcome">
        <div className="dash-welcome-text">
          <p className="dash-welcome-greeting">
            {greeting()}, <span>{EMPLOYEE.firstName}! 👋</span>
          </p>
          <h1 className="dash-welcome-title">Here's your day at a glance</h1>
          <p className="dash-welcome-sub">
            {EMPLOYEE.department} · {EMPLOYEE.role} · ID: {EMPLOYEE.employeeId}
          </p>
        </div>
        <div className="dash-welcome-badges">
          <div className="dash-welcome-badge">
            <Award size={16} />
            <span>Top Performer – Q2</span>
          </div>
          <div className="dash-welcome-badge dash-welcome-badge--alt">
            <Target size={16} />
            <span>Goals: 4/5 completed</span>
          </div>
        </div>
      </section>

      {/* ── KPI Stat Cards ── */}
      <section className="dash-stats">
        <StatCard
          icon={<Clock size={22} />}
          label="Hours Today"
          value={TODAY_ATTENDANCE.workHours}
          sub="Break: 30 min"
          trend="up"
          trendVal="+12%"
          accent="--emp-accent-purple"
        />
        <StatCard
          icon={<Calendar size={22} />}
          label="Leave Balance"
          value="13 days"
          sub="Annual + Casual"
          trend="up"
          trendVal="Refreshed"
          accent="--emp-accent-blue"
        />
        <StatCard
          icon={<DollarSign size={22} />}
          label="Net Salary"
          value={SALARY.net}
          sub={`${SALARY.month} · ${SALARY.status}`}
          trend="up"
          trendVal="On time"
          accent="--emp-accent-teal"
        />
        <StatCard
          icon={<TrendingUp size={22} />}
          label="Attendance"
          value="96.4%"
          sub="Aug 2026"
          trend="up"
          trendVal="+2.1%"
          accent="--emp-accent-orange"
        />
      </section>

      {/* ── Two-column main area ── */}
      <div className="dash-body">

        {/* ── LEFT COLUMN ── */}
        <div className="dash-col-left">

          {/* Today's Attendance Card */}
          <div className="dash-card">
            <div className="dash-card-head">
              <div className="dash-card-head-left">
                <Activity size={18} className="dash-card-head-icon" />
                <h2 className="dash-card-title">Today's Attendance</h2>
              </div>
              <StatusBadge status={TODAY_ATTENDANCE.status} />
            </div>

            <div className="attendance-row">
              <div className="attendance-time-block">
                <LogIn size={16} className="att-icon att-icon--in" />
                <div>
                  <p className="att-time-label">Check-In</p>
                  <p className="att-time-value">{checkInTime}</p>
                </div>
              </div>
              <div className="attendance-divider" />
              <div className="attendance-time-block">
                <LogOut size={16} className={`att-icon ${checkOutTime ? 'att-icon--out' : 'att-icon--pending'}`} />
                <div>
                  <p className="att-time-label">Check-Out</p>
                  <p className="att-time-value">{checkOutTime ?? '––:–– ––'}</p>
                </div>
              </div>
              <div className="attendance-divider" />
              <div className="attendance-time-block">
                <Coffee size={16} className="att-icon att-icon--break" />
                <div>
                  <p className="att-time-label">Break</p>
                  <p className="att-time-value">{TODAY_ATTENDANCE.breakTime}</p>
                </div>
              </div>
            </div>

            <div className="att-location">
              <MapPin size={14} />
              <span>{TODAY_ATTENDANCE.location}</span>
            </div>

            {/* Check-In / Check-Out Buttons */}
            <div className="att-action-row">
              {checkedIn ? (
                <button
                  className="att-btn att-btn--checkout"
                  onClick={handleCheckOut}
                  id="btn-checkout"
                >
                  <LogOut size={16} />
                  Check Out
                </button>
              ) : (
                <button
                  className="att-btn att-btn--checkin"
                  onClick={handleCheckIn}
                  id="btn-checkin"
                >
                  <LogIn size={16} />
                  Check In
                </button>
              )}
              <button className="att-btn att-btn--ghost" id="btn-view-attendance">
                <Laptop size={16} />
                View Full Log
              </button>
            </div>
          </div>

          {/* Leave Balance Card */}
          <div className="dash-card">
            <div className="dash-card-head">
              <div className="dash-card-head-left">
                <Calendar size={18} className="dash-card-head-icon" />
                <h2 className="dash-card-title">Leave Balance</h2>
              </div>
              <button className="dash-card-link" id="btn-apply-leave">
                Apply Leave <ArrowUpRight size={14} />
              </button>
            </div>
            <div className="leave-bars">
              {LEAVE_BALANCE.map((lb) => (
                <LeaveBar key={lb.type} {...lb} />
              ))}
            </div>
          </div>

          {/* Pending Leave Requests */}
          <div className="dash-card">
            <div className="dash-card-head">
              <div className="dash-card-head-left">
                <FileText size={18} className="dash-card-head-icon" />
                <h2 className="dash-card-title">Leave Requests</h2>
              </div>
              <span className="dash-card-count">{PENDING_LEAVES.length}</span>
            </div>
            <div className="leave-requests">
              {PENDING_LEAVES.map((lr) => (
                <div key={lr.id} className="leave-request-item">
                  <div className="leave-request-meta">
                    <span className="leave-request-type">{lr.type}</span>
                    <StatusBadge status={lr.status} />
                  </div>
                  <p className="leave-request-dates">
                    {lr.from} → {lr.to} ({lr.days} day{lr.days > 1 ? 's' : ''})
                  </p>
                  <p className="leave-request-reason">{lr.reason}</p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* ── RIGHT COLUMN ── */}
        <div className="dash-col-right">

          {/* Salary Summary */}
          <div className="dash-card dash-card--salary">
            <div className="dash-card-head">
              <div className="dash-card-head-left">
                <DollarSign size={18} className="dash-card-head-icon" />
                <h2 className="dash-card-title">Salary Summary</h2>
              </div>
              <StatusBadge status={SALARY.status} />
            </div>
            <p className="salary-month">{SALARY.month}</p>
            <div className="salary-grid">
              <div className="salary-item">
                <p className="salary-item-label">Gross Pay</p>
                <p className="salary-item-value salary-item-value--gross">{SALARY.gross}</p>
              </div>
              <div className="salary-item">
                <p className="salary-item-label">Deductions</p>
                <p className="salary-item-value salary-item-value--ded">{SALARY.deductions}</p>
              </div>
              <div className="salary-item salary-item--net">
                <p className="salary-item-label">Net Pay</p>
                <p className="salary-item-value salary-item-value--net">{SALARY.net}</p>
              </div>
            </div>
            <p className="salary-credited">
              <CheckCircle size={13} />
              Credited on {SALARY.creditedOn}
            </p>
            <button className="salary-slip-btn" id="btn-download-payslip">
              Download Payslip
            </button>
          </div>

          {/* Quick Actions */}
          <div className="dash-card">
            <div className="dash-card-head">
              <div className="dash-card-head-left">
                <Zap size={18} className="dash-card-head-icon" />
                <h2 className="dash-card-title">Quick Actions</h2>
              </div>
            </div>
            <div className="quick-actions-grid">
              <QuickActionCard
                icon={<Calendar size={20} />}
                label="Apply Leave"
                desc="Submit a leave request"
                accent="--emp-accent-blue"
              />
              <QuickActionCard
                icon={<FileText size={20} />}
                label="View Payslip"
                desc="Download salary slip"
                accent="--emp-accent-teal"
              />
              <QuickActionCard
                icon={<User size={20} />}
                label="Update Profile"
                desc="Edit personal info"
                accent="--emp-accent-purple"
              />
              <QuickActionCard
                icon={<Clock size={20} />}
                label="Attendance Log"
                desc="Full monthly report"
                accent="--emp-accent-orange"
              />
            </div>
          </div>

          {/* Recent Activity */}
          <div className="dash-card">
            <div className="dash-card-head">
              <div className="dash-card-head-left">
                <Activity size={18} className="dash-card-head-icon" />
                <h2 className="dash-card-title">Recent Activity</h2>
              </div>
            </div>
            <ul className="activity-list">
              {RECENT_ACTIVITY.map((a) => {
                const Icon = a.icon;
                return (
                  <li key={a.id} className={`activity-item activity-item--${a.type}`}>
                    <div className={`activity-dot activity-dot--${a.type}`}>
                      <Icon size={12} />
                    </div>
                    <div className="activity-body">
                      <p className="activity-text">{a.text}</p>
                      <p className="activity-time">{a.time}</p>
                    </div>
                  </li>
                );
              })}
            </ul>
          </div>

          {/* Announcements */}
          <div className="dash-card">
            <div className="dash-card-head">
              <div className="dash-card-head-left">
                <Bell size={18} className="dash-card-head-icon" />
                <h2 className="dash-card-title">Announcements</h2>
              </div>
              <span className="dash-card-count">{ANNOUNCEMENTS.length}</span>
            </div>
            <div className="announcements">
              {ANNOUNCEMENTS.map((a) => (
                <div key={a.id} className="announcement-item">
                  <span className="announcement-tag">{a.tag}</span>
                  <p className="announcement-title">{a.title}</p>
                  <p className="announcement-desc">{a.desc}</p>
                </div>
              ))}
            </div>
          </div>

        </div>
      </div>
    </div>
  );
};

export default EmployeeDashboard;
