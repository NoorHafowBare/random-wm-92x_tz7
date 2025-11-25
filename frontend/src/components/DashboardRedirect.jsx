/**
 * ==========================================
 * DASHBOARD REDIRECT COMPONENT
 * ==========================================
 * Automatically redirects users to their correct dashboard
 * ==========================================
 */

import React, { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import { getDashboardRoute } from '../services/api';

const DashboardRedirect = () => {
  const { user } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    if (user?.user_type) {
      const dashboardRoute = getDashboardRoute(user.user_type);
      console.log(`🔄 Redirecting ${user.user_type} user to: ${dashboardRoute}`);
      navigate(dashboardRoute, { replace: true });
    } else {
      console.log('❌ No user type found, redirecting to login');
      navigate('/auth/login', { replace: true });
    }
  }, [user, navigate]);

  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center">
      <div className="text-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-green-600 mx-auto mb-4"></div>
        <p className="text-gray-600">Redirecting to your dashboard...</p>
      </div>
    </div>
  );
};

export default DashboardRedirect;
