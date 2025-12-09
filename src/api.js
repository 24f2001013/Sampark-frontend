const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

// Get token from localStorage
const getToken = () => localStorage.getItem('token');

// Generic fetch wrapper
async function apiCall(endpoint, options = {}) {
  const token = getToken();
  const headers = {
    'Content-Type': 'application/json',
    ...options.headers,
  };

  if (token) {
    headers['Authorization'] = `Bearer ${token}`;
  }

  const response = await fetch(`${API_URL}${endpoint}`, {
    ...options,
    headers,
  });

  if (!response.ok) {
    const error = await response.json();
    throw new Error(error.error || 'Something went wrong');
  }

  return response.json();
}

// Authentication
export const authAPI = {
  login: (registrationNumber, password) =>
    apiCall('/login', {
      method: 'POST',
      body: JSON.stringify({
        registration_number: registrationNumber,
        password,
      }),
    }),

  register: (userData) =>
    apiCall('/register', {
      method: 'POST',
      body: JSON.stringify(userData),
    }),
};

// User Profile
export const profileAPI = {
  getProfile: () => apiCall('/profile'),

  updateProfile: (profileData) =>
    apiCall('/profile', {
      method: 'PUT',
      body: JSON.stringify(profileData),
    }),
};

// Connections
export const connectionAPI = {
  getConnections: () => apiCall('/connections'),

  createConnection: (scannedRegistrationNumber) =>
    apiCall('/connect', {
      method: 'POST',
      body: JSON.stringify({
        scanned_registration_number: scannedRegistrationNumber,
      }),
    }),

  scanProfile: (registrationNumber) =>
    apiCall(`/scan/${registrationNumber}`),
};

// Analytics
export const analyticsAPI = {
  getStats: () => apiCall('/analytics/stats'),

  getThemes: (themeName = '') =>
    apiCall(`/analytics/themes${themeName ? `?theme=${themeName}` : ''}`),
};

// Admin
export const adminAPI = {
  getPendingRegistrations: () => apiCall('/admin/pending-registrations'),

  approveRegistration: (userId) =>
    apiCall(`/admin/approve/${userId}`, {
      method: 'POST',
    }),

  rejectRegistration: (userId) =>    // ← ADD THIS
    apiCall(`/admin/reject/${userId}`, {
      method: 'POST',
    }),

  getAllUsers: () => apiCall('/admin/users'),
};

export default {
  auth: authAPI,
  profile: profileAPI,
  connection: connectionAPI,
  analytics: analyticsAPI,
  admin: adminAPI,
};