export const mockTodayAttendance = {
  checkIn: '09:02 AM',
  checkOut: null,
  status: 'Present',
  workHours: '6h 15m',
  breakTime: '45m',
  location: 'Office – Main Campus',
  isCheckedIn: true,
};

export const mockEmployeeAttendanceLogs = [
  { id: '1', date: '2026-08-22', checkIn: '09:02 AM', checkOut: '06:05 PM', workingHours: '8h 18m', status: 'Present', notes: 'On Time' },
  { id: '2', date: '2026-08-21', checkIn: '09:15 AM', checkOut: '06:12 PM', workingHours: '8h 12m', status: 'Present', notes: 'Regular day' },
  { id: '3', date: '2026-08-20', checkIn: '08:55 AM', checkOut: '05:58 PM', workingHours: '8h 18m', status: 'Present', notes: 'On Time' },
  { id: '4', date: '2026-08-19', checkIn: '09:30 AM', checkOut: '01:30 PM', workingHours: '4h 00m', status: 'Half Day', notes: 'Medical Leave in PM' },
  { id: '5', date: '2026-08-18', checkIn: '09:00 AM', checkOut: '06:00 PM', workingHours: '8h 00m', status: 'Present', notes: 'On Time' },
  { id: '6', date: '2026-08-17', checkIn: '09:10 AM', checkOut: '06:15 PM', workingHours: '8h 05m', status: 'Present', notes: 'Regular day' },
  { id: '7', date: '2026-08-14', checkIn: '-', checkOut: '-', workingHours: '0h 00m', status: 'Leave', notes: 'Approved Casual Leave' },
  { id: '8', date: '2026-08-13', checkIn: '09:05 AM', checkOut: '06:00 PM', workingHours: '8h 10m', status: 'Present', notes: 'On Time' },
];

export const mockAdminAttendanceList = [
  { id: 'att-1', employee: 'Rajammal S.', empId: 'EMP-2024-0042', department: 'Engineering', date: '2026-08-22', checkIn: '09:02 AM', checkOut: '06:05 PM', workingHours: '8h 18m', status: 'Present' },
  { id: 'att-2', employee: 'Ananya Sharma', empId: 'EMP-2024-0018', department: 'Human Resources', date: '2026-08-22', checkIn: '08:50 AM', checkOut: '05:55 PM', workingHours: '8h 20m', status: 'Present' },
  { id: 'att-3', employee: 'Vikramaditya Roy', empId: 'EMP-2024-0029', department: 'Engineering', date: '2026-08-22', checkIn: '09:20 AM', checkOut: '06:30 PM', workingHours: '8h 10m', status: 'Present' },
  { id: 'att-4', employee: 'Priya Sundaram', empId: 'EMP-2024-0055', department: 'Product & Design', date: '2026-08-22', checkIn: '09:45 AM', checkOut: '01:45 PM', workingHours: '4h 00m', status: 'Half Day' },
  { id: 'att-5', employee: 'Karthik Raja', empId: 'EMP-2024-0062', department: 'Finance', date: '2026-08-22', checkIn: '-', checkOut: '-', workingHours: '0h 00m', status: 'Leave' },
  { id: 'att-6', employee: 'Meera Deshmukh', empId: 'EMP-2024-0071', department: 'Marketing', date: '2026-08-22', checkIn: '-', checkOut: '-', workingHours: '0h 00m', status: 'Absent' },
  { id: 'att-7', employee: 'Arjun Patel', empId: 'EMP-2024-0088', department: 'Engineering', date: '2026-08-22', checkIn: '09:00 AM', checkOut: '06:00 PM', workingHours: '8h 00m', status: 'Present' },
];

export const mockAttendanceStats = {
  totalEmployees: 48,
  presentToday: 41,
  absentToday: 3,
  halfDayToday: 2,
  onLeaveToday: 2,
  attendancePercentage: 91.6,
};
