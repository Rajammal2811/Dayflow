import { mockCurrentEmployee } from '../data/employeesData';

export const authService = {
  async login(credentials) {
    // API Placeholder - ready for backend REST integration
    return { success: true, user: mockCurrentEmployee, token: 'mock-jwt-token' };
  },
  async signup(userData) {
    return { success: true, message: 'Account registered successfully.' };
  },
  async logout() {
    return { success: true };
  }
};
