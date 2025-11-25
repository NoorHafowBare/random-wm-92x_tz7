/**
 * ==========================================
 * WASTE2WEALTH FRONTEND - PICKUP REQUEST FORM
 * ==========================================
 * Comprehensive pickup request form with your custom styling
 * Supports all waste types, scheduling, and location features
 * ==========================================
 */

import React, { useState } from 'react';
import { motion } from 'framer-motion';
import FormInput from './FormInput';
import FormButton from './FormButton';
import { PulsingDotsSpinner } from '../LoadingSpinners';
import { 
  Recycle, 
  Calendar, 
  Clock, 
  MapPin, 
  Package, 
  FileText, 
  AlertCircle,
  Zap,
  Cpu,
  Leaf,
  Home,
  Building
} from 'lucide-react';

const PickupRequestForm = ({ 
  onSubmit, 
  initialData = {}, 
  isLoading = false,
  userType = 'household' 
}) => {
  const [formData, setFormData] = useState({
    waste_type: '',
    estimated_weight: '',
    description: '',
    special_instructions: '',
    preferred_date: '',
    preferred_time_start: '',
    preferred_time_end: '',
    pickup_address: '',
    pickup_latitude: '',
    pickup_longitude: '',
    is_recurring: false,
    recurring_frequency: '',
    priority: 1,
    ...initialData
  });

  const [errors, setErrors] = useState({});
  const [showLocationInput, setShowLocationInput] = useState(false);

  const wasteTypes = [
    { 
      value: 'organic', 
      label: 'Organic Waste', 
      icon: Leaf, 
      color: 'text-green-600',
      description: 'Food scraps, garden waste, compostable materials'
    },
    { 
      value: 'recyclable', 
      label: 'Recyclable Materials', 
      icon: Recycle, 
      color: 'text-blue-600',
      description: 'Paper, plastic, glass, metal containers'
    },
    { 
      value: 'electronic', 
      label: 'Electronic Waste', 
      icon: Cpu, 
      color: 'text-purple-600',
      description: 'Computers, phones, batteries, electronic devices'
    },
    { 
      value: 'hazardous', 
      label: 'Hazardous Materials', 
      icon: AlertCircle, 
      color: 'text-red-600',
      description: 'Chemicals, paints, medical waste (requires special handling)'
    },
    { 
      value: 'general', 
      label: 'General Waste', 
      icon: Package, 
      color: 'text-gray-600',
      description: 'Non-recyclable household items'
    }
  ];

  const priorityLevels = [
    { value: 1, label: 'Low Priority', color: 'text-gray-600' },
    { value: 2, label: 'Normal Priority', color: 'text-blue-600' },
    { value: 3, label: 'High Priority', color: 'text-yellow-600' },
    { value: 4, label: 'Urgent', color: 'text-orange-600' },
    { value: 5, label: 'Emergency', color: 'text-red-600' }
  ];

  const recurringOptions = [
    { value: 'weekly', label: 'Weekly' },
    { value: 'bi-weekly', label: 'Every 2 Weeks' },
    { value: 'monthly', label: 'Monthly' },
    { value: 'quarterly', label: 'Quarterly' }
  ];

  const handleInputChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData(prev => ({ 
      ...prev, 
      [name]: type === 'checkbox' ? checked : value 
    }));
    
    // Clear error when user starts typing
    if (errors[name]) {
      setErrors(prev => ({ ...prev, [name]: '' }));
    }
  };

  const validateForm = () => {
    const newErrors = {};

    if (!formData.waste_type) {
      newErrors.waste_type = 'Please select a waste type';
    }

    if (!formData.preferred_date) {
      newErrors.preferred_date = 'Please select a preferred date';
    } else {
      const selectedDate = new Date(formData.preferred_date);
      const today = new Date();
      today.setHours(0, 0, 0, 0);
      
      if (selectedDate < today) {
        newErrors.preferred_date = 'Please select a future date';
      }
    }

    if (!formData.pickup_address.trim()) {
      newErrors.pickup_address = 'Pickup address is required';
    }

    if (formData.estimated_weight && (isNaN(formData.estimated_weight) || parseFloat(formData.estimated_weight) <= 0)) {
      newErrors.estimated_weight = 'Please enter a valid weight';
    }

    if (formData.is_recurring && !formData.recurring_frequency) {
      newErrors.recurring_frequency = 'Please select recurring frequency';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    if (!validateForm()) return;

    // Convert form data to API format
    const submitData = {
      ...formData,
      estimated_weight: formData.estimated_weight ? parseFloat(formData.estimated_weight) : null,
      priority: parseInt(formData.priority),
      pickup_latitude: formData.pickup_latitude ? parseFloat(formData.pickup_latitude) : null,
      pickup_longitude: formData.pickup_longitude ? parseFloat(formData.pickup_longitude) : null
    };

    onSubmit(submitData);
  };

  const getCurrentLocation = () => {
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          setFormData(prev => ({
            ...prev,
            pickup_latitude: position.coords.latitude.toString(),
            pickup_longitude: position.coords.longitude.toString()
          }));
        },
        (error) => {
          console.error('Error getting location:', error);
        }
      );
    }
  };

  const fieldVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0 }
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.5 }}
      className="max-w-4xl mx-auto"
    >
      <form onSubmit={handleSubmit} className="space-y-8">
        {/* Header */}
        <div className="text-center mb-8">
          <h2 className="text-3xl font-bold text-gray-900 mb-2 font-poppins">
            Schedule Waste Pickup
          </h2>
          <p className="text-gray-600 font-open-sans">
            {userType === 'sme' 
              ? 'Schedule bulk waste collection for your business'
              : 'Request a waste pickup for your home'
            }
          </p>
        </div>

        {/* Waste Type Selection */}
        <motion.div variants={fieldVariants} className="space-y-4">
          <label className="block text-lg font-semibold text-gray-900 mb-4">
            <Recycle className="w-5 h-5 inline mr-2" />
            What type of waste needs pickup?
          </label>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {wasteTypes.map((type) => {
              const Icon = type.icon;
              return (
                <motion.label
                  key={type.value}
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  className={`relative cursor-pointer rounded-xl border-2 p-6 transition-all duration-200 ${
                    formData.waste_type === type.value
                      ? 'border-recycle-green bg-recycle-light-green shadow-lg'
                      : 'border-gray-200 hover:border-gray-300 bg-white'
                  }`}
                >
                  <input
                    type="radio"
                    name="waste_type"
                    value={type.value}
                    checked={formData.waste_type === type.value}
                    onChange={handleInputChange}
                    className="sr-only"
                  />
                  <div className="text-center">
                    <Icon className={`w-8 h-8 mx-auto mb-3 ${type.color}`} />
                    <h3 className="font-semibold text-gray-900 mb-2">{type.label}</h3>
                    <p className="text-xs text-gray-600">{type.description}</p>
                  </div>
                  {formData.waste_type === type.value && (
                    <div className="absolute top-2 right-2">
                      <div className="w-6 h-6 bg-recycle-green rounded-full flex items-center justify-center">
                        <span className="text-white text-xs">✓</span>
                      </div>
                    </div>
                  )}
                </motion.label>
              );
            })}
          </div>
          {errors.waste_type && (
            <p className="text-red-500 text-sm mt-2">{errors.waste_type}</p>
          )}
        </motion.div>

        {/* Details Section */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Left Column */}
          <div className="space-y-6">
            {/* Weight and Description */}
            <motion.div variants={fieldVariants}>
              <FormInput
                name="estimated_weight"
                label="Estimated Weight (kg)"
                type="number"
                value={formData.estimated_weight}
                onChange={handleInputChange}
                error={errors.estimated_weight}
                icon={Package}
                placeholder="e.g., 25"
                helperText="Approximate weight helps us send the right vehicle"
                min="0"
                step="0.1"
              />
            </motion.div>

            <motion.div variants={fieldVariants}>
              <FormInput
                name="description"
                label="Description"
                type="textarea"
                value={formData.description}
                onChange={handleInputChange}
                error={errors.description}
                icon={FileText}
                placeholder="Describe the waste items (optional)"
                helperText="Help us prepare for the pickup"
                rows="3"
              />
            </motion.div>

            <motion.div variants={fieldVariants}>
              <FormInput
                name="special_instructions"
                label="Special Instructions"
                type="textarea"
                value={formData.special_instructions}
                onChange={handleInputChange}
                error={errors.special_instructions}
                icon={AlertCircle}
                placeholder="Any special handling requirements? (optional)"
                rows="2"
              />
            </motion.div>
          </div>

          {/* Right Column */}
          <div className="space-y-6">
            {/* Date and Time */}
            <motion.div variants={fieldVariants}>
              <FormInput
                name="preferred_date"
                label="Preferred Date"
                type="date"
                value={formData.preferred_date}
                onChange={handleInputChange}
                error={errors.preferred_date}
                icon={Calendar}
                required
                min={new Date().toISOString().split('T')[0]}
              />
            </motion.div>

            <div className="grid grid-cols-2 gap-4">
              <motion.div variants={fieldVariants}>
                <FormInput
                  name="preferred_time_start"
                  label="Start Time"
                  type="time"
                  value={formData.preferred_time_start}
                  onChange={handleInputChange}
                  error={errors.preferred_time_start}
                  icon={Clock}
                  helperText="Earliest time"
                />
              </motion.div>

              <motion.div variants={fieldVariants}>
                <FormInput
                  name="preferred_time_end"
                  label="End Time"
                  type="time"
                  value={formData.preferred_time_end}
                  onChange={handleInputChange}
                  error={errors.preferred_time_end}
                  icon={Clock}
                  helperText="Latest time"
                />
              </motion.div>
            </div>

            {/* Priority */}
            <motion.div variants={fieldVariants}>
              <label className="block text-sm font-medium text-gray-700 mb-3">
                Priority Level
              </label>
              <select
                name="priority"
                value={formData.priority}
                onChange={handleInputChange}
                className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-recycle-green focus:border-transparent"
              >
                {priorityLevels.map((level) => (
                  <option key={level.value} value={level.value}>
                    {level.label}
                  </option>
                ))}
              </select>
            </motion.div>
          </div>
        </div>

        {/* Location Section */}
        <motion.div variants={fieldVariants} className="space-y-4">
          <label className="block text-lg font-semibold text-gray-900 mb-4">
            <MapPin className="w-5 h-5 inline mr-2" />
            Pickup Location
          </label>

          <FormInput
            name="pickup_address"
            label="Pickup Address"
            type="textarea"
            value={formData.pickup_address}
            onChange={handleInputChange}
            error={errors.pickup_address}
            icon={MapPin}
            required
            placeholder="Full pickup address including landmarks"
            helperText="Detailed address helps our drivers find you easily"
            rows="2"
          />

          <div className="flex items-center space-x-4">
            <button
              type="button"
              onClick={() => setShowLocationInput(!showLocationInput)}
              className="text-sm text-recycle-green hover:text-green-600 font-medium"
            >
              {showLocationInput ? 'Hide' : 'Add'} GPS Coordinates
            </button>
            
            <button
              type="button"
              onClick={getCurrentLocation}
              className="text-sm text-blue-600 hover:text-blue-700 font-medium"
            >
              Use Current Location
            </button>
          </div>

          {showLocationInput && (
            <div className="grid grid-cols-2 gap-4">
              <FormInput
                name="pickup_latitude"
                label="Latitude"
                type="number"
                value={formData.pickup_latitude}
                onChange={handleInputChange}
                placeholder="e.g., -1.2921"
                step="any"
              />
              <FormInput
                name="pickup_longitude"
                label="Longitude"
                type="number"
                value={formData.pickup_longitude}
                onChange={handleInputChange}
                placeholder="e.g., 36.8219"
                step="any"
              />
            </div>
          )}
        </motion.div>

        {/* Recurring Options */}
        <motion.div variants={fieldVariants} className="space-y-4">
          <div className="flex items-center space-x-3">
            <input
              type="checkbox"
              id="is_recurring"
              name="is_recurring"
              checked={formData.is_recurring}
              onChange={handleInputChange}
              className="w-4 h-4 text-recycle-green bg-gray-100 border-gray-300 rounded focus:ring-recycle-green focus:ring-2"
            />
            <label htmlFor="is_recurring" className="text-sm font-medium text-gray-900">
              Set up recurring pickup
            </label>
          </div>

          {formData.is_recurring && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              className="pl-7"
            >
              <select
                name="recurring_frequency"
                value={formData.recurring_frequency}
                onChange={handleInputChange}
                className="w-full max-w-xs border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-recycle-green focus:border-transparent"
              >
                <option value="">Select frequency</option>
                {recurringOptions.map((option) => (
                  <option key={option.value} value={option.value}>
                    {option.label}
                  </option>
                ))}
              </select>
              {errors.recurring_frequency && (
                <p className="text-red-500 text-sm mt-1">{errors.recurring_frequency}</p>
              )}
            </motion.div>
          )}
        </motion.div>

        {/* Submit Button */}
        <motion.div variants={fieldVariants} className="flex justify-center pt-6">
          <FormButton
            type="submit"
            variant="primary"
            size="lg"
            loading={isLoading}
            disabled={isLoading}
            className="w-full sm:w-auto px-12"
          >
            {isLoading ? <PulsingDotsSpinner /> : 'Schedule Pickup'}
          </FormButton>
        </motion.div>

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
      </form>
    </motion.div>
  );
};

export default PickupRequestForm;
