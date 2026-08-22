import React, { useState } from 'react';
import { Clock, LogIn, LogOut, CheckCircle, Coffee, Calendar, Filter } from 'lucide-react';
import Card from '../../components/common/Card';
import StatCard from '../../components/common/StatCard';
import Badge from '../../components/common/Badge';
import Table from '../../components/common/Table';
import Button from '../../components/Button';
import { mockTodayAttendance, mockEmployeeAttendanceLogs } from '../../data/attendanceData';

const EmployeeAttendance = () => {
  const [isCheckedIn, setIsCheckedIn] = useState(mockTodayAttendance.isCheckedIn);
  const [checkInTime] = useState(mockTodayAttendance.checkIn);
  const [checkOutTime, setCheckOutTime] = useState(null);
  const [activeView, setActiveView] = useState('monthly'); // 'daily', 'weekly', 'monthly'
  const [logs, setLogs] = useState(mockEmployeeAttendanceLogs);

  const handleCheckIn = () => {
    setIsCheckedIn(true);
    setCheckOutTime(null);
  };

  const handleCheckOut = () => {
    const now = new Date();
    const timeStr = now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    setCheckOutTime(timeStr);
    setIsCheckedIn(false);

    // Add/update today's row in local history
    setLogs((prev) => [
      {
        id: Date.now().toString(),
        date: new Date().toISOString().split('T')[0],
        checkIn: checkInTime,
        checkOut: timeStr,
        workingHours: '8h 15m',
        status: 'Present',
        notes: 'Checked out just now',
      },
      ...prev.filter((l) => l.date !== new Date().toISOString().split('T')[0]),
    ]);
  };

  const statusVariant = (status) => {
    switch (status) {
      case 'Present': return 'success';
      case 'Half Day': return 'warning';
      case 'Leave': return 'info';
      case 'Absent': return 'danger';
      default: return 'neutral';
    }
  };

  const columns = [
    { title: 'Date', key: 'date', render: (val) => <strong>{val}</strong> },
    { title: 'Check In', key: 'checkIn' },
    { title: 'Check Out', key: 'checkOut' },
    { title: 'Working Hours', key: 'workingHours' },
    {
      title: 'Status',
      key: 'status',
      render: (status) => <Badge variant={statusVariant(status)}>{status}</Badge>,
    },
    { title: 'Notes', key: 'notes' },
  ];

  return (
    <div>
      {/* Page Header */}
      <div className="page-header">
        <div>
          <h1 className="page-header-title">Attendance Tracking</h1>
          <p className="page-header-sub">Log daily working hours and review your attendance history</p>
        </div>
        <div style={{ display: 'flex', gap: '8px' }}>
          <Button
            variant={activeView === 'daily' ? 'primary' : 'secondary'}
            onClick={() => setActiveView('daily')}
          >
            Daily View
          </Button>
          <Button
            variant={activeView === 'weekly' ? 'primary' : 'secondary'}
            onClick={() => setActiveView('weekly')}
          >
            Weekly View
          </Button>
          <Button
            variant={activeView === 'monthly' ? 'primary' : 'secondary'}
            onClick={() => setActiveView('monthly')}
          >
            Monthly View
          </Button>
        </div>
      </div>

      {/* KPI Overview */}
      <div className="grid-stats-4">
        <StatCard
          icon={Clock}
          label="Today's Hours"
          value={isCheckedIn ? mockTodayAttendance.workHours : '0h 00m'}
          subtext={`Break: ${mockTodayAttendance.breakTime}`}
          color="blue"
        />
        <StatCard
          icon={CheckCircle}
          label="Present Days"
          value="18 Days"
          subtext="This month"
          color="green"
        />
        <StatCard
          icon={Coffee}
          label="Half Days / Leaves"
          value="2 Days"
          subtext="1 Half Day, 1 Leave"
          color="orange"
        />
        <StatCard
          icon={Calendar}
          label="Total Work Days"
          value="22 Days"
          subtext="August 2026"
          color="purple"
        />
      </div>

      {/* Check In / Check Out Action Card */}
      <Card title="Today's Attendance Action" className="mb-6">
        <div style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          flexWrap: 'wrap',
          gap: '16px',
          backgroundColor: 'var(--color-bg-page)',
          padding: '20px',
          borderRadius: 'var(--radius-md)',
          border: '1px solid var(--color-border)'
        }}>
          <div>
            <span style={{ fontSize: '13px', color: 'var(--color-text-muted)' }}>Current Status: </span>
            <Badge variant={isCheckedIn ? 'success' : 'neutral'}>
              {isCheckedIn ? 'Checked In' : 'Checked Out'}
            </Badge>
            <div style={{ marginTop: '8px', fontSize: '14px', color: 'var(--color-text-dark)' }}>
              Check In: <strong>{checkInTime}</strong> | Check Out: <strong>{checkOutTime || 'Not checked out'}</strong>
            </div>
          </div>
          <div style={{ display: 'flex', gap: '12px' }}>
            {isCheckedIn ? (
              <Button variant="danger" onClick={handleCheckOut}>
                <LogOut size={16} /> Check Out Now
              </Button>
            ) : (
              <Button variant="success" onClick={handleCheckIn}>
                <LogIn size={16} /> Check In Now
              </Button>
            )}
          </div>
        </div>
      </Card>

      {/* History Table */}
      <Card
        title={`Attendance Logs (${activeView.toUpperCase()})`}
        subtitle="Detailed log of date, clock times, hours, and status"
        noPadding
      >
        <Table columns={columns} data={logs} keyField="id" />
      </Card>
    </div>
  );
};

export default EmployeeAttendance;
