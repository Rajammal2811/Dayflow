import { mockTodayAttendance, mockEmployeeAttendanceLogs, mockAdminAttendanceList } from '../data/attendanceData';

export const attendanceService = {
  async getTodayAttendance() {
    return { data: mockTodayAttendance };
  },
  async checkIn() {
    return { success: true, timestamp: new Date().toLocaleTimeString() };
  },
  async checkOut() {
    return { success: true, timestamp: new Date().toLocaleTimeString() };
  },
  async getMyLogs() {
    return { data: mockEmployeeAttendanceLogs };
  },
  async getAllAttendance() {
    return { data: mockAdminAttendanceList };
  }
};
