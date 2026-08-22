import { mockCurrentEmployee, mockEmployeesList } from '../data/employeesData';

export const employeeService = {
  async getProfile() {
    return { data: mockCurrentEmployee };
  },
  async updateProfile(profileData) {
    return { success: true, data: profileData };
  },
  async getAllEmployees() {
    return { data: mockEmployeesList };
  },
  async getEmployeeById(id) {
    const emp = mockEmployeesList.find(e => e.id === id);
    return { data: emp || mockCurrentEmployee };
  }
};
