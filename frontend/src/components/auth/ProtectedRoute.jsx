/**
 * ==========================================
 * WASTE2WEALTH FRONTEND - PROTECTED ROUTE
 * ==========================================
 * Route protection component with role-based access control
 * ==========================================
 */

import React from 'react';
import { Navigate, useLocation } from 'react-router-dom';
import { useAuth } from '../../contexts/AuthContext';
import { PulsingDotsSpinner } from '../LoadingSpinners';

const ProtectedRoute = ({ 
  children, 
  allowedRoles = [], 
  allowedUserTypes = [],
  requireAdmin = false,
  fallbackRoute = '/auth/login' 
}) => {
  const { user, loading, isLoggedIn, hasRole, hasUserType, isAdmin, getDashboardRoute } = useAuth();
  const location = useLocation();

  // Show loading spinner while checking authentication
  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-recycle-light-green to-white">
        <div className="text-center">
          <PulsingDotsSpinner />
          <p className="mt-4 text-gray-600 font-open-sans">Loading...</p>
        </div>
      </div>
    );
  }

  // Redirect to login if not authenticated
  if (!isLoggedIn || !user) {
    return <Navigate to={fallbackRoute} state={{ from: location }} replace />;
  }

  // Check admin requirement
  if (requireAdmin && !isAdmin()) {
    const userDashboard = getDashboardRoute();
    return <Navigate to={userDashboard} replace />;
  }

  // Check role permissions
  if (allowedRoles.length > 0) {
    const hasPermission = allowedRoles.some(role => hasRole(role));
    if (!hasPermission) {
      const userDashboard = getDashboardRoute();
      return <Navigate to={userDashboard} replace />;
    }
  }

  // Check user type permissions
  if (allowedUserTypes.length > 0) {
    const hasPermission = allowedUserTypes.some(userType => hasUserType(userType));
    if (!hasPermission) {
      const userDashboard = getDashboardRoute();
      return <Navigate to={userDashboard} replace />;
    }
  }

  // User is authenticated and authorized
  return children;
};

export default ProtectedRoute;
