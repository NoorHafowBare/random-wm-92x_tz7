/**
 * ==========================================
 * WASTE2WEALTH FRONTEND - DRIVER REGISTRATION FORM
 * ==========================================
 * Professional driver registration form for admin use
 * Auto-generates credentials and sends welcome email
 * ==========================================
 */

import React, { useState } from 'react';
import { motion } from 'framer-motion';
import FormInput from './FormInput';
import FormButton from './FormButton';
import { PulsingDotsSpinner } from '../LoadingSpinners';
import { 
  User, 
  Mail, 
  Phone, 
  MapPin, 
  Truck, 
  IdCard, 
  Key,
  CheckCircle,
  AlertCircle,
  Eye,
  EyeOff
} from 'lucide-react';

const DriverRegistrationForm = ({ onSubmit, isLoading = false }) => {
  const [formData, setFormData] = useState({
    full_name: '',
    email: '',
    phone: '',
    country: '',
    city: '',
    vehicle_plate: '',
    vehicle_type: '',
    license_number: ''
  });

  const [errors, setErrors] = useState({});
  const [showTempPassword, setShowTempPassword] = useState(false);
  const [registrationResult, setRegistrationResult] = useState(null);

  const vehicleTypes = [
    'Small Van',
    'Medium Truck',
    'Large Truck',
    'Pickup Truck',
    'Motorcycle',
    'Bicycle',
    'Electric Vehicle',
    'Other'
  ];

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    
    // Clear error when user starts typing
    if (errors[name]) {
      setErrors(prev => ({ ...prev, [name]: '' }));
    }
  };

  const validateForm = () => {
    const newErrors = {};

    // Required fields validation
    if (!formData.full_name.trim()) {
      newErrors.full_name = 'Full name is required';
    }

    if (!formData.email.trim()) {
      newErrors.email = 'Email is required';
    } else {
      // Email format validation
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailRegex.test(formData.email)) {
        newErrors.email = 'Please enter a valid email address';
      }
    }

    if (!formData.phone.trim()) {
      newErrors.phone = 'Phone number is required';
    } else {
      // Basic phone validation
      const phoneDigits = formData.phone.replace(/[^\d]/g, '');
      if (phoneDigits.length < 10) {
        newErrors.phone = 'Please enter a valid phone number';
      }
    }

    if (!formData.country.trim()) {
      newErrors.country = 'Country is required';
    }

    if (!formData.city.trim()) {
      newErrors.city = 'City is required';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!validateForm()) return;

    try {
      const result = await onSubmit(formData);
      setRegistrationResult(result);
      
      // Clear form on success
      setFormData({
        full_name: '',
        email: '',
        phone: '',
        country: '',
        city: '',
        vehicle_plate: '',
        vehicle_type: '',
        license_number: ''
      });
    } catch (error) {
      console.error('Driver registration error:', error);
    }
  };

  const fieldVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0 }
  };

  // Show success result
  if (registrationResult && registrationResult.success) {
    return (
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        className="bg-white rounded-xl p-8 shadow-lg border border-gray-200"
      >
        <div className="text-center">
          <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <CheckCircle className="w-8 h-8 text-green-600" />
          </div>
          
          <h3 className="text-xl font-bold text-gray-900 mb-2">Driver Account Created!</h3>
          <p className="text-gray-600 mb-6">
            {registrationResult.driver?.full_name} has been successfully registered as a driver.
          </p>

          <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 mb-6">
            <h4 className="font-semibold text-blue-900 mb-3">Account Details</h4>
            <div className="space-y-2 text-sm">
              <div className="flex justify-between">
                <span className="text-blue-700">Email:</span>
                <span className="font-medium">{registrationResult.driver?.email}</span>
              </div>
              
              {registrationResult.temporary_password && (
                <div className="flex justify-between items-center">
                  <span className="text-blue-700">Temp Password:</span>
                  <div className="flex items-center space-x-2">
                    <span className="font-mono text-sm bg-white px-2 py-1 rounded border">
                      {showTempPassword ? registrationResult.temporary_password : '••••••••••••'}
                    </span>
                    <button
                      onClick={() => setShowTempPassword(!showTempPassword)}
                      className="text-blue-600 hover:text-blue-800"
                    >
                      {showTempPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                    </button>
                  </div>
                </div>
              )}
              
              <div className="flex justify-between">
                <span className="text-blue-700">Vehicle ID:</span>
                <span className="font-medium">
                  {registrationResult.driver?.vehicle_id || 'Not assigned'}
                </span>
              </div>
            </div>
          </div>

          <div className="bg-green-50 border border-green-200 rounded-lg p-4 mb-6">
            <div className="flex items-center mb-2">
              <Mail className="w-4 h-4 text-green-600 mr-2" />
              <span className="text-green-800 font-medium">Welcome Email Sent</span>
            </div>
            <p className="text-green-700 text-sm">
              Professional welcome email with login credentials has been sent to {registrationResult.driver?.email}
            </p>
          </div>

          <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4 mb-6">
            <div className="flex items-center mb-2">
              <AlertCircle className="w-4 h-4 text-yellow-600 mr-2" />
              <span className="text-yellow-800 font-medium">Security Notice</span>
            </div>
            <p className="text-yellow-700 text-sm">
              The driver should change their temporary password immediately after first login.
            </p>
          </div>

          <div className="flex space-x-3">
            <button
              onClick={() => setRegistrationResult(null)}
              className="flex-1 bg-blue-600 hover:bg-blue-700 text-white py-3 px-4 rounded-lg font-medium transition-colors"
            >
              Register Another Driver
            </button>
            <button
              onClick={() => window.location.reload()}
              className="bg-gray-100 hover:bg-gray-200 text-gray-700 py-3 px-4 rounded-lg font-medium transition-colors"
            >
              Refresh Page
            </button>
          </div>
        </div>
      </motion.div>
    );
  }

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.5 }}
      className="bg-white rounded-xl p-8 shadow-lg border border-gray-200"
    >
      {/* Header */}
      <div className="text-center mb-8">
        <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
          <Truck className="w-8 h-8 text-blue-600" />
        </div>
        <h2 className="text-2xl font-bold text-gray-900 mb-2">Register New Driver</h2>
        <p className="text-gray-600">
          Create a new driver account with auto-generated credentials
        </p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        {/* Personal Information */}
        <div className="space-y-4">
          <h3 className="text-lg font-semibold text-gray-900 border-b border-gray-200 pb-2">
            Personal Information
          </h3>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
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
                placeholder="Enter driver's full name"
              />
            </motion.div>

            <motion.div variants={fieldVariants}>
              <FormInput
                name="country"
                label="Country"
                type="text"
                value={formData.country}
                onChange={handleInputChange}
                error={errors.country}
                icon={MapPin}
                required
                placeholder="Enter country"
              />
            </motion.div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <motion.div variants={fieldVariants}>
              <FormInput
                name="city"
                label="City *"
                type="text"
                value={formData.city}
                onChange={handleInputChange}
                error={errors.city}
                icon={MapPin}
                required
                placeholder="Enter city (e.g., Nairobi, Garissa)"
                helperText="Drivers will be assigned to pickups in this city"
              />
            </motion.div>

            <motion.div variants={fieldVariants}>
              <FormInput
                name="vehicle_plate"
                label="Vehicle / Agent ID"
                type="text"
                value={formData.vehicle_plate}
                onChange={handleInputChange}
                error={errors.vehicle_plate}
                icon={Truck}
                placeholder="e.g., KDR 154"
              />
            </motion.div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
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
                placeholder="driver@example.com"
                helperText="Welcome email will be sent to this address"
              />
            </motion.div>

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
                placeholder="+252-123-456-789"
                helperText="Used for SMS notifications and GPS tracking"
              />
            </motion.div>
          </div>
        </div>

        {/* Vehicle Information */}
        <div className="space-y-4">
          <h3 className="text-lg font-semibold text-gray-900 border-b border-gray-200 pb-2">
            Vehicle Information
          </h3>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <motion.div variants={fieldVariants}>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                <Truck className="w-4 h-4 inline mr-2" />
                Vehicle Type
              </label>
              <select
                name="vehicle_type"
                value={formData.vehicle_type}
                onChange={handleInputChange}
                className="w-full border border-gray-300 rounded-lg px-3 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-colors"
              >
                <option value="">Select vehicle type</option>
                {vehicleTypes.map((type) => (
                  <option key={type} value={type}>{type}</option>
                ))}
              </select>
              <p className="text-xs text-gray-500 mt-1">Optional - can be assigned later</p>
            </motion.div>

          </div>

          <motion.div variants={fieldVariants}>
            <FormInput
              name="license_number"
              label="Driver License Number"
              type="text"
              value={formData.license_number}
              onChange={handleInputChange}
              error={errors.license_number}
              icon={Key}
              placeholder="DL123456789"
              helperText="Driver's license number (optional)"
            />
          </motion.div>
        </div>

        {/* Security Notice */}
        <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4">
          <div className="flex items-start">
            <AlertCircle className="w-5 h-5 text-yellow-600 mr-3 mt-0.5 flex-shrink-0" />
            <div>
              <h4 className="font-medium text-yellow-800 mb-1">Automatic Credential Generation</h4>
              <ul className="text-sm text-yellow-700 space-y-1">
                <li>• A secure temporary password will be auto-generated</li>
                <li>• Professional welcome email will be sent with login credentials</li>
                <li>• Driver must change password on first login</li>
                <li>• Account will be immediately activated and verified</li>
              </ul>
            </div>
          </div>
        </div>

        {/* Form Errors */}
        {Object.keys(errors).length > 0 && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="bg-red-50 border border-red-200 rounded-lg p-4"
          >
            <div className="flex">
              <AlertCircle className="w-5 h-5 text-red-600 mr-2 flex-shrink-0 mt-0.5" />
              <div>
                <h3 className="text-sm font-medium text-red-800">Please fix the following errors:</h3>
                <ul className="mt-2 text-sm text-red-700 list-disc list-inside">
                  {Object.values(errors).map((error, index) => (
                    <li key={index}>{error}</li>
                  ))}
                </ul>
              </div>
            </div>
          </motion.div>
        )}

        {/* Submit Button */}
        <motion.div variants={fieldVariants} className="flex justify-center pt-4">
          <FormButton
            type="submit"
            variant="primary"
            size="lg"
            loading={isLoading}
            disabled={isLoading}
            className="w-full sm:w-auto px-12"
          >
            {isLoading ? (
              <div className="flex items-center">
                <PulsingDotsSpinner />
                <span className="ml-2">Creating Driver Account...</span>
              </div>
            ) : (
              'Create Driver Account'
            )}
          </FormButton>
        </motion.div>
      </form>
    </motion.div>
  );
};

export default DriverRegistrationForm;
