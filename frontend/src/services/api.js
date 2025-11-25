/**
 * ==========================================
 * WASTE2WEALTH FRONTEND - API SERVICE
 * ==========================================
 * Simplified API service - only auth and user management
 * ==========================================
 */

const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://127.0.0.1:5000';
const API_PREFIX = '/api/v1';

// ===== UTILITY FUNCTIONS =====

/**
 * Get stored JWT token
 */
export const getToken = () => {
  return localStorage.getItem('waste2wealth_token');
};

/**
 * Set JWT token in localStorage
 */
export const setToken = (token) => {
  localStorage.setItem('waste2wealth_token', token);
};

/**
 * Remove JWT token from localStorage
 */
export const removeToken = () => {
  localStorage.removeItem('waste2wealth_token');
  localStorage.removeItem('waste2wealth_user');
  localStorage.removeItem('waste2wealth_refresh_token');
};

/**
 * Get stored user data
 */
export const getUser = () => {
  const userData = localStorage.getItem('waste2wealth_user');
  return userData ? JSON.parse(userData) : null;
};

/**
 * Set user data in localStorage
 */
export const setUser = (user) => {
  localStorage.setItem('waste2wealth_user', JSON.stringify(user));
};

/**
 * Get refresh token
 */
export const getRefreshToken = () => {
  return localStorage.getItem('waste2wealth_refresh_token');
};

/**
 * Set refresh token
 */
export const setRefreshToken = (refreshToken) => {
  localStorage.setItem('waste2wealth_refresh_token', refreshToken);
};

/**
 * Generic API request function
 */
const apiRequest = async (endpoint, options = {}) => {
  const url = `${API_BASE_URL}${API_PREFIX}${endpoint}`;
  const token = getToken();
  
  const config = {
    headers: {
      'Content-Type': 'application/json',
      ...(token && { Authorization: `Bearer ${token}` }),
      ...options.headers,
    },
    ...options,
  };

  try {
    const response = await fetch(url, config);
    const data = await response.json();

    if (!response.ok) {
      // Handle token expiration
      if (response.status === 401 && token) {
        // Try to refresh token
        const refreshed = await refreshAccessToken();
        if (refreshed) {
          // Retry the original request with new token
          const newToken = getToken();
          config.headers.Authorization = `Bearer ${newToken}`;
          const retryResponse = await fetch(url, config);
          return retryResponse.json();
        } else {
          // Refresh failed, logout user
          removeToken();
          window.location.href = '/auth/login';
          throw new Error('Session expired. Please log in again.');
        }
      }
      
      const errorMessage = data.error || data.message || 'API request failed';
      throw new Error(errorMessage);
    }

    return data;
  } catch (error) {
    console.error('API Request Error:', error);
    throw error;
  }
};

/**
 * Refresh access token using refresh token
 */
const refreshAccessToken = async () => {
  const refreshToken = getRefreshToken();
  if (!refreshToken) return false;

  try {
    const response = await fetch(`${API_BASE_URL}${API_PREFIX}/auth/refresh`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ refresh_token: refreshToken }),
    });

    if (response.ok) {
      const data = await response.json();
      setToken(data.access_token);
      return true;
    }
    return false;
  } catch (error) {
    console.error('Token refresh failed:', error);
    return false;
  }
};

// ===== AUTHENTICATION API =====

export const authAPI = {
  /**
   * Register household user
   */
  registerHousehold: async (userData) => {
    return apiRequest('/auth/register/household', {
      method: 'POST',
      body: JSON.stringify(userData),
    });
  },

  /**
   * Register Recycler user
   */
  registerRecycler: async (userData) => {
    return apiRequest('/auth/register/recycler', {
      method: 'POST',
      body: JSON.stringify(userData),
    });
  },

  /**
   * Register driver user (self-service)
   */
  registerDriver: async (userData) => {
    return apiRequest('/auth/register/driver', {
      method: 'POST',
      body: JSON.stringify(userData),
    });
  },

  /**
   * Verify OTP code
   */
  verifyOTP: async (email, otpCode) => {
    return apiRequest('/auth/verify-otp', {
      method: 'POST',
      body: JSON.stringify({ email, otp_code: otpCode }),
    });
  },

  /**
   * Resend OTP code
   */
  resendOTP: async (email) => {
    return apiRequest('/auth/resend-otp', {
      method: 'POST',
      body: JSON.stringify({ email }),
    });
  },

  /**
   * Login user
   */
  login: async (credentials) => {
    const response = await apiRequest('/auth/login', {
      method: 'POST',
      body: JSON.stringify(credentials),
    });
    
    if (response.tokens) {
      setToken(response.tokens.access_token);
      setRefreshToken(response.tokens.refresh_token);
      setUser(response.user);
    }
    
    return response;
  },

  /**
   * Logout user
   */
  logout: async () => {
    try {
      await apiRequest('/auth/logout', { method: 'POST' });
    } catch (error) {
      console.error('Logout error:', error);
    } finally {
      removeToken();
    }
  },

  /**
   * Get current user profile
   */
  getCurrentUser: async () => {
    return apiRequest('/auth/me');
  },
};

