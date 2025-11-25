/**
 * ==========================================
 * WASTE2WEALTH FRONTEND - LOGIN PAGE
 * ==========================================
 * Universal login page for all user types
 * Custom design with Green/White/Gold color scheme
 * ==========================================
 */

import React, { useState, useEffect } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useAuth } from '../../contexts/AuthContext';
import FormInput from '../../components/forms/FormInput';
import FormButton from '../../components/forms/FormButton';
import { PulsingDotsSpinner } from '../../components/LoadingSpinners';
import { Mail, Phone, Lock, User, Recycle, Truck, Shield } from 'lucide-react';

const Login = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const { login, loading, isLoggedIn, getDashboardRoute } = useAuth();

  const [formData, setFormData] = useState({
    identifier: '',
    password: '',
    user_type: '', // Optional: for specific role login
  });
  const [errors, setErrors] = useState({});
  const [selectedRole, setSelectedRole] = useState('');

  // Redirect if already logged in
  useEffect(() => {
    if (isLoggedIn) {
      const from = location.state?.from?.pathname || getDashboardRoute();
      navigate(from, { replace: true });
    }
  }, [isLoggedIn, navigate, location, getDashboardRoute]);

  const userTypes = [
    {
      value: 'household',
      label: 'Household User',
      icon: User,
      description: 'For families and homes',
      color: 'text-recycle-green',
    },
    {
      value: 'recycler',
      label: 'Recycler',
      icon: Recycle,
      description: 'For recycling companies',
      color: 'text-recycle-goldfish',
    },
    {
      value: 'driver',
      label: 'Driver/Agent',
      icon: Truck,
      description: 'For waste collection drivers',
      color: 'text-blue-600',
    },
    {
      value: 'city_council',
      label: 'City Council',
      icon: Shield,
      description: 'For city council & staff',
      color: 'text-purple-600',
    },
    {
      value: 'admin',
      label: 'Admin',
      icon: Shield,
      description: 'System administrator',
      color: 'text-red-600',
    },
  ];

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    
    // Clear error when user starts typing
    if (errors[name]) {
      setErrors(prev => ({ ...prev, [name]: '' }));
    }
  };

  const handleRoleSelect = (roleValue) => {
    setSelectedRole(roleValue);
    setFormData(prev => ({ ...prev, user_type: roleValue }));
  };

  const validateForm = () => {
    const newErrors = {};

    if (!formData.identifier.trim()) {
      newErrors.identifier = 'Email or phone number is required';
    }

    if (!formData.password) {
      newErrors.password = 'Password is required';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!validateForm()) return;

    try {
      const result = await login(formData);
      
      if (result.success) {
        // Check if user must change password
        if (result.mustChangePassword) {
          // Navigate to password change page
          navigate('/auth/force-password-change', { 
            state: { 
              user: result.user,
              message: result.message 
            } 
          });
        } else {
          // Normal login success
          const dashboardRoute = getDashboardRoute();
          const from = location.state?.from?.pathname || dashboardRoute;
          navigate(from, { replace: true });
        }
      } else {
        setErrors({ submit: result.error || 'Login failed' });
      }
    } catch (error) {
      setErrors({ submit: error.message || 'Login failed' });
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-recycle-light-green to-background dark:from-recycle-green/20 dark:to-background flex items-center justify-center p-4">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="w-full max-w-md"
      >
        {/* Header */}
        <div className="text-center mb-8">
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ delay: 0.2, type: "spring", stiffness: 200 }}
            className="w-20 h-20 bg-recycle-green rounded-full flex items-center justify-center mx-auto mb-4"
          >
            <span className="text-3xl">🌍</span>
          </motion.div>
          
          <motion.h1
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.4 }}
            className="text-3xl font-bold text-recycle-green mb-2 font-poppins"
          >
            Welcome Back
          </motion.h1>
          
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.6 }}
            className="text-muted-foreground font-open-sans"
          >
            Sign in to continue to Waste2Wealth
          </motion.p>
        </div>

        {/* Login Form */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.8 }}
          className="bg-card/80 dark:bg-card backdrop-blur-sm rounded-2xl p-8 shadow-lg border border-border"
        >
          <form onSubmit={handleSubmit} className="space-y-6">
            {/* Role Selection (Optional) */}
            <div className="space-y-3">
              <label className="text-sm font-medium text-foreground font-poppins">
                Login as (optional)
              </label>
              <div className="grid grid-cols-2 gap-2">
                {userTypes.map((type) => {
                  const Icon = type.icon;
                  return (
                    <motion.button
                      key={type.value}
                      type="button"
                      onClick={() => handleRoleSelect(type.value)}
                      className={`p-3 rounded-lg border-2 transition-all duration-200 ${
                        selectedRole === type.value
                          ? 'border-recycle-green bg-recycle-green/10'
                          : 'border-border hover:border-recycle-green/50'
                      }`}
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                    >
                      <Icon className={`w-6 h-6 mx-auto mb-1 ${type.color}`} />
                      <span className="text-xs font-medium text-foreground">
                        {type.label}
                      </span>
                    </motion.button>
                  );
                })}
              </div>
            </div>

            {/* Email/Phone Input */}
            <FormInput
              name="identifier"
              label="Email or Phone Number"
              type="text"
              value={formData.identifier}
              onChange={handleInputChange}
              error={errors.identifier}
              icon={formData.identifier.includes('@') ? Mail : Phone}
              required
              placeholder="Enter your email or phone number"
            />

            {/* Password Input */}
            <FormInput
              name="password"
              label="Password"
              type="password"
              value={formData.password}
              onChange={handleInputChange}
              error={errors.password}
              icon={Lock}
              required
              placeholder="Enter your password"
            />

            {/* Submit Error */}
            {errors.submit && (
              <motion.div
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                className="text-red-500 text-sm text-center font-medium bg-red-50 dark:bg-red-900/20 p-3 rounded-lg border border-red-200 dark:border-red-800"
              >
                {errors.submit}
              </motion.div>
            )}

            {/* Login Button */}
            <FormButton
              type="submit"
              variant="primary"
              size="lg"
              loading={loading}
              disabled={loading}
              className="w-full"
            >
              {loading ? <PulsingDotsSpinner /> : 'Sign In'}
            </FormButton>

            {/* Forgot Password */}
            <div className="text-center">
              <Link
                to="/auth/forgot-password"
                className="text-sm text-recycle-green hover:text-recycle-green/80 transition-colors font-medium"
              >
                Forgot your password?
              </Link>
            </div>
          </form>
        </motion.div>

        {/* Register Links */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.0 }}
          className="mt-8 text-center space-y-4"
        >
          <p className="text-muted-foreground font-open-sans">
            Don't have an account?
          </p>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <Link
              to="/auth/register/household"
              className="inline-flex items-center justify-center px-4 py-2 border-2 border-recycle-green text-recycle-green rounded-lg hover:bg-recycle-green hover:text-primary-foreground transition-all duration-300 font-medium"
            >
              <User className="w-4 h-4 mr-2" />
              Join as Waste Producer
            </Link>
            
            <Link
              to="/auth/register/recycler"
              className="inline-flex items-center justify-center px-4 py-2 border-2 border-recycle-goldfish text-recycle-goldfish rounded-lg hover:bg-recycle-goldfish hover:text-primary-foreground transition-all duration-300 font-medium"
            >
              <Recycle className="w-4 h-4 mr-2" />
              Join as Recycler
            </Link>
          </div>
        </motion.div>
      </motion.div>
    </div>
  );
};

export default Login;
