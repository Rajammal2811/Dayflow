export const mockReportsData = {
  attendanceStats: {
    totalWorkDays: 22,
    presentRate: 91.6,
    absentRate: 3.2,
    leaveRate: 3.5,
    halfDayRate: 1.7,
    breakdown: [
      { label: 'Present', count: 41, color: '#10b981', percentage: '85%' },
      { label: 'Absent', count: 3, color: '#ef4444', percentage: '6%' },
      { label: 'On Leave', count: 2, color: '#3b82f6', percentage: '5%' },
      { label: 'Half Day', count: 2, color: '#f59e0b', percentage: '4%' },
    ]
  },
  leaveStats: {
    totalRequestsThisMonth: 18,
    approved: 14,
    pending: 3,
    rejected: 1,
    approvalRate: 87.5,
    leaveTypeDistribution: [
      { type: 'Annual Leave', count: 9, percentage: '50%' },
      { type: 'Sick Leave', count: 5, percentage: '28%' },
      { type: 'Casual Leave', count: 4, percentage: '22%' },
    ]
  },
  salaryOverview: {
    totalMonthlyPayroll: 444250,
    averageSalary: 74041,
    totalBasic: 375000,
    totalAllowances: 232000,
    totalDeductions: 97750,
    departmentPayroll: [
      { department: 'Engineering', amount: 259250, count: 3 },
      { department: 'Human Resources', amount: 84000, count: 1 },
      { department: 'Finance', amount: 71000, count: 1 },
      { department: 'Product & Design', amount: 66000, count: 1 },
      { department: 'Marketing', amount: 52000, count: 1 },
    ]
  }
};
