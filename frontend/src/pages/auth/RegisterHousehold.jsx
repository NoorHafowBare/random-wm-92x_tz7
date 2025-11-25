/**
 * ==========================================
 * WASTE2WEALTH FRONTEND - HOUSEHOLD REGISTRATION
 * ==========================================
 * Registration page for household users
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
import { User, Mail, Phone, Lock, MapPin, Globe, CheckCircle } from 'lucide-react';
import { getRegions, getCountiesByRegion } from '../../data/kenyaRegions';

const RegisterHousehold = () => {
  const navigate = useNavigate();
  const { registerHousehold, loading, isLoggedIn, getDashboardRoute } = useAuth();

  const [formData, setFormData] = useState({
    full_name: '',
    email: '',
    phone: '',
    password: '',
    confirm_password: '',
    location: '',
    region: '',
    county: '',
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
      special: /[!@#$%^&*()_+\-=\[\]{};':"\\|,.<>?]/.test(password)
    });
  }, [formData.password]);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    
    // If region changes, reset county and update available counties
    if (name === 'region') {
      setFormData(prev => ({ ...prev, [name]: value, county: '' }));
      setAvailableCounties(getCountiesByRegion(value));
    } else {
      setFormData(prev => ({ ...prev, [name]: value }));
    }
    
    // Clear error when user starts typing
    if (errors[name]) {
      setErrors(prev => ({ ...prev, [name]: '' }));
    }
  };

  const getPasswordStrengthScore = () => {
    const conditions = Object.values(passwordStrength);
    return conditions.filter(Boolean).length;
  };

  const getPasswordStrengthText = () => {
    const score = getPasswordStrengthScore();
    if (score < 2) return { text: 'Weak', color: 'text-red-500' };
    if (score < 4) return { text: 'Fair', color: 'text-yellow-500' };
    if (score < 5) return { text: 'Good', color: 'text-blue-500' };
    return { text: 'Strong', color: 'text-green-500' };
  };

  const validateForm = () => {
    const newErrors = {};

    // Full name validation
    if (!formData.full_name.trim()) {
      newErrors.full_name = 'Full name is required';
    } else if (formData.full_name.trim().length < 2) {
      newErrors.full_name = 'Full name must be at least 2 characters';
    }

    // Email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!formData.email.trim()) {
      newErrors.email = 'Email is required';
    } else if (!emailRegex.test(formData.email)) {
      newErrors.email = 'Please enter a valid email address';
    }

    // Phone validation
    const phoneRegex = /^[\d\s\-\+\(\)]{7,15}$/;
    if (!formData.phone.trim()) {
      newErrors.phone = 'Phone number is required';
    } else if (!phoneRegex.test(formData.phone.replace(/\s/g, ''))) {
      newErrors.phone = 'Please enter a valid phone number';
    }

    // Password validation
    if (!formData.password) {
      newErrors.password = 'Password is required';
    } else if (formData.password.length < 8) {
      newErrors.password = 'Password must be at least 8 characters';
    } else if (!/(?=.*[a-zA-Z])(?=.*\d)/.test(formData.password)) {
      newErrors.password = 'Password must contain at least one letter and one number';
    }

    // Confirm password validation
    if (!formData.confirm_password) {
      newErrors.confirm_password = 'Please confirm your password';
    } else if (formData.password !== formData.confirm_password) {
      newErrors.confirm_password = 'Passwords do not match';
    }

    // Region validation
    if (!formData.region.trim()) {
      newErrors.region = 'Region is required';
    }

    // County validation
    if (!formData.county.trim()) {
      newErrors.county = 'County is required';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!validateForm()) return;

    try {
      console.log('🚀 Starting registration with data:', { ...formData, password: '[HIDDEN]', confirm_password: '[HIDDEN]' });
      const result = await registerHousehold(formData);
      console.log('📝 Registration result:', result);
      
      if (result.success) {
        console.log('✅ Registration successful, redirecting to OTP verification');
        navigate(`/auth/verify-otp?email=${encodeURIComponent(formData.email)}`, { replace: true });
      } else {
        console.error('❌ Registration failed:', result.error);
        setErrors({ submit: result.error || 'Registration failed' });
      }
    } catch (error) {
      console.error('💥 Registration error:', error);
      setErrors({ submit: error.message || 'Registration failed' });
    }
  };

  const formVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.6,
        staggerChildren: 0.1
      }
    }
  };

  const fieldVariants = {
    hidden: { opacity: 0, x: -20 },
    visible: { opacity: 1, x: 0 }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-recycle-light-green to-background dark:from-recycle-green/20 dark:to-background flex items-center justify-center p-4">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="w-full max-w-lg"
      >
        {/* Header */}
        <div className="text-center mb-8">
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ delay: 0.2, type: "spring", stiffness: 200 }}
            className="w-20 h-20 bg-recycle-green rounded-full flex items-center justify-center mx-auto mb-4"
          >
            <User className="w-10 h-10 text-white" />
          </motion.div>
          
          <motion.h1
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.4 }}
            className="text-3xl font-bold text-recycle-green mb-2 font-poppins"
          >
            Join as Household
          </motion.h1>
          
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.6 }}
            className="text-muted-foreground font-open-sans"
          >
            Create your account to start scheduling waste pickups
          </motion.p>
        </div>

        {/* Registration Form */}
        <motion.div
          variants={formVariants}
          initial="hidden"
          animate="visible"
          className="bg-card/80 dark:bg-card backdrop-blur-sm rounded-2xl p-8 shadow-lg border border-border"
        >
          <form onSubmit={handleSubmit} className="space-y-6">
            {/* Full Name */}
            <motion.div variants={fieldVariants}>
              <FormInput
                name="full_name"
                label="Full Name"
                type="text"
                value={formData.full_name}
                onChange={handleInputChange}
                error={errors.full_name}
                icon={User}
                required
                placeholder="Enter your full name"
              />
            </motion.div>

            {/* Email */}
            <motion.div variants={fieldVariants}>
              <FormInput
                name="email"
                label="Email Address"
                type="email"
                value={formData.email}
                onChange={handleInputChange}
                error={errors.email}
                icon={Mail}
                required
                placeholder="Enter your email address"
              />
            </motion.div>

            {/* Phone */}
            <motion.div variants={fieldVariants}>
              <FormInput
                name="phone"
                label="Phone Number"
                type="tel"
                value={formData.phone}
                onChange={handleInputChange}
                error={errors.phone}
                icon={Phone}
                required
                placeholder="254123456789"
                helperText="Include country code (e.g., 254 for Kenya)"
              />
            </motion.div>

            {/* Location */}
            <motion.div variants={fieldVariants}>
              <FormInput
                name="location"
                label="Location (Optional)"
                type="text"
                value={formData.location}
                onChange={handleInputChange}
                error={errors.location}
                icon={MapPin}
                placeholder="e.g., Westlands, Karen"
                helperText="Help us provide better service in your area"
              />
            </motion.div>

            {/* Region */}
            <motion.div variants={fieldVariants}>
              <label className="block text-sm font-medium text-foreground mb-2 font-poppins">
                <Globe className="inline h-4 w-4 mr-2" />
                Region <span className="text-red-500">*</span>
              </label>
              <select
                name="region"
                value={formData.region}
                onChange={handleInputChange}
                className={`w-full px-4 py-3 border-0 border-b-2 rounded-lg focus:ring-2 focus:ring-recycle-green focus:border-transparent transition-colors font-open-sans ${
                  errors.region ? 'border-red-500' : 'border-border focus:border-recycle-green bg-background text-foreground'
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
                <motion.div
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="mt-1 text-sm text-red-500 font-medium"
                >
                  {errors.region}
                </motion.div>
              )}
            </motion.div>

            {/* County */}
            {formData.region && (
              <motion.div 
                variants={fieldVariants}
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                transition={{ duration: 0.3 }}
              >
                <label className="block text-sm font-medium text-foreground mb-2 font-poppins">
                  <MapPin className="inline h-4 w-4 mr-2" />
                  County <span className="text-red-500">*</span>
                </label>
                <select
                  name="county"
                  value={formData.county}
                  onChange={handleInputChange}
                  className={`w-full px-4 py-3 border-0 border-b-2 rounded-lg focus:ring-2 focus:ring-recycle-green focus:border-transparent transition-colors font-open-sans ${
                    errors.county ? 'border-red-500' : 'border-border focus:border-recycle-green bg-background text-foreground'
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
                  <motion.div
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="mt-1 text-sm text-red-500 font-medium"
                  >
                    {errors.county}
                  </motion.div>
                )}
              </motion.div>
            )}

            {/* Password */}
            <motion.div variants={fieldVariants}>
              <FormInput
                name="password"
                label="Password"
                type={showPassword ? "text" : "password"}
                value={formData.password}
                onChange={handleInputChange}
                error={errors.password}
                icon={Lock}
                required
                placeholder="Create a strong password"
                helperText="At least 8 characters with letters and numbers"
                showPassword={showPassword}
                onTogglePassword={() => setShowPassword(!showPassword)}
              />
            </motion.div>

            {/* Password Strength Indicator */}
            {formData.password && (
              <motion.div 
                variants={fieldVariants}
                className="space-y-3"
              >
                <div className="flex items-center justify-between">
                  <span className="text-sm text-gray-600 font-medium">Password Strength:</span>
                  <span className={`text-sm font-semibold ${getPasswordStrengthText().color}`}>
                    {getPasswordStrengthText().text}
                  </span>
                </div>
                
                <div className="grid grid-cols-5 gap-2">
                  {[1, 2, 3, 4, 5].map((level) => (
                    <div
                      key={level}
                      className={`h-2 rounded-full transition-colors duration-300 ${
                        level <= getPasswordStrengthScore()
                          ? getPasswordStrengthScore() < 2
                            ? 'bg-red-500'
                            : getPasswordStrengthScore() < 4
                            ? 'bg-yellow-500'
                            : getPasswordStrengthScore() < 5
                            ? 'bg-blue-500'
                            : 'bg-green-500'
                          : 'bg-gray-200'
                      }`}
                    />
                  ))}
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs">
                  <div className={`flex items-center transition-colors ${passwordStrength.length ? 'text-green-600' : 'text-gray-400'}`}>
                    <CheckCircle className={`w-3 h-3 mr-2 ${passwordStrength.length ? 'text-green-600' : 'text-gray-300'}`} />
                    At least 8 characters
                  </div>
                  <div className={`flex items-center transition-colors ${passwordStrength.uppercase ? 'text-green-600' : 'text-gray-400'}`}>
                    <CheckCircle className={`w-3 h-3 mr-2 ${passwordStrength.uppercase ? 'text-green-600' : 'text-gray-300'}`} />
                    One uppercase letter
                  </div>
                  <div className={`flex items-center transition-colors ${passwordStrength.lowercase ? 'text-green-600' : 'text-gray-400'}`}>
                    <CheckCircle className={`w-3 h-3 mr-2 ${passwordStrength.lowercase ? 'text-green-600' : 'text-gray-300'}`} />
                    One lowercase letter
                  </div>
                  <div className={`flex items-center transition-colors ${passwordStrength.number ? 'text-green-600' : 'text-gray-400'}`}>
                    <CheckCircle className={`w-3 h-3 mr-2 ${passwordStrength.number ? 'text-green-600' : 'text-gray-300'}`} />
                    One number
                  </div>
                  <div className={`flex items-center transition-colors ${passwordStrength.special ? 'text-green-600' : 'text-gray-400'} sm:col-span-2`}>
                    <CheckCircle className={`w-3 h-3 mr-2 ${passwordStrength.special ? 'text-green-600' : 'text-gray-300'}`} />
                    One special character (!@#$%^&*)
                  </div>
                </div>
              </motion.div>
            )}

            {/* Confirm Password */}
            <motion.div variants={fieldVariants}>
              <FormInput
                name="confirm_password"
                label="Confirm Password"
                type={showPassword ? "text" : "password"}
                value={formData.confirm_password}
                onChange={handleInputChange}
                error={errors.confirm_password}
                icon={CheckCircle}
                required
                placeholder="Confirm your password"
                showPassword={showPassword}
                onTogglePassword={() => setShowPassword(!showPassword)}
              />
            </motion.div>

            {/* Show Password Toggle */}
            <motion.div variants={fieldVariants} className="flex items-center">
              <input
                type="checkbox"
                id="showPassword"
                checked={showPassword}
                onChange={(e) => setShowPassword(e.target.checked)}
                className="w-4 h-4 text-recycle-green bg-gray-100 border-gray-300 rounded focus:ring-recycle-green focus:ring-2"
              />
              <label htmlFor="showPassword" className="ml-2 text-sm text-gray-600">
                Show passwords
              </label>
            </motion.div>

            {/* Submit Error */}
            {errors.submit && (
              <motion.div
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                className="text-red-500 text-sm text-center font-medium bg-red-50 p-3 rounded-lg"
              >
                {errors.submit}
              </motion.div>
            )}

            {/* Register Button */}
            <motion.div variants={fieldVariants}>
              <FormButton
                type="submit"
                variant="primary"
                size="lg"
                loading={loading}
                disabled={loading}
                className="w-full"
              >
                {loading ? <PulsingDotsSpinner /> : 'Create Account'}
              </FormButton>
            </motion.div>
          </form>
        </motion.div>

        {/* Login Link */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.0 }}
          className="mt-8 text-center"
        >
          <p className="text-gray-600 font-open-sans">
            Already have an account?{' '}
            <Link
              to="/auth/login"
              className="text-recycle-green hover:text-recycle-green/80 transition-colors font-medium"
            >
              Sign in here
            </Link>
          </p>
        </motion.div>
      </motion.div>
    </div>
  );
};

export default RegisterHousehold;
