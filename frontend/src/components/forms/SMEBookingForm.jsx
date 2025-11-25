/**
 * ==========================================
 * WASTE2WEALTH FRONTEND - SME BOOKING FORM
 * ==========================================
 * Multi-step booking form for SME users
 * 11 required fields across 4 steps
 * ==========================================
 */

import React from 'react';
import { motion } from 'framer-motion';
import FormInput from './FormInput';
import { 
  Building2, 
  User, 
  Phone, 
  Mail, 
  MapPin, 
  Trash2, 
  Package, 
  Calendar, 
  Clock, 
  MessageSquare,
  Repeat,
  ToggleLeft,
  ToggleRight
} from 'lucide-react';

const SMEBookingForm = ({ formData, updateFormData, errors }) => {
  const wasteTypes = [
    'Organic',
    'Plastic',
    'Paper',
    'Glass',
    'E-Waste',
    'Hazardous',
    'Metal',
    'Mixed',
    'Other'
  ];

  const frequencyOptions = [
    'Daily',
    'Weekly',
    'Bi-weekly',
    'Monthly',
    'Custom'
  ];

  const handleWasteTypeChange = (type) => {
    const currentTypes = formData.waste_types || [];
    const updatedTypes = currentTypes.includes(type)
      ? currentTypes.filter(t => t !== type)
      : [...currentTypes, type];
    updateFormData('waste_types', updatedTypes);
  };

  const handleCustomWasteType = (value) => {
    updateFormData('custom_waste_type', value);
  };

  const handleRecurringToggle = () => {
    const newValue = !formData.is_recurring;
    updateFormData('is_recurring', newValue);
    if (!newValue) {
      updateFormData('frequency', '');
      updateFormData('custom_frequency', '');
    }
  };

  const handleFrequencyChange = (frequency) => {
    updateFormData('frequency', frequency);
    if (frequency !== 'Custom') {
      updateFormData('custom_frequency', '');
    }
  };

  return (
    <div className="space-y-6">
      {/* Step 1: Business Information */}
      <div className="space-y-4">
        <div className="flex items-center space-x-2 mb-4">
          <Building2 className="h-5 w-5 text-purple-500" />
          <h3 className="text-lg font-medium text-gray-900">Business Information</h3>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <FormInput
            label="Business Name"
            name="business_name"
            value={formData.business_name || ''}
            onChange={(e) => updateFormData('business_name', e.target.value)}
            error={errors.business_name}
            icon={Building2}
            required
            placeholder="Enter your business name"
          />

          <FormInput
            label="Contact Person Full Name"
            name="contact_person"
            value={formData.contact_person || ''}
            onChange={(e) => updateFormData('contact_person', e.target.value)}
            error={errors.contact_person}
            icon={User}
            required
            placeholder="Enter contact person's name"
          />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <FormInput
            label="Phone Number"
            name="phone_number"
            type="tel"
            value={formData.phone_number || ''}
            onChange={(e) => updateFormData('phone_number', e.target.value)}
            error={errors.phone_number}
            icon={Phone}
            required
            placeholder="Enter business phone number"
          />

          <FormInput
            label="Business Email Address"
            name="email"
            type="email"
            value={formData.email || ''}
            onChange={(e) => updateFormData('email', e.target.value)}
            error={errors.email}
            icon={Mail}
            required
            placeholder="Enter business email address"
          />
        </div>
      </div>

      {/* Step 2: Pickup Details */}
      <div className="space-y-4">
        <div className="flex items-center space-x-2 mb-4">
          <MapPin className="h-5 w-5 text-purple-500" />
          <h3 className="text-lg font-medium text-gray-900">Pickup Details</h3>
        </div>

        <FormInput
          label="Pickup Address / Location"
          name="pickup_address"
          value={formData.pickup_address || ''}
          onChange={(e) => updateFormData('pickup_address', e.target.value)}
          error={errors.pickup_address}
          icon={MapPin}
          required
          placeholder="Enter your business address"
          helperText="Include street address, area, and any landmarks"
        />

        <div className="space-y-3">
          <label className="block text-sm font-medium text-gray-700">
            Waste Type(s) <span className="text-red-500">*</span>
          </label>
          <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
            {wasteTypes.map((type) => (
              <motion.button
                key={type}
                type="button"
                onClick={() => handleWasteTypeChange(type)}
                className={`p-3 rounded-lg border-2 transition-all duration-200 text-sm font-medium ${
                  formData.waste_types?.includes(type)
                    ? 'border-purple-500 bg-purple-50 text-purple-700'
                    : 'border-gray-200 hover:border-purple-300 text-gray-700'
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
              onChange={(e) => handleCustomWasteType(e.target.value)}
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
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <FormInput
              label="Numeric Amount"
              name="quantity_numeric"
              type="number"
              value={formData.quantity_numeric || ''}
              onChange={(e) => updateFormData('quantity_numeric', e.target.value)}
              error={errors.quantity_numeric}
              placeholder="e.g., 10"
              helperText="Enter the number of items"
            />
            <FormInput
              label="Unit Type"
              name="quantity_unit"
              value={formData.quantity_unit || ''}
              onChange={(e) => updateFormData('quantity_unit', e.target.value)}
              error={errors.quantity_unit}
              placeholder="e.g., bins, bags, containers"
              helperText="Specify the unit type"
            />
          </div>
          <div className="flex items-center space-x-4">
            <label className="flex items-center space-x-2">
              <input
                type="checkbox"
                checked={formData.is_bulk || false}
                onChange={(e) => updateFormData('is_bulk', e.target.checked)}
                className="w-4 h-4 text-purple-600 border-gray-300 rounded focus:ring-purple-500"
              />
              <span className="text-sm text-gray-700">Bulk pickup</span>
            </label>
            <label className="flex items-center space-x-2">
              <input
                type="checkbox"
                checked={formData.is_recurring || false}
                onChange={(e) => updateFormData('is_recurring', e.target.checked)}
                className="w-4 h-4 text-purple-600 border-gray-300 rounded focus:ring-purple-500"
              />
              <span className="text-sm text-gray-700">Recurring pickup</span>
            </label>
          </div>
          {errors.quantity_volume && (
            <p className="text-sm text-red-500">{errors.quantity_volume}</p>
          )}
        </div>
      </div>

      {/* Step 3: Schedule */}
      <div className="space-y-4">
        <div className="flex items-center space-x-2 mb-4">
          <Calendar className="h-5 w-5 text-purple-500" />
          <h3 className="text-lg font-medium text-gray-900">Schedule</h3>
        </div>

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
      </div>

      {/* Step 4: Recurring & Notes */}
      <div className="space-y-4">
        <div className="flex items-center space-x-2 mb-4">
          <Repeat className="h-5 w-5 text-purple-500" />
          <h3 className="text-lg font-medium text-gray-900">Recurring Service & Additional Information</h3>
        </div>

        {formData.is_recurring && (
          <div className="bg-purple-50 border border-purple-200 rounded-lg p-4 space-y-4">
            <div className="flex items-center space-x-2">
              <Repeat className="h-5 w-5 text-purple-600" />
              <h4 className="font-medium text-purple-800">Recurring Pickup Settings</h4>
            </div>
            
            <div className="space-y-3">
              <label className="block text-sm font-medium text-gray-700">
                Frequency <span className="text-red-500">*</span>
              </label>
              <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                {frequencyOptions.map((option) => (
                  <motion.button
                    key={option}
                    type="button"
                    onClick={() => handleFrequencyChange(option)}
                    className={`p-3 rounded-lg border-2 transition-all duration-200 text-sm font-medium ${
                      formData.frequency === option
                        ? 'border-purple-500 bg-purple-100 text-purple-700'
                        : 'border-gray-200 hover:border-purple-300 text-gray-700'
                    }`}
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                  >
                    <div className="flex items-center space-x-2">
                      <Repeat className="h-4 w-4" />
                      <span>{option}</span>
                    </div>
                  </motion.button>
                ))}
              </div>
              {formData.frequency === 'Custom' && (
                <FormInput
                  label="Custom Frequency"
                  name="custom_frequency"
                  value={formData.custom_frequency || ''}
                  onChange={(e) => updateFormData('custom_frequency', e.target.value)}
                  error={errors.custom_frequency}
                  placeholder="e.g., Every 2 weeks, First Monday of month"
                />
              )}
              {errors.frequency && (
                <p className="text-sm text-red-500">{errors.frequency}</p>
              )}
            </div>
          </div>
        )}

        <div className="space-y-2">
          <label className="block text-sm font-medium text-gray-700">
            Additional Notes
          </label>
          <div className="relative">
            <textarea
              name="additional_notes"
              value={formData.additional_notes || ''}
              onChange={(e) => updateFormData('additional_notes', e.target.value)}
              placeholder="Any special instructions? (e.g., 'Loading dock access required', 'Call before arrival', 'Business hours: 9 AM - 5 PM')"
              className="w-full px-4 py-3 border-b-2 border-gray-200 focus:border-purple-500 focus:outline-none transition-colors duration-200 resize-none"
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
    </div>
  );
};

export default SMEBookingForm;
