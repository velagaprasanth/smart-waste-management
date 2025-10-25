import { API_ENDPOINTS, HTTP_METHODS, getAuthHeaders, getFileUploadHeaders } from './config.js';

// Generic API request function
const apiRequest = async (url, options = {}) => {
  try {
    const response = await fetch(url, {
      headers: getAuthHeaders(),
      ...options
    });

    if (!response.ok) {
      if (response.status === 401) {
        // Token expired or invalid
        localStorage.removeItem('authToken');
        localStorage.removeItem('userProfile');
        window.location.href = '/login';
        throw new Error('Authentication failed');
      }
      
      const errorData = await response.json().catch(() => ({}));
      throw new Error(errorData.message || `HTTP error! status: ${response.status}`);
    }

    return await response.json();
  } catch (error) {
    console.error('API Request failed:', error);
    throw error;
  }
};

// Authentication Services
export const authService = {
  async login(email, password) {
    return apiRequest(API_ENDPOINTS.AUTH.LOGIN, {
      method: HTTP_METHODS.POST,
      body: JSON.stringify({ email, password })
    });
  },

  async register(userData) {
    return apiRequest(API_ENDPOINTS.AUTH.REGISTER, {
      method: HTTP_METHODS.POST,
      body: JSON.stringify(userData)
    });
  },

  async logout() {
    return apiRequest(API_ENDPOINTS.AUTH.LOGOUT, {
      method: HTTP_METHODS.POST
    });
  },

  async getProfile() {
    return apiRequest(API_ENDPOINTS.AUTH.PROFILE);
  },

  async updateProfile(profileData) {
    return apiRequest(API_ENDPOINTS.AUTH.PROFILE, {
      method: HTTP_METHODS.PUT,
      body: JSON.stringify(profileData)
    });
  }
};

// User Services
export const userService = {
  async getAllUsers() {
    return apiRequest(API_ENDPOINTS.USERS.BASE);
  },

  async getUserById(id) {
    return apiRequest(API_ENDPOINTS.USERS.PROFILE(id));
  },

  async updateUser(id, userData) {
    return apiRequest(API_ENDPOINTS.USERS.UPDATE(id), {
      method: HTTP_METHODS.PUT,
      body: JSON.stringify(userData)
    });
  },

  async deleteUser(id) {
    return apiRequest(API_ENDPOINTS.USERS.DELETE(id), {
      method: HTTP_METHODS.DELETE
    });
  }
};

// Pickup Services
export const pickupService = {
  async getAll() {
    return apiRequest(`${API_ENDPOINTS.PICKUPS.BASE}/all`);
  },

  async create(pickupData) {
    return apiRequest(API_ENDPOINTS.PICKUPS.CREATE, {
      method: HTTP_METHODS.POST,
      body: JSON.stringify(pickupData)
    });
  },

  async getUserPickups() {
    return apiRequest(`${API_ENDPOINTS.PICKUPS.BASE}/user`);
  },

  async getAvailable() {
    return apiRequest(`${API_ENDPOINTS.PICKUPS.BASE}/available`);
  },

  async getAssigned() {
    return apiRequest(`${API_ENDPOINTS.PICKUPS.BASE}/assigned`);
  },

  async acceptRequest(id) {
    return apiRequest(`${API_ENDPOINTS.PICKUPS.BASE}/${id}/accept`, {
      method: HTTP_METHODS.POST
    });
  },

  async completeRequest(id) {
    return apiRequest(`${API_ENDPOINTS.PICKUPS.BASE}/${id}/complete`, {
      method: HTTP_METHODS.POST
    });
  },

  async updatePickup(id, pickupData) {
    return apiRequest(API_ENDPOINTS.PICKUPS.UPDATE(id), {
      method: HTTP_METHODS.PUT,
      body: JSON.stringify(pickupData)
    });
  },

  async deletePickup(id) {
    return apiRequest(API_ENDPOINTS.PICKUPS.DELETE(id), {
      method: HTTP_METHODS.DELETE
    });
  }
};

// Collector Services
export const collectorService = {
  async getAllCollectors() {
    return apiRequest(API_ENDPOINTS.COLLECTORS.BASE);
  },

  async getAvailableCollectors() {
    return apiRequest(API_ENDPOINTS.COLLECTORS.AVAILABLE);
  },

  async getCollectorTasks(id) {
    return apiRequest(API_ENDPOINTS.COLLECTORS.TASKS(id));
  },

  async updateCollectorStatus(id, status) {
    return apiRequest(API_ENDPOINTS.COLLECTORS.UPDATE_STATUS(id), {
      method: HTTP_METHODS.PUT,
      body: JSON.stringify({ status })
    });
  }
};

// Rewards Services
export const rewardsService = {
  async getUserRewards(userId) {
    return apiRequest(API_ENDPOINTS.REWARDS.USER(userId));
  },

  async redeemReward(rewardData) {
    return apiRequest(API_ENDPOINTS.REWARDS.REDEEM, {
      method: HTTP_METHODS.POST,
      body: JSON.stringify(rewardData)
    });
  },

  async getRewardHistory(userId) {
    return apiRequest(API_ENDPOINTS.REWARDS.HISTORY(userId));
  }
};

// Reports Services
export const reportsService = {
  async getDashboardData() {
    return apiRequest(API_ENDPOINTS.REPORTS.DASHBOARD);
  },

  async getAnalytics() {
    return apiRequest(API_ENDPOINTS.REPORTS.ANALYTICS);
  },

  async exportReport(type) {
    const response = await fetch(API_ENDPOINTS.REPORTS.EXPORT(type), {
      headers: getAuthHeaders()
    });
    
    if (!response.ok) {
      throw new Error(`Failed to export ${type} report`);
    }
    
    return response.blob();
  }
};

// Support Services
export const supportService = {
  async getTickets() {
    return apiRequest(API_ENDPOINTS.SUPPORT.TICKETS);
  },

  async createTicket(ticketData) {
    return apiRequest(API_ENDPOINTS.SUPPORT.CREATE, {
      method: HTTP_METHODS.POST,
      body: JSON.stringify(ticketData)
    });
  },

  async updateTicket(id, updateData) {
    return apiRequest(API_ENDPOINTS.SUPPORT.UPDATE(id), {
      method: HTTP_METHODS.PUT,
      body: JSON.stringify(updateData)
    });
  },

  async getFAQ() {
    return apiRequest(API_ENDPOINTS.SUPPORT.FAQ);
  }
};

// File Upload Services
export const uploadService = {
  async uploadImage(file, metadata = {}) {
    const formData = new FormData();
    formData.append('image', file);
    formData.append('metadata', JSON.stringify(metadata));

    const response = await fetch(API_ENDPOINTS.UPLOAD.IMAGE, {
      method: HTTP_METHODS.POST,
      headers: getFileUploadHeaders(),
      body: formData
    });

    if (!response.ok) {
      throw new Error('Failed to upload image');
    }

    return await response.json();
  },

  async uploadDocument(file, metadata = {}) {
    const formData = new FormData();
    formData.append('document', file);
    formData.append('metadata', JSON.stringify(metadata));

    const response = await fetch(API_ENDPOINTS.UPLOAD.DOCUMENT, {
      method: HTTP_METHODS.POST,
      headers: getFileUploadHeaders(),
      body: formData
    });

    if (!response.ok) {
      throw new Error('Failed to upload document');
    }

    return await response.json();
  }
};