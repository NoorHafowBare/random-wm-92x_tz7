/**
 * ==========================================
 * WASTE2WEALTH FRONTEND - HOUSEHOLD FORM STEPS
 * ==========================================
 * Step components for household booking form
 * 3 steps: Personal Info, Pickup Details, Schedule & Notes
 * ==========================================
 */

import React from 'react';
import { motion } from 'framer-motion';
import FormInput from './FormInput';
import { 
  User, 
  Phone, 
  Mail, 
  MapPin, 
  Trash2, 
  Package, 
  Calendar, 
  Clock, 
  MessageSquare 
} from 'lucide-react';

// Step 1: Personal Information
export const PersonalInfoStep = ({ formData, updateFormData, errors }) => (
  <motion.div
    initial={{ opacity: 0, y: 20 }}
    animate={{ opacity: 1, y: 0 }}
    transition={{ duration: 0.3 }}
    className="space-y-6"
  >
    <div className="text-center mb-6">
      <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
        <User className="h-8 w-8 text-green-600" />
      </div>
      <h3 className="text-xl font-semibold text-gray-900 mb-2">Personal Information</h3>
      <p className="text-gray-600">Let's start with your basic contact details</p>
    </div>

    <div className="space-y-4">
      <FormInput
        label="Full Name"
        name="full_name"
        value={formData.full_name || ''}
        onChange={(e) => updateFormData('full_name', e.target.value)}
        error={errors.full_name}
        icon={User}
        required
        placeholder="Enter your full name"
      />

      <FormInput
        label="Phone Number"
        name="phone_number"
        type="tel"
        value={formData.phone_number || ''}
        onChange={(e) => updateFormData('phone_number', e.target.value)}
        error={errors.phone_number}
        icon={Phone}
        required
        placeholder="Enter your phone number"
      />

      <FormInput
        label="Email Address"
        name="email"
        type="email"
        value={formData.email || ''}
        onChange={(e) => updateFormData('email', e.target.value)}
        error={errors.email}
        icon={Mail}
        required
        placeholder="Enter your email address"
      />
    </div>
  </motion.div>
);

