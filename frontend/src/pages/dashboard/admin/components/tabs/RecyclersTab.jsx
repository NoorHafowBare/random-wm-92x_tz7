/**
 * ==========================================
 * ADMIN DASHBOARD - RECYCLERS TAB
 * ==========================================
 * Manage pending recycler verifications
 * ==========================================
 */

import { adminAPI } from "@/services/api";
import { toast } from "sonner";
import { CheckCircle, XCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";

const RecyclersTab = ({ pendingRecyclers, loading, onRefresh }) => {
  const handleVerify = async (userId, action) => {
    try {
      await adminAPI.verifyRecycler(userId, action, '');
      toast.success(`Recycler ${action}d successfully!`);
      if (onRefresh) onRefresh();
    } catch (error) {
      toast.error(error.message || `Failed to ${action} recycler`);
    }
  };

  return (
    <div className="space-y-4">
      <h2 className="text-2xl font-bold">Pending Recycler Verifications</h2>
      {loading ? (
        <p className="text-gray-500">Loading...</p>
      ) : pendingRecyclers.length === 0 ? (
        <p className="text-gray-500">No pending recycler verifications</p>
      ) : (
        <div className="space-y-4">
          {pendingRecyclers.map((recycler) => (
            <Card key={recycler.id}>
              <CardHeader>
                <CardTitle>{recycler.company_name || recycler.full_name}</CardTitle>
                <CardDescription>{recycler.email}</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-2 mb-4">
                  <p><strong>Phone:</strong> {recycler.phone}</p>
                  <p><strong>Registration Number:</strong> {recycler.registration_number || 'Not provided'}</p>
                  <p><strong>Business Address:</strong> {recycler.business_address || 'Not provided'}</p>
                </div>
                <div className="flex gap-2">
                  <Button
                    onClick={() => handleVerify(recycler.id, 'approve')}
                    className="bg-green-600 hover:bg-green-700"
                  >
                    <CheckCircle className="mr-2 h-4 w-4" />
                    Approve
                  </Button>
                  <Button
                    onClick={() => handleVerify(recycler.id, 'reject')}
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

export default RecyclersTab;

