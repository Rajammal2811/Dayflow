export const mockLeaveBalances = [
  { id: '1', type: 'Annual Leave', total: 21, used: 8, remaining: 13, color: '#3b82f6' },
  { id: '2', type: 'Sick Leave', total: 10, used: 2, remaining: 8, color: '#10b981' },
  { id: '3', type: 'Casual Leave', total: 7, used: 1, remaining: 6, color: '#f59e0b' },
  { id: '4', type: 'Maternity/Paternity', total: 90, used: 0, remaining: 90, color: '#8b5cf6' },
];

export const mockEmployeeLeaveRequests = [
  {
    id: 'LV-2026-001',
    type: 'Annual Leave',
    startDate: '2026-08-28',
    endDate: '2026-08-30',
    days: 3,
    reason: 'Family vacation to Ooty',
    status: 'Pending',
    appliedOn: '2026-08-20',
    comments: ''
  },
  {
    id: 'LV-2026-002',
    type: 'Sick Leave',
    startDate: '2026-09-05',
    endDate: '2026-09-05',
    days: 1,
    reason: 'Routine annual dental checkup',
    status: 'Approved',
    appliedOn: '2026-08-15',
    comments: 'Approved by Suresh Kumar'
  },
  {
    id: 'LV-2026-003',
    type: 'Casual Leave',
    startDate: '2026-07-12',
    endDate: '2026-07-12',
    days: 1,
    reason: 'Personal urgent errand',
    status: 'Approved',
    appliedOn: '2026-07-10',
    comments: 'Approved'
  },
  {
    id: 'LV-2026-004',
    type: 'Annual Leave',
    startDate: '2026-06-01',
    endDate: '2026-06-05',
    days: 5,
    reason: 'Summer trip',
    status: 'Rejected',
    appliedOn: '2026-05-25',
    comments: 'Sprint milestone release week - request rescheduled'
  }
];

export const mockAdminLeaveRequests = [
  {
    id: 'LV-2026-001',
    employee: 'Rajammal S.',
    empId: 'EMP-2024-0042',
    department: 'Engineering',
    type: 'Annual Leave',
    startDate: '2026-08-28',
    endDate: '2026-08-30',
    days: 3,
    reason: 'Family vacation to Ooty',
    status: 'Pending',
    appliedOn: '2026-08-20',
    comments: ''
  },
  {
    id: 'LV-2026-005',
    employee: 'Karthik Raja',
    empId: 'EMP-2024-0062',
    department: 'Finance',
    type: 'Casual Leave',
    startDate: '2026-08-22',
    endDate: '2026-08-24',
    days: 3,
    reason: 'Home renovation emergency',
    status: 'Pending',
    appliedOn: '2026-08-21',
    comments: ''
  },
  {
    id: 'LV-2026-006',
    employee: 'Meera Deshmukh',
    empId: 'EMP-2024-0071',
    department: 'Marketing',
    type: 'Sick Leave',
    startDate: '2026-08-25',
    endDate: '2026-08-26',
    days: 2,
    reason: 'Viral fever rest',
    status: 'Pending',
    appliedOn: '2026-08-21',
    comments: ''
  },
  {
    id: 'LV-2026-002',
    employee: 'Rajammal S.',
    empId: 'EMP-2024-0042',
    department: 'Engineering',
    type: 'Sick Leave',
    startDate: '2026-09-05',
    endDate: '2026-09-05',
    days: 1,
    reason: 'Dental checkup',
    status: 'Approved',
    appliedOn: '2026-08-15',
    comments: 'Approved by Admin'
  },
  {
    id: 'LV-2026-007',
    employee: 'Ananya Sharma',
    empId: 'EMP-2024-0018',
    department: 'Human Resources',
    type: 'Annual Leave',
    startDate: '2026-08-10',
    endDate: '2026-08-14',
    days: 5,
    reason: 'Personal leave',
    status: 'Approved',
    appliedOn: '2026-08-01',
    comments: 'Enjoy your break!'
  }
];