// ===== USER MANAGEMENT API =====

export const userAPI = {
  /**
   * Get current user profile
   */
  getCurrentUser: async () => {
    return apiRequest('/users/me');
  },

  /**
   * Update current user profile
   */
  updateProfile: async (userData) => {
    return apiRequest('/users/me', {
      method: 'PUT',
      body: JSON.stringify(userData),
    });
  },
};

// ===== ADMIN API =====

export const adminAPI = {
  /**
   * Create city council user
   */
  createCityCouncil: async (userData) => {
    return apiRequest('/admin/create-city-council', {
      method: 'POST',
      body: JSON.stringify(userData),
    });
  },

  /**
   * Get all users
   */
  getUsers: async (params = {}) => {
    // Filter out undefined/null values
    const cleanParams = Object.fromEntries(
      Object.entries(params).filter(([_, v]) => v != null && v !== '')
    );
    const queryString = new URLSearchParams(cleanParams).toString();
    return apiRequest(`/admin/users${queryString ? `?${queryString}` : ''}`);
  },

  /**
   * Get pending drivers
   */
  getPendingDrivers: async () => {
    return apiRequest('/admin/drivers/pending');
  },

  /**
   * Verify driver (approve/reject)
   */
  verifyDriver: async (driverId, action, notes = '') => {
    return apiRequest(`/admin/drivers/${driverId}/verify`, {
      method: 'POST',
      body: JSON.stringify({ action, notes }),
    });
  },

  /**
   * Get pending recyclers
   */
  getPendingRecyclers: async () => {
    return apiRequest('/admin/recyclers/pending');
  },

  /**
   * Verify recycler (approve/reject)
   */
  verifyRecycler: async (recyclerId, action, notes = '') => {
    return apiRequest(`/admin/recyclers/${recyclerId}/verify`, {
      method: 'POST',
      body: JSON.stringify({ action, notes }),
    });
  },

  /**
   * Delete user
   */
  deleteUser: async (userId) => {
    return apiRequest(`/admin/users/${userId}`, {
      method: 'DELETE',
    });
  },

  /**
   * Update user
   */
  updateUser: async (userId, userData) => {
    return apiRequest(`/admin/users/${userId}`, {
      method: 'PUT',
      body: JSON.stringify(userData),
    });
  },

  /**
   * Activate/Deactivate user
   */
  activateUser: async (userId, action) => {
    return apiRequest(`/admin/users/${userId}/activate`, {
      method: 'POST',
      body: JSON.stringify({ action }),
    });
  },
};

// ===== HEALTH CHECK API =====

export const healthAPI = {
  /**
   * Check API health
   */
  checkHealth: async () => {
    const response = await fetch(`${API_BASE_URL}/health`);
    return response.json();
  },

  /**
   * Get API info
   */
  getAPIInfo: async () => {
    const response = await fetch(`${API_BASE_URL}/api/info`);
    return response.json();
  },
};

// ===== AUTHENTICATION HELPERS =====

/**
 * Check if user is authenticated
 */
export const isAuthenticated = () => {
  return !!getToken();
};

/**
 * Check if user has specific role
 */
export const hasRole = (role) => {
  const user = getUser();
  return user?.roles?.includes(role) || false;
};

/**
 * Check if user has specific user type
 */
export const hasUserType = (userType) => {
  const user = getUser();
  return user?.user_type === userType;
};

/**
 * Get user's dashboard route based on user type
 */
export const getDashboardRoute = (userType) => {
  const routes = {
    household: '/dashboard/household',
    recycler: '/dashboard/recycler',
    city_council: '/dashboard/city-council',
    driver: '/dashboard/driver',
    admin: '/dashboard/admin',
  };
  return routes[userType] || '/dashboard';
};

export default {
  authAPI,
  userAPI,
  adminAPI,
  healthAPI,
  isAuthenticated,
  hasRole,
  hasUserType,
  getDashboardRoute,
  getToken,
  setToken,
  removeToken,
  getUser,
  setUser,
};
