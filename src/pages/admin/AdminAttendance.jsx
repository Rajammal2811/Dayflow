import React, { useState } from 'react';
import { Clock, CheckCircle, Coffee, Calendar, XCircle, Filter } from 'lucide-react';
import Card from '../../components/common/Card';
import StatCard from '../../components/common/StatCard';
import Badge from '../../components/common/Badge';
import Table from '../../components/common/Table';
import FormField from '../../components/FormField';
import Input from '../../components/Input';
import { mockAdminAttendanceList, mockAttendanceStats } from '../../data/attendanceData';

const AdminAttendance = () => {
  const [attendanceRecords, setAttendanceRecords] = useState(mockAdminAttendanceList);
  const [selectedDate, setSelectedDate] = useState('2026-08-22');
  const [statusFilter, setStatusFilter] = useState('All');

  const filteredRecords = attendanceRecords.filter((r) => {
    const matchesDate = !selectedDate || r.date === selectedDate;
    const matchesStatus = statusFilter === 'All' || r.status === statusFilter;
    return matchesDate && matchesStatus;
  });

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
    {
      title: 'Employee Name',
      key: 'employee',
      render: (val, row) => (
        <div>
          <strong style={{ color: 'var(--color-text-dark)' }}>{val}</strong>
          <div style={{ fontSize: '12px', color: 'var(--color-text-muted)' }}>{row.empId} · {row.department}</div>
        </div>
      ),
    },
    { title: 'Date', key: 'date' },
    { title: 'Check In', key: 'checkIn' },
    { title: 'Check Out', key: 'checkOut' },
    { title: 'Working Hours', key: 'workingHours' },
    {
      title: 'Status',
      key: 'status',
      render: (status) => <Badge variant={statusVariant(status)}>{status}</Badge>,
    },
  ];

  return (
    <div>
      {/* Page Header */}
      <div className="page-header">
        <div>
          <h1 className="page-header-title">Organization Attendance</h1>
          <p className="page-header-sub">Daily check-in logs and workplace presence monitoring</p>
        </div>
      </div>

      {/* KPI Stats Overview */}
      <div className="grid-stats-4">
        <StatCard
          icon={CheckCircle}
          label="Present Today"
          value={mockAttendanceStats.presentToday}
          subtext="Employees checked in"
          color="green"
        />
        <StatCard
          icon={XCircle}
          label="Absent Today"
          value={mockAttendanceStats.absentToday}
          subtext="Unexcused absence"
          color="red"
        />
        <StatCard
          icon={Coffee}
          label="Half Day"
          value={mockAttendanceStats.halfDayToday}
          subtext="Half-shift attendance"
          color="orange"
        />
        <StatCard
          icon={Calendar}
          label="On Leave"
          value={mockAttendanceStats.onLeaveToday}
          subtext="Approved leave status"
          color="blue"
        />
      </div>

      {/* Filter Bar */}
      <div className="filter-bar">
        <div className="filter-group">
          <label style={{ fontSize: '13px', fontWeight: 600, color: 'var(--color-text-dark)' }}>Select Date:</label>
          <Input
            type="date"
            style={{ width: '180px' }}
            value={selectedDate}
            onChange={(e) => setSelectedDate(e.target.value)}
          />
        </div>

        <div className="filter-group">
          <label style={{ fontSize: '13px', fontWeight: 600, color: 'var(--color-text-dark)' }}>Status Filter:</label>
          <select
            className="form-select"
            style={{ width: '160px' }}
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
          >
            <option value="All">All Statuses</option>
            <option value="Present">Present</option>
            <option value="Absent">Absent</option>
            <option value="Half Day">Half Day</option>
            <option value="Leave">Leave</option>
          </select>
        </div>
      </div>

      {/* Attendance Logs Table */}
      <Card title={`Attendance Logs (${filteredRecords.length})`} noPadding>
        <Table columns={columns} data={filteredRecords} keyField="id" />
      </Card>
    </div>
  );
};

export default AdminAttendance;
