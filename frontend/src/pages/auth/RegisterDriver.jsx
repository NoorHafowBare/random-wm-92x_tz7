/**
 * ==========================================
 * WASTE2WEALTH FRONTEND - DRIVER REGISTRATION
 * ==========================================
 * Self-registration page for driver users
 * ==========================================
 */

import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useAuth } from '../../contexts/AuthContext';
import FormInput from '../../components/forms/FormInput';
import FormButton from '../../components/forms/FormButton';
import { PulsingDotsSpinner } from '../../components/LoadingSpinners';
import { User, Mail, Phone, Lock, Globe, CheckCircle, MapPin } from 'lucide-react';
import { authAPI } from '../../services/api';
import { toast } from 'sonner';
import { getRegions, getCountiesByRegion } from '../../data/kenyaRegions';

const RegisterDriver = () => {
  const navigate = useNavigate();
  const { isLoggedIn, getDashboardRoute } = useAuth();

  const [formData, setFormData] = useState({
    full_name: '',
    email: '',
    phone: '',
    password: '',
    confirm_password: '',
    region: '',
    county: '',
  });
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [availableCounties, setAvailableCounties] = useState([]);

  // Redirect if already logged in
  useEffect(() => {
    if (isLoggedIn) {
      navigate(getDashboardRoute(), { replace: true });
    }
  }, [isLoggedIn, navigate, getDashboardRoute]);

  const validateForm = () => {
    const newErrors = {};

    if (!formData.full_name.trim()) {
      newErrors.full_name = 'Full name is required';
    }

    if (!formData.email.trim()) {
      newErrors.email = 'Email is required';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = 'Invalid email format';
    }

    if (!formData.phone.trim()) {
      newErrors.phone = 'Phone number is required';
    }

    if (!formData.password) {
      newErrors.password = 'Password is required';
    } else if (formData.password.length < 8) {
      newErrors.password = 'Password must be at least 8 characters';
    }

    if (formData.password !== formData.confirm_password) {
      newErrors.confirm_password = 'Passwords do not match';
    }

    if (!formData.region.trim()) {
      newErrors.region = 'Region is required';
    }

    if (!formData.county.trim()) {
      newErrors.county = 'County is required';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!validateForm()) return;

    setLoading(true);
    try {
      const result = await authAPI.registerDriver(formData);

      if (result.success) {
        toast.success('Registration successful! Please check your email for OTP verification code.');
        navigate(`/auth/verify-otp?email=${encodeURIComponent(formData.email)}`, { replace: true });
      } else {
        setErrors({ submit: result.error || 'Registration failed' });
        toast.error(result.error || 'Registration failed');
      }
    } catch (error) {
      console.error('Registration error:', error);
      setErrors({ submit: error.message || 'Registration failed. Please try again.' });
      toast.error(error.message || 'Registration failed');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 to-background dark:from-recycle-green/20 dark:to-background flex items-center justify-center p-4">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="bg-card rounded-2xl shadow-xl p-8 w-full max-w-md border border-border"
      >
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-foreground mb-2">Driver Registration</h1>
          <p className="text-muted-foreground">Create your driver account</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <FormInput
            label="Full Name"
            type="text"
            icon={User}
            value={formData.full_name}
            onChange={(e) => setFormData({ ...formData, full_name: e.target.value })}
            error={errors.full_name}
            required
          />

          <FormInput
            label="Email"
            type="email"
            icon={Mail}
            value={formData.email}
            onChange={(e) => setFormData({ ...formData, email: e.target.value })}
            error={errors.email}
            required
          />

          <FormInput
            label="Phone Number"
            type="tel"
            icon={Phone}
            value={formData.phone}
            onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
            error={errors.phone}
            required
          />

          {/* Region */}
          <div>
            <label className="block text-sm font-medium text-foreground mb-2">
              <Globe className="inline h-4 w-4 mr-2" />
              Region <span className="text-red-500">*</span>
            </label>
            <select
              name="region"
              value={formData.region}
              onChange={(e) => {
                const value = e.target.value;
                setFormData({ ...formData, region: value, county: '' });
                setAvailableCounties(getCountiesByRegion(value));
              }}
              className={`w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent transition-colors ${
                errors.region ? 'border-red-300' : 'border-border bg-background text-foreground'
              }`}
              required
            >
              <option value="">Select your region</option>
              {getRegions().map(region => (
                <option key={region.id} value={region.id}>
                  {region.emoji} {region.name}
                </option>
              ))}
            </select>
            {errors.region && (
              <p className="mt-1 text-sm text-red-600">{errors.region}</p>
            )}
          </div>

          {/* County */}
          {formData.region && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              transition={{ duration: 0.3 }}
            >
              <label className="block text-sm font-medium text-foreground mb-2">
                <MapPin className="inline h-4 w-4 mr-2" />
                County <span className="text-red-500">*</span>
              </label>
              <select
                name="county"
                value={formData.county}
                onChange={(e) => setFormData({ ...formData, county: e.target.value })}
                className={`w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent transition-colors ${
                  errors.county ? 'border-red-300' : 'border-border bg-background text-foreground'
                }`}
                required
                disabled={!formData.region}
              >
                <option value="">Select your county</option>
                {availableCounties.map(county => (
                  <option key={county} value={county}>
                    {county}
                  </option>
                ))}
              </select>
              {errors.county && (
                <p className="mt-1 text-sm text-red-600">{errors.county}</p>
              )}
            </motion.div>
          )}

          <FormInput
            label="Password"
            type={showPassword ? 'text' : 'password'}
            icon={Lock}
            value={formData.password}
            onChange={(e) => setFormData({ ...formData, password: e.target.value })}
            error={errors.password}
            required
            showPassword={showPassword}
            onTogglePassword={() => setShowPassword(!showPassword)}
          />

          <FormInput
            label="Confirm Password"
            type={showPassword ? 'text' : 'password'}
            icon={Lock}
            value={formData.confirm_password}
            onChange={(e) => setFormData({ ...formData, confirm_password: e.target.value })}
            error={errors.confirm_password}
            required
            showPassword={showPassword}
            onTogglePassword={() => setShowPassword(!showPassword)}
          />

          {errors.submit && (
            <div className="bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 text-red-700 dark:text-red-400 px-4 py-3 rounded">
              {errors.submit}
            </div>
          )}

          <FormButton
            type="submit"
            disabled={loading}
            className="w-full bg-green-600 hover:bg-green-700"
          >
            {loading ? <PulsingDotsSpinner /> : 'Register as Driver'}
          </FormButton>
        </form>

        <div className="mt-6 text-center">
          <p className="text-muted-foreground">
            Already have an account?{' '}
            <Link to="/auth/login" className="text-green-600 hover:text-green-700 font-medium">
              Login
            </Link>
          </p>
        </div>
      </motion.div>
    </div>
  );
};

export default RegisterDriver;

