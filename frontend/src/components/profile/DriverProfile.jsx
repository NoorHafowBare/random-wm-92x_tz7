/**
 * ==========================================
 * DRIVER PROFILE - VERIFICATION DETAILS
 * ==========================================
 * Driver profile page for completing verification details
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
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { toast } from "sonner";
import { Upload, CheckCircle, XCircle, Clock } from "lucide-react";

const DriverProfile = ({ onClose }) => {
  const { user, setUser } = useAuth();
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    vehicle_type: user?.vehicle_type || '',
    vehicle_registration: user?.vehicle_registration || '',
    operation_area: user?.operation_area || '',
    driving_license_doc: user?.driving_license_doc || '',
    vehicle_registration_doc: user?.vehicle_registration_doc || '',
    vehicle_insurance_doc: user?.vehicle_insurance_doc || '',
    photo_id_doc: user?.photo_id_doc || '',
    profile_photo: user?.profile_photo || '',
  });

  const handleInputChange = (field, value) => {
    setFormData({ ...formData, [field]: value });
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
    if (!formData.vehicle_type || !formData.vehicle_registration || !formData.operation_area) {
      toast.error('Please fill all required fields');
      return;
    }

    setLoading(true);
    try {
      const response = await userAPI.updateProfile(formData);
      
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
          <h2 className="text-2xl font-bold text-gray-800">Driver Profile</h2>
          <p className="text-gray-600">Complete your profile for verification</p>
        </div>
        {getVerificationStatusBadge()}
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        <Card>
          <CardHeader>
            <CardTitle>Vehicle Information</CardTitle>
            <CardDescription>Required information for verification</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div>
              <Label htmlFor="vehicle_type">Vehicle Type *</Label>
              <Select
                value={formData.vehicle_type}
                onValueChange={(value) => handleInputChange('vehicle_type', value)}
              >
                <SelectTrigger>
                  <SelectValue placeholder="Select vehicle type" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="motorcycle">Motorcycle</SelectItem>
                  <SelectItem value="tricycle">Tricycle</SelectItem>
                  <SelectItem value="van">Van</SelectItem>
                  <SelectItem value="truck">Truck</SelectItem>
                  <SelectItem value="other">Other</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div>
              <Label htmlFor="vehicle_registration">Vehicle Registration Number *</Label>
              <Input
                id="vehicle_registration"
                value={formData.vehicle_registration}
                onChange={(e) => handleInputChange('vehicle_registration', e.target.value)}
                placeholder="e.g., KCA 123A"
                required
              />
            </div>

            <div>
              <Label htmlFor="operation_area">Area/Zone of Operation *</Label>
              <Input
                id="operation_area"
                value={formData.operation_area}
                onChange={(e) => handleInputChange('operation_area', e.target.value)}
                placeholder="e.g., Nairobi West, Mombasa Central"
                required
              />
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
              <Label htmlFor="driving_license">Driving License *</Label>
              <div className="flex items-center gap-2">
                <Input
                  id="driving_license"
                  type="file"
                  accept="image/*,.pdf"
                  onChange={(e) => handleFileUpload('driving_license_doc', e.target.files[0])}
                />
                {formData.driving_license_doc && (
                  <span className="text-sm text-green-600">✓ Uploaded</span>
                )}
              </div>
            </div>

            <div>
              <Label htmlFor="vehicle_registration_doc">Vehicle Registration Document *</Label>
              <div className="flex items-center gap-2">
                <Input
                  id="vehicle_registration_doc"
                  type="file"
                  accept="image/*,.pdf"
                  onChange={(e) => handleFileUpload('vehicle_registration_doc', e.target.files[0])}
                />
                {formData.vehicle_registration_doc && (
                  <span className="text-sm text-green-600">✓ Uploaded</span>
                )}
              </div>
            </div>

            <div>
              <Label htmlFor="vehicle_insurance_doc">Vehicle Insurance Document *</Label>
              <div className="flex items-center gap-2">
                <Input
                  id="vehicle_insurance_doc"
                  type="file"
                  accept="image/*,.pdf"
                  onChange={(e) => handleFileUpload('vehicle_insurance_doc', e.target.files[0])}
                />
                {formData.vehicle_insurance_doc && (
                  <span className="text-sm text-green-600">✓ Uploaded</span>
                )}
              </div>
            </div>

            <div>
              <Label htmlFor="photo_id_doc">Photo ID (National ID/Passport) *</Label>
              <div className="flex items-center gap-2">
                <Input
                  id="photo_id_doc"
                  type="file"
                  accept="image/*,.pdf"
                  onChange={(e) => handleFileUpload('photo_id_doc', e.target.files[0])}
                />
                {formData.photo_id_doc && (
                  <span className="text-sm text-green-600">✓ Uploaded</span>
                )}
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Optional</CardTitle>
          </CardHeader>
          <CardContent>
            <div>
              <Label htmlFor="profile_photo">Profile Photo</Label>
              <Input
                id="profile_photo"
                type="file"
                accept="image/*"
                onChange={(e) => handleFileUpload('profile_photo', e.target.files[0])}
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

export default DriverProfile;

