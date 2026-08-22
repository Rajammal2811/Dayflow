/**
 * API Client Shell for Dayflow HRMS.
 * Ready for backend REST API integration.
 */
const BASE_URL = process.env.VITE_API_BASE_URL || '/api/v1';

export const apiClient = async (endpoint, options = {}) => {
  const defaultHeaders = {
    'Content-Type': 'application/json',
    Accept: 'application/json',
  };

  const config = {
    ...options,
    headers: {
      ...defaultHeaders,
      ...options.headers,
    },
  };

  try {
    const response = await fetch(`${BASE_URL}${endpoint}`, config);
    if (!response.ok) {
      const errorData = await response.json().catch(() => ({}));
      throw new Error(errorData.message || `HTTP Error ${response.status}`);
    }
    return await response.json();
  } catch (error) {
    console.warn(`[API Client] Service call to ${endpoint} returned placeholder/error:`, error.message);
    throw error;
  }
};