// Step 2: Pickup Details
export const PickupDetailsStep = ({ formData, updateFormData, errors }) => {
  const wasteTypes = [
    'Organic',
    'Plastic',
    'Paper',
    'Glass',
    'E-Waste',
    'Metal',
    'Mixed',
    'Other'
  ];

  const quantityOptions = [
    '1 bag',
    '2 bags',
    '3 bags',
    'Small bin',
    'Large bin',
    'Multiple bins',
    'Custom amount'
  ];

  const handleWasteTypeChange = (type) => {
    const currentTypes = formData.waste_types || [];
    const updatedTypes = currentTypes.includes(type)
      ? currentTypes.filter(t => t !== type)
      : [...currentTypes, type];
    updateFormData('waste_types', updatedTypes);
  };

  const handleQuantityChange = (quantity) => {
    updateFormData('quantity_volume', quantity);
    if (quantity === 'Custom amount') {
      updateFormData('custom_quantity', '');
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
      className="space-y-6"
    >
      <div className="text-center mb-6">
        <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
          <Trash2 className="h-8 w-8 text-green-600" />
        </div>
        <h3 className="text-xl font-semibold text-gray-900 mb-2">Pickup Details</h3>
        <p className="text-gray-600">Tell us about your waste and pickup location</p>
      </div>

      <div className="space-y-6">
        <FormInput
          label="Pickup Address / Location"
          name="pickup_address"
          value={formData.pickup_address || ''}
          onChange={(e) => updateFormData('pickup_address', e.target.value)}
          error={errors.pickup_address}
          icon={MapPin}
          required
          placeholder="Enter your complete address"
          helperText="Include street address, area, and any landmarks"
        />

        <div className="space-y-3">
          <label className="block text-sm font-medium text-gray-700">
            Waste Type <span className="text-red-500">*</span>
          </label>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
            {wasteTypes.map((type) => (
              <motion.button
                key={type}
                type="button"
                onClick={() => handleWasteTypeChange(type)}
                className={`p-3 rounded-lg border-2 transition-all duration-200 text-sm font-medium ${
                  formData.waste_types?.includes(type)
                    ? 'border-green-500 bg-green-50 text-green-700'
                    : 'border-gray-200 hover:border-green-300 text-gray-700'
                }`}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
              >
                <div className="flex items-center space-x-2">
                  <Trash2 className="h-4 w-4" />
                  <span>{type}</span>
                </div>
              </motion.button>
            ))}
          </div>
          {formData.waste_types?.includes('Other') && (
            <FormInput
              label="Custom Waste Type"
              name="custom_waste_type"
              value={formData.custom_waste_type || ''}
              onChange={(e) => updateFormData('custom_waste_type', e.target.value)}
              error={errors.custom_waste_type}
              placeholder="Specify the waste type"
            />
          )}
          {errors.waste_types && (
            <p className="text-sm text-red-500">{errors.waste_types}</p>
          )}
        </div>

        <div className="space-y-3">
          <label className="block text-sm font-medium text-gray-700">
            Quantity / Volume <span className="text-red-500">*</span>
          </label>
          <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
            {quantityOptions.map((option) => (
              <motion.button
                key={option}
                type="button"
                onClick={() => handleQuantityChange(option)}
                className={`p-3 rounded-lg border-2 transition-all duration-200 text-sm font-medium ${
                  formData.quantity_volume === option
                    ? 'border-green-500 bg-green-50 text-green-700'
                    : 'border-gray-200 hover:border-green-300 text-gray-700'
                }`}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
              >
                <div className="flex items-center space-x-2">
                  <Package className="h-4 w-4" />
                  <span>{option}</span>
                </div>
              </motion.button>
            ))}
          </div>
          {formData.quantity_volume === 'Custom amount' && (
            <FormInput
              label="Custom Quantity"
              name="custom_quantity"
              value={formData.custom_quantity || ''}
              onChange={(e) => updateFormData('custom_quantity', e.target.value)}
              error={errors.custom_quantity}
              placeholder="e.g., 5 bags, 2 large bins"
            />
          )}
          {errors.quantity_volume && (
            <p className="text-sm text-red-500">{errors.quantity_volume}</p>
          )}
        </div>
      </div>
    </motion.div>
  );
};

// Step 3: Schedule & Notes
export const ScheduleNotesStep = ({ formData, updateFormData, errors }) => (
  <motion.div
    initial={{ opacity: 0, y: 20 }}
    animate={{ opacity: 1, y: 0 }}
    transition={{ duration: 0.3 }}
    className="space-y-6"
  >
    <div className="text-center mb-6">
      <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
        <Calendar className="h-8 w-8 text-green-600" />
      </div>
      <h3 className="text-xl font-semibold text-gray-900 mb-2">Schedule & Additional Information</h3>
      <p className="text-gray-600">Choose your preferred pickup time and add any special instructions</p>
    </div>

    <div className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <FormInput
          label="Preferred Pickup Date"
          name="preferred_date"
          type="date"
          value={formData.preferred_date || ''}
          onChange={(e) => updateFormData('preferred_date', e.target.value)}
          error={errors.preferred_date}
          icon={Calendar}
          required
          helperText="Select your preferred pickup date"
        />

        <FormInput
          label="Preferred Pickup Time"
          name="preferred_time"
          type="time"
          value={formData.preferred_time || ''}
          onChange={(e) => updateFormData('preferred_time', e.target.value)}
          error={errors.preferred_time}
          icon={Clock}
          required
          helperText="Select your preferred pickup time"
        />
      </div>

      <div className="space-y-2">
        <label className="block text-sm font-medium text-gray-700">
          Additional Notes
        </label>
        <div className="relative">
          <textarea
            name="additional_notes"
            value={formData.additional_notes || ''}
            onChange={(e) => updateFormData('additional_notes', e.target.value)}
            placeholder="Any special instructions? (e.g., 'Gate is locked, call on arrival', 'Leave at back door')"
            className="w-full px-4 py-3 border-b-2 border-gray-200 focus:border-green-500 focus:outline-none transition-colors duration-200 resize-none"
            rows={4}
          />
          <MessageSquare className="absolute right-3 top-3 h-5 w-5 text-gray-400" />
        </div>
        {errors.additional_notes && (
          <p className="text-sm text-red-500">{errors.additional_notes}</p>
        )}
        <p className="text-xs text-gray-500">
          Optional: Provide any special instructions for the pickup
        </p>
      </div>
    </div>
  </motion.div>
);
