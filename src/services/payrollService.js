import { mockSalarySummary, mockEmployeePayslips, mockAdminPayrollList } from '../data/payrollData';

export const payrollService = {
  async getSalarySummary() {
    return { data: mockSalarySummary };
  },
  async getMyPayslips() {
    return { data: mockEmployeePayslips };
  },
  async getAllPayroll() {
    return { data: mockAdminPayrollList };
  },
  async updateSalaryStructure(empId, salaryData) {
    return { success: true, message: `Salary structure updated for ${empId}` };
  }
};
