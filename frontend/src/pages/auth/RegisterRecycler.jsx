/**
 * ==========================================
 * WASTE2WEALTH FRONTEND - RECYCLER REGISTRATION
 * ==========================================
 * Registration page for Recycling Company users
 * Custom design with Green/White/Gold color scheme
 * ==========================================
 */

import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useAuth } from '../../contexts/AuthContext';
import FormInput from '../../components/forms/FormInput';
import FormButton from '../../components/forms/FormButton';
import { PulsingDotsSpinner } from '../../components/LoadingSpinners';
import { Recycle, User, Mail, Phone, Lock, MapPin, Globe, CheckCircle } from 'lucide-react';
import { getRegions, getCountiesByRegion } from '../../data/kenyaRegions';

const RegisterRecycler = () => {
  const navigate = useNavigate();
  const { registerRecycler, loading, isLoggedIn, getDashboardRoute } = useAuth();

  const [formData, setFormData] = useState({
    business_name: '',
    contact_person_name: '',
    business_email: '',
    business_phone: '',
    address: '',
    region: '',
    county: '',
    password: '',
    confirm_password: '',
  });
  const [errors, setErrors] = useState({});
  const [showPassword, setShowPassword] = useState(false);
  const [availableCounties, setAvailableCounties] = useState([]);

  // Password strength indicators
  const [passwordStrength, setPasswordStrength] = useState({
    length: false,
    uppercase: false,
    lowercase: false,
    number: false,
    special: false
  });

  // Redirect if already logged in
  useEffect(() => {
    if (isLoggedIn) {
      navigate(getDashboardRoute(), { replace: true });
    }
  }, [isLoggedIn, navigate, getDashboardRoute]);

  // Check password strength
  useEffect(() => {
    const password = formData.password;
    setPasswordStrength({
      length: password.length >= 8,
      uppercase: /[A-Z]/.test(password),
      lowercase: /[a-z]/.test(password),
      number: /\d/.test(password),
      special: /[!@#$%^&*(),.?":{}|<>]/.test(password)
    });
  }, [formData.password]);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    
    // If region changes, reset county and update available counties
    if (name === 'region') {
      setFormData(prev => ({
        ...prev,
        [name]: value,
        county: ''
      }));
      setAvailableCounties(getCountiesByRegion(value));
    } else {
      setFormData(prev => ({
        ...prev,
        [name]: value
      }));
    }
    
    // Clear error when user starts typing
    if (errors[name]) {
      setErrors(prev => ({
        ...prev,
        [name]: ''
      }));
    }
  };

  const validateForm = () => {
    const newErrors = {};

    // Required fields
    if (!formData.business_name.trim()) {
      newErrors.business_name = 'Company name is required';
    }

    if (!formData.contact_person_name.trim()) {
      newErrors.contact_person_name = 'Contact person name is required';
    }

    if (!formData.business_email.trim()) {
      newErrors.business_email = 'Business email is required';
    } else if (!/\S+@\S+\.\S+/.test(formData.business_email)) {
      newErrors.business_email = 'Please enter a valid email address';
    }

    if (!formData.business_phone.trim()) {
      newErrors.business_phone = 'Business phone number is required';
    }

    if (!formData.region) {
      newErrors.region = 'Region is required';
    }

    if (!formData.county) {
      newErrors.county = 'County is required';
    }

    if (!formData.password) {
      newErrors.password = 'Password is required';
    } else if (formData.password.length < 8) {
      newErrors.password = 'Password must be at least 8 characters long';
    }

    if (!formData.confirm_password) {
      newErrors.confirm_password = 'Please confirm your password';
    } else if (formData.password !== formData.confirm_password) {
      newErrors.confirm_password = 'Passwords do not match';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!validateForm()) {
      return;
    }

    try {
      const result = await registerRecycler(formData);
      
      if (result.success) {
        // Redirect to OTP verification
        navigate(`/auth/verify-otp?email=${encodeURIComponent(formData.business_email)}`, { replace: true });
      } else {
        setErrors({ submit: result.error });
      }
    } catch (error) {
      setErrors({ submit: 'Registration failed. Please try again.' });
    }
  };


  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 via-background to-green-50 dark:from-recycle-green/20 dark:via-background dark:to-recycle-green/20 flex items-center justify-center p-4">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="w-full max-w-md"
      >
        {/* Header */}
        <div className="text-center mb-8">
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ delay: 0.2, type: "spring", stiffness: 200 }}
            className="w-16 h-16 bg-green-600 rounded-full flex items-center justify-center mx-auto mb-4"
          >
            <Recycle className="h-8 w-8 text-white" />
          </motion.div>
          <h1 className="text-3xl font-bold text-foreground mb-2">
            Join as Recycler
          </h1>
          <p className="text-muted-foreground">
            Register your recycling company to start processing waste
          </p>
        </div>

        {/* Registration Form */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="bg-card rounded-2xl shadow-xl p-8 border border-border"
        >
          <form onSubmit={handleSubmit} className="space-y-6">
            {/* Company Name */}
            <FormInput
              label="Company Name"
              name="business_name"
              type="text"
              value={formData.business_name}
              onChange={handleInputChange}
              error={errors.business_name}
              icon={Recycle}
              placeholder="Enter your recycling company name"
              required
            />

            {/* Contact Person Name */}
            <FormInput
              label="Contact Person Name"
              name="contact_person_name"
              type="text"
              value={formData.contact_person_name}
              onChange={handleInputChange}
              error={errors.contact_person_name}
              icon={User}
              placeholder="Enter contact person's full name"
              required
            />

            {/* Business Email */}
            <FormInput
              label="Business Email"
              name="business_email"
              type="email"
              value={formData.business_email}
              onChange={handleInputChange}
              error={errors.business_email}
              icon={Mail}
              placeholder="Enter business email address"
              required
            />

            {/* Business Phone */}
            <FormInput
              label="Business Phone"
              name="business_phone"
              type="tel"
              value={formData.business_phone}
              onChange={handleInputChange}
              error={errors.business_phone}
              icon={Phone}
              placeholder="Enter business phone number"
              required
            />

            {/* Address */}
            <FormInput
              label="Business Address"
              name="address"
              type="text"
              value={formData.address}
              onChange={handleInputChange}
              error={errors.address}
              icon={MapPin}
              placeholder="Enter business address"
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
                onChange={handleInputChange}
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
                  onChange={handleInputChange}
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

            {/* Password */}
            <div>
              <FormInput
                name="password"
                label="Password"
                type={showPassword ? 'text' : 'password'}
                value={formData.password}
                onChange={handleInputChange}
                error={errors.password}
                icon={Lock}
                required
                placeholder="Create a strong password"
                showPassword={showPassword}
                onTogglePassword={() => setShowPassword(!showPassword)}
              />
              
              {/* Password Strength Indicator */}
              {formData.password && (
                <div className="mt-2 space-y-1">
                  <div className="flex items-center text-xs">
                    <CheckCircle className={`h-3 w-3 mr-2 ${passwordStrength.length ? 'text-green-500' : 'text-muted-foreground'}`} />
                    <span className={passwordStrength.length ? 'text-green-600' : 'text-muted-foreground'}>
                      At least 8 characters
                    </span>
                  </div>
                  <div className="flex items-center text-xs">
                    <CheckCircle className={`h-3 w-3 mr-2 ${passwordStrength.uppercase ? 'text-green-500' : 'text-gray-300'}`} />
                    <span className={passwordStrength.uppercase ? 'text-green-600' : 'text-gray-500'}>
                      One uppercase letter
                    </span>
                  </div>
                  <div className="flex items-center text-xs">
                    <CheckCircle className={`h-3 w-3 mr-2 ${passwordStrength.lowercase ? 'text-green-500' : 'text-gray-300'}`} />
                    <span className={passwordStrength.lowercase ? 'text-green-600' : 'text-gray-500'}>
                      One lowercase letter
                    </span>
                  </div>
                  <div className="flex items-center text-xs">
                    <CheckCircle className={`h-3 w-3 mr-2 ${passwordStrength.number ? 'text-green-500' : 'text-gray-300'}`} />
                    <span className={passwordStrength.number ? 'text-green-600' : 'text-gray-500'}>
                      One number
                    </span>
                  </div>
                </div>
              )}
              
              {errors.password && (
                <p className="mt-1 text-sm text-red-600">{errors.password}</p>
              )}
            </div>

            {/* Confirm Password */}
            <FormInput
              label="Confirm Password"
              name="confirm_password"
              type="password"
              value={formData.confirm_password}
              onChange={handleInputChange}
              error={errors.confirm_password}
              icon={Lock}
              placeholder="Confirm your password"
              required
            />

            {/* Submit Error */}
            {errors.submit && (
              <div className="bg-red-50 border border-red-200 rounded-lg p-4">
                <p className="text-sm text-red-600">{errors.submit}</p>
              </div>
            )}

            {/* Submit Button */}
            <FormButton
              type="submit"
              loading={loading}
              className="w-full bg-green-600 hover:bg-green-700 text-white font-semibold py-3 px-6 rounded-lg transition-colors duration-200 flex items-center justify-center"
            >
              {loading ? (
                <>
                  <PulsingDotsSpinner size="sm" />
                  <span className="ml-2">Creating Account...</span>
                </>
              ) : (
                'Create Recycler Account'
              )}
            </FormButton>
          </form>

          {/* Login Link */}
          <div className="mt-6 text-center">
            <p className="text-muted-foreground">
              Already have an account?{' '}
              <Link
                to="/auth/login"
                className="text-green-600 hover:text-green-700 font-medium transition-colors duration-200"
              >
                Sign in here
              </Link>
            </p>
          </div>
        </motion.div>

        {/* Footer */}
        <div className="text-center mt-8">
          <p className="text-sm text-muted-foreground">
            By registering, you agree to our{' '}
            <Link to="/terms" className="text-green-600 hover:text-green-700">
              Terms of Service
            </Link>{' '}
            and{' '}
            <Link to="/privacy" className="text-green-600 hover:text-green-700">
              Privacy Policy
            </Link>
          </p>
        </div>
      </motion.div>
    </div>
  );
};

export default RegisterRecycler;
