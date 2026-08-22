import { mockLeaveBalances, mockEmployeeLeaveRequests, mockAdminLeaveRequests } from '../data/leaveData';

export const leaveService = {
  async getLeaveBalances() {
    return { data: mockLeaveBalances };
  },
  async getMyRequests() {
    return { data: mockEmployeeLeaveRequests };
  },
  async applyLeave(leavePayload) {
    return { success: true, data: { id: `LV-${Date.now()}`, ...leavePayload, status: 'Pending' } };
  },
  async getAllRequests() {
    return { data: mockAdminLeaveRequests };
  },
  async updateStatus(requestId, status, comments = '') {
    return { success: true, message: `Request ${requestId} updated to ${status}` };
  }
};
