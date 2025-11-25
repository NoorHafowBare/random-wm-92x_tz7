/**
 * ==========================================
 * RECYCLER PROFILE - VERIFICATION DETAILS
 * ==========================================
 * Recycler profile page for completing verification details
 * Accessible via avatar icon in dashboard
 * ==========================================
 */

import { useState, useEffect } from "react";
import { useAuth } from "@/contexts/AuthContext";
import { userAPI } from "@/services/api";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Checkbox } from "@/components/ui/checkbox";
import { toast } from "sonner";
import { Upload, CheckCircle, XCircle, Clock } from "lucide-react";

const wasteTypes = [
  { value: 'plastic', label: 'Plastic' },
  { value: 'organic', label: 'Organic' },
  { value: 'metal', label: 'Metal' },
  { value: 'glass', label: 'Glass' },
  { value: 'e_waste', label: 'E-Waste' },
  { value: 'mixed', label: 'Mixed' },
];

const RecyclerProfile = ({ onClose }) => {
  const { user, setUser } = useAuth();
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    company_name: user?.company_name || '',
    registration_number: user?.registration_number || '',
    business_address: user?.business_address || '',
    waste_types_accepted: user?.waste_types_accepted ? JSON.parse(user.waste_types_accepted) : [],
    business_registration_doc: user?.business_registration_doc || '',
    tax_compliance_doc: user?.tax_compliance_doc || '',
    environmental_permits_doc: user?.environmental_permits_doc || '',
  });

  const handleInputChange = (field, value) => {
    setFormData({ ...formData, [field]: value });
  };

  const handleWasteTypeToggle = (wasteType) => {
    const current = formData.waste_types_accepted || [];
    const updated = current.includes(wasteType)
      ? current.filter(t => t !== wasteType)
      : [...current, wasteType];
    handleInputChange('waste_types_accepted', updated);
  };

  const handleFileUpload = async (field, file) => {
    if (!file) return;
    
    // For now, we'll store file name - in production, upload to cloud storage
    const fileName = `${field}_${Date.now()}_${file.name}`;
    handleInputChange(field, fileName);
    toast.success(`${field.replace('_', ' ')} uploaded successfully`);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    // Validate required fields
    if (!formData.company_name || !formData.registration_number || !formData.business_address) {
      toast.error('Please fill all required fields');
      return;
    }

    if (formData.waste_types_accepted.length === 0) {
      toast.error('Please select at least one waste type');
      return;
    }

    setLoading(true);
    try {
      const submitData = {
        ...formData,
        waste_types_accepted: JSON.stringify(formData.waste_types_accepted)
      };
      
      const response = await userAPI.updateProfile(submitData);
      
      if (response.user) {
        setUser(response.user);
        toast.success('Profile updated! Your verification request has been submitted.');
        if (onClose) onClose();
      }
    } catch (error) {
      toast.error(error.message || 'Failed to update profile');
    } finally {
      setLoading(false);
    }
  };

  const getVerificationStatusBadge = () => {
    const status = user?.verification_status || 'pending';
    const badges = {
      pending: { icon: <Clock className="h-4 w-4" />, text: 'Pending Verification', color: 'bg-yellow-100 text-yellow-800' },
      approved: { icon: <CheckCircle className="h-4 w-4" />, text: 'Verified', color: 'bg-green-100 text-green-800' },
      rejected: { icon: <XCircle className="h-4 w-4" />, text: 'Rejected', color: 'bg-red-100 text-red-800' },
    };
    
    const badge = badges[status] || badges.pending;
    return (
      <div className={`inline-flex items-center gap-2 px-3 py-1 rounded-full text-sm font-medium ${badge.color}`}>
        {badge.icon}
        {badge.text}
      </div>
    );
  };

  return (
    <div className="max-w-4xl mx-auto p-6 space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold text-gray-800">Recycler Profile</h2>
          <p className="text-gray-600">Complete your profile for verification</p>
        </div>
        {getVerificationStatusBadge()}
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        <Card>
          <CardHeader>
            <CardTitle>Company Information</CardTitle>
            <CardDescription>Required information for verification</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div>
              <Label htmlFor="company_name">Company Name *</Label>
              <Input
                id="company_name"
                value={formData.company_name}
                onChange={(e) => handleInputChange('company_name', e.target.value)}
                placeholder="e.g., Green Recycling Ltd"
                required
              />
            </div>

            <div>
              <Label htmlFor="registration_number">Registration Number *</Label>
              <Input
                id="registration_number"
                value={formData.registration_number}
                onChange={(e) => handleInputChange('registration_number', e.target.value)}
                placeholder="e.g., CR123456"
                required
              />
            </div>

            <div>
              <Label htmlFor="business_address">Business Address/Location *</Label>
              <Textarea
                id="business_address"
                value={formData.business_address}
                onChange={(e) => handleInputChange('business_address', e.target.value)}
                placeholder="Enter your business address"
                rows={3}
                required
              />
            </div>

            <div>
              <Label>Waste Types Accepted *</Label>
              <div className="grid grid-cols-2 md:grid-cols-3 gap-4 mt-2">
                {wasteTypes.map((type) => (
                  <div key={type.value} className="flex items-center space-x-2">
                    <Checkbox
                      id={type.value}
                      checked={formData.waste_types_accepted?.includes(type.value)}
                      onCheckedChange={() => handleWasteTypeToggle(type.value)}
                    />
                    <Label
                      htmlFor={type.value}
                      className="text-sm font-normal cursor-pointer"
                    >
                      {type.label}
                    </Label>
                  </div>
                ))}
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Required Documents</CardTitle>
            <CardDescription>Upload required documents for verification</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div>
              <Label htmlFor="business_registration">Business Registration Certificate *</Label>
              <div className="flex items-center gap-2">
                <Input
                  id="business_registration"
                  type="file"
                  accept="image/*,.pdf"
                  onChange={(e) => handleFileUpload('business_registration_doc', e.target.files[0])}
                />
                {formData.business_registration_doc && (
                  <span className="text-sm text-green-600">✓ Uploaded</span>
                )}
              </div>
            </div>

            <div>
              <Label htmlFor="tax_compliance">Tax Compliance Certificate *</Label>
              <div className="flex items-center gap-2">
                <Input
                  id="tax_compliance"
                  type="file"
                  accept="image/*,.pdf"
                  onChange={(e) => handleFileUpload('tax_compliance_doc', e.target.files[0])}
                />
                {formData.tax_compliance_doc && (
                  <span className="text-sm text-green-600">✓ Uploaded</span>
                )}
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Optional Documents</CardTitle>
          </CardHeader>
          <CardContent>
            <div>
              <Label htmlFor="environmental_permits">Environmental Permits</Label>
              <Input
                id="environmental_permits"
                type="file"
                accept="image/*,.pdf"
                onChange={(e) => handleFileUpload('environmental_permits_doc', e.target.files[0])}
              />
            </div>
          </CardContent>
        </Card>

        <div className="flex gap-4">
          <Button type="submit" disabled={loading} className="flex-1">
            {loading ? 'Saving...' : 'Save & Submit for Verification'}
          </Button>
          {onClose && (
            <Button type="button" variant="outline" onClick={onClose}>
              Cancel
            </Button>
          )}
        </div>
      </form>
    </div>
  );
};

export default RecyclerProfile;

