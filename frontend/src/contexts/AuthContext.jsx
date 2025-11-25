/**
 * ==========================================
 * WASTE2WEALTH FRONTEND - AUTH CONTEXT
 * ==========================================
 * React context for authentication state management
 * Handles user authentication, role-based access, and routing
 * ==========================================
 */

import React, { createContext, useContext, useState, useEffect } from 'react';
import { authAPI, getUser, setUser, removeToken, isAuthenticated } from '../services/api';

const AuthContext = createContext();

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};

export const AuthProvider = ({ children }) => {
  const [user, setUserState] = useState(null);
  const [loading, setLoading] = useState(true);
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  // Initialize auth state on mount
  useEffect(() => {
    initializeAuth();
  }, []);

  const initializeAuth = async () => {
    try {
      if (isAuthenticated()) {
        const userData = getUser();
        if (userData) {
          setUserState(userData);
          setIsLoggedIn(true);
          
          // Verify token is still valid by fetching current user
          try {
            const currentUser = await authAPI.getCurrentUser();
            if (currentUser.user) {
              setUserState(currentUser.user);
              setUser(currentUser.user);
            }
          } catch (error) {
            console.error('Token validation failed:', error);
            logout();
          }
        }
      }
    } catch (error) {
      console.error('Auth initialization error:', error);
      logout();
    } finally {
      setLoading(false);
    }
  };

  const login = async (credentials) => {
    try {
      setLoading(true);
      const response = await authAPI.login(credentials);
      
      // Check if user must change password
      if (response.must_change_password && response.user) {
        return { 
          success: true, 
          user: response.user, 
          mustChangePassword: true,
          message: response.message 
        };
      }
      
      // Normal login success
      if (response.user) {
        setUserState(response.user);
        setIsLoggedIn(true);
        return { success: true, user: response.user };
      }
      
      return { success: false, error: 'Login failed' };
    } catch (error) {
      console.error('Login error:', error);
      return { success: false, error: error.message };
    } finally {
      setLoading(false);
    }
  };

  const registerHousehold = async (userData) => {
    try {
      setLoading(true);
      const response = await authAPI.registerHousehold(userData);
      
      // Check for email verification response (new flow)
      if (response.message && response.email) {
        return { 
          success: true, 
          data: response,
          needsVerification: true 
        };
      }
      
      // Check for direct registration response (legacy flow)
      if (response.user) {
        setUserState(response.user);
        setIsLoggedIn(true);
        return { success: true, user: response.user };
      }
      
      return { success: false, error: 'Registration failed' };
    } catch (error) {
      console.error('Registration error:', error);
      return { success: false, error: error.message };
    } finally {
      setLoading(false);
    }
  };

  const registerRecycler = async (userData) => {
    try {
      setLoading(true);
      const response = await authAPI.registerRecycler(userData);
      
      // Check for email verification response (new flow)
      if (response.message && response.email) {
        return { 
          success: true, 
          data: response,
          needsVerification: true 
        };
      }
      
      // Check for direct registration response (legacy flow)
      if (response.user) {
        setUserState(response.user);
        setIsLoggedIn(true);
        return { success: true, user: response.user };
      }
      
      return { success: false, error: 'Registration failed' };
    } catch (error) {
      console.error('Registration error:', error);
      return { success: false, error: error.message };
    } finally {
      setLoading(false);
    }
  };

  const registerDriver = async (userData) => {
    try {
      setLoading(true);
      const response = await authAPI.registerDriver(userData);
      
      if (response.user) {
        setUserState(response.user);
        setIsLoggedIn(true);
        return { success: true, user: response.user };
      }
      
      return { success: false, error: 'Registration failed' };
    } catch (error) {
      console.error('Registration error:', error);
      return { success: false, error: error.message };
    } finally {
      setLoading(false);
    }
  };

  const logout = async () => {
    try {
      await authAPI.logout();
    } catch (error) {
      console.error('Logout error:', error);
    } finally {
      setUserState(null);
      setIsLoggedIn(false);
      removeToken();
    }
  };

  const completePasswordChange = async () => {
    try {
      // After password change, try to login again to get proper tokens
      const userData = getUser();
      if (userData) {
        // The user should now be able to login normally
        setUserState(userData);
        setIsLoggedIn(true);
        return { success: true };
      }
      return { success: false, error: 'Failed to complete login' };
    } catch (error) {
      console.error('Password change completion error:', error);
      return { success: false, error: error.message };
    }
  };

  const updateProfile = async (userData) => {
    try {
      setLoading(true);
      const response = await authAPI.updateProfile(userData);
      
      if (response.user) {
        setUserState(response.user);
        setUser(response.user);
        return { success: true, user: response.user };
      }
      
      return { success: false, error: 'Profile update failed' };
    } catch (error) {
      console.error('Profile update error:', error);
      return { success: false, error: error.message };
    } finally {
      setLoading(false);
    }
  };

  const forgotPassword = async (identifier) => {
    try {
      setLoading(true);
      await authAPI.forgotPassword(identifier);
      return { success: true };
    } catch (error) {
      console.error('Forgot password error:', error);
      return { success: false, error: error.message };
    } finally {
      setLoading(false);
    }
  };

  const resetPassword = async (resetData) => {
    try {
      setLoading(true);
      await authAPI.resetPassword(resetData);
      return { success: true };
    } catch (error) {
      console.error('Reset password error:', error);
      return { success: false, error: error.message };
    } finally {
      setLoading(false);
    }
  };

  // Role and permission helpers
  const hasRole = (role) => {
    return user?.roles?.includes(role) || false;
  };

  const hasUserType = (userType) => {
    return user?.user_type === userType;
  };

  const isHousehold = () => hasUserType('household');
  const isRecycler = () => hasUserType('recycler');
  const isCityCouncil = () => hasUserType('city_council');
  const isDriver = () => hasUserType('driver');

  const getDashboardRoute = () => {
    if (!user) return '/auth/login';
    
    const routes = {
      household: '/dashboard/household',
      recycler: '/dashboard/recycler',
      city_council: '/dashboard/city-council',
      driver: '/dashboard/driver',
    };
    
    return routes[user.user_type] || '/dashboard';
  };

  const value = {
    // State
    user,
    loading,
    isLoggedIn,
    
    // Authentication methods
    login,
    logout,
    registerHousehold,
    registerRecycler,
    registerDriver,
    updateProfile,
    forgotPassword,
    resetPassword,
    completePasswordChange,
    
    // Permission helpers
    hasRole,
    hasUserType,
    isHousehold,
    isRecycler,
    isCityCouncil,
    isDriver,
    getDashboardRoute,
  };

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
};

export default AuthContext;
