// API Configuration for Smart Waste Management System

const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:3001/api';

// API Endpoints
export const API_ENDPOINTS = {
  // Authentication
  AUTH: {
    LOGIN: `${API_BASE_URL}/auth/login`,
    REGISTER: `${API_BASE_URL}/auth/register`,
    LOGOUT: `${API_BASE_URL}/auth/logout`,
    REFRESH: `${API_BASE_URL}/auth/refresh`,
    PROFILE: `${API_BASE_URL}/auth/profile`
  },
  
  // Users
  USERS: {
    BASE: `${API_BASE_URL}/users`,
    PROFILE: (id) => `${API_BASE_URL}/users/${id}`,
    UPDATE: (id) => `${API_BASE_URL}/users/${id}`,
    DELETE: (id) => `${API_BASE_URL}/users/${id}`
  },
  
  // Pickup Requests
  PICKUPS: {
    BASE: `${API_BASE_URL}/pickups`,
    CREATE: `${API_BASE_URL}/pickups`,
    UPDATE: (id) => `${API_BASE_URL}/pickups/${id}`,
    DELETE: (id) => `${API_BASE_URL}/pickups/${id}`,
    USER: (userId) => `${API_BASE_URL}/pickups/user/${userId}`,
    ASSIGN: (id) => `${API_BASE_URL}/pickups/${id}/assign`,
    COMPLETE: (id) => `${API_BASE_URL}/pickups/${id}/complete`
  },
  
  // Collectors
  COLLECTORS: {
    BASE: `${API_BASE_URL}/collectors`,
    AVAILABLE: `${API_BASE_URL}/collectors/available`,
    TASKS: (id) => `${API_BASE_URL}/collectors/${id}/tasks`,
    UPDATE_STATUS: (id) => `${API_BASE_URL}/collectors/${id}/status`
  },
  
  // Rewards
  REWARDS: {
    BASE: `${API_BASE_URL}/rewards`,
    USER: (userId) => `${API_BASE_URL}/rewards/user/${userId}`,
    REDEEM: `${API_BASE_URL}/rewards/redeem`,
    HISTORY: (userId) => `${API_BASE_URL}/rewards/history/${userId}`
  },
  
  // Reports
  REPORTS: {
    DASHBOARD: `${API_BASE_URL}/reports/dashboard`,
    ANALYTICS: `${API_BASE_URL}/reports/analytics`,
    EXPORT: (type) => `${API_BASE_URL}/reports/export/${type}`
  },
  
  // Support
  SUPPORT: {
    TICKETS: `${API_BASE_URL}/support/tickets`,
    CREATE: `${API_BASE_URL}/support/create`,
    UPDATE: (id) => `${API_BASE_URL}/support/tickets/${id}`,
    FAQ: `${API_BASE_URL}/support/faq`
  },
  
  // File Upload
  UPLOAD: {
    IMAGE: `${API_BASE_URL}/upload/image`,
    DOCUMENT: `${API_BASE_URL}/upload/document`
  }
};

// HTTP Methods
export const HTTP_METHODS = {
  GET: 'GET',
  POST: 'POST',
  PUT: 'PUT',
  DELETE: 'DELETE',
  PATCH: 'PATCH'
};

// Request headers
export const getAuthHeaders = () => {
  const token = localStorage.getItem('auth_token');
  return {
    'Content-Type': 'application/json',
    'Authorization': token ? `Bearer ${token}` : ''
  };
};

export const getFileUploadHeaders = () => {
  const token = localStorage.getItem('auth_token');
  return {
    'Authorization': token ? `Bearer ${token}` : ''
    // Don't set Content-Type for file uploads - let browser set it
  };
};

export default {
  API_ENDPOINTS,
  HTTP_METHODS,
  getAuthHeaders,
  getFileUploadHeaders
};