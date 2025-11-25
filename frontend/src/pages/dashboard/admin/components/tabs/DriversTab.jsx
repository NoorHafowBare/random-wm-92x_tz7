/**
 * ==========================================
 * ADMIN DASHBOARD - DRIVERS TAB
 * ==========================================
 * Manage pending driver verifications
 * ==========================================
 */

import { adminAPI } from "@/services/api";
import { toast } from "sonner";
import { CheckCircle, XCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";

const DriversTab = ({ pendingDrivers, loading, onRefresh }) => {
  const handleVerify = async (userId, action) => {
    try {
      await adminAPI.verifyDriver(userId, action, '');
      toast.success(`Driver ${action}d successfully!`);
      if (onRefresh) onRefresh();
    } catch (error) {
      toast.error(error.message || `Failed to ${action} driver`);
    }
  };

  return (
    <div className="space-y-4">
      <h2 className="text-2xl font-bold">Pending Driver Verifications</h2>
      {loading ? (
        <p className="text-gray-500">Loading...</p>
      ) : pendingDrivers.length === 0 ? (
        <p className="text-gray-500">No pending driver verifications</p>
      ) : (
        <div className="space-y-4">
          {pendingDrivers.map((driver) => (
            <Card key={driver.id}>
              <CardHeader>
                <CardTitle>{driver.full_name}</CardTitle>
                <CardDescription>{driver.email}</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-2 mb-4">
                  <p><strong>Phone:</strong> {driver.phone}</p>
                  <p><strong>Vehicle Type:</strong> {driver.vehicle_type || 'Not provided'}</p>
                  <p><strong>Vehicle Registration:</strong> {driver.vehicle_registration || 'Not provided'}</p>
                  <p><strong>Operation Area:</strong> {driver.operation_area || 'Not provided'}</p>
                </div>
                <div className="flex gap-2">
                  <Button
                    onClick={() => handleVerify(driver.id, 'approve')}
                    className="bg-green-600 hover:bg-green-700"
                  >
                    <CheckCircle className="mr-2 h-4 w-4" />
                    Approve
                  </Button>
                  <Button
                    onClick={() => handleVerify(driver.id, 'reject')}
                    variant="destructive"
                  >
                    <XCircle className="mr-2 h-4 w-4" />
                    Reject
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
};

export default DriversTab;

