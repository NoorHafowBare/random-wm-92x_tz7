/**
 * ==========================================
 * ADMIN DASHBOARD - CITY COUNCIL LIST TAB
 * ==========================================
 * List and manage all city council users
 * ==========================================
 */

import { useState, useMemo } from "react";
import { Search, Edit, Trash2, CheckCircle, XCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { adminAPI } from "@/services/api";
import { toast } from "sonner";

const CityCouncilListTab = ({ cityCouncilUsers, loading, onRefresh }) => {
  const [searchTerm, setSearchTerm] = useState("");

  const filteredUsers = useMemo(() => {
    return cityCouncilUsers.filter(u => 
      u.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
      u.full_name.toLowerCase().includes(searchTerm.toLowerCase())
    );
  }, [cityCouncilUsers, searchTerm]);

  const handleDelete = async (userId, userName) => {
    if (!confirm(`Are you sure you want to delete ${userName}? This action cannot be undone.`)) {
      return;
    }

    try {
      await adminAPI.deleteUser(userId);
      toast.success('User deleted successfully');
      onRefresh();
    } catch (error) {
      toast.error(error.message || 'Failed to delete user');
    }
  };

  const handleActivate = async (userId, isActive) => {
    try {
      const action = isActive ? 'deactivate' : 'activate';
      await adminAPI.activateUser(userId, action);
      toast.success(`User ${action}d successfully`);
      onRefresh();
    } catch (error) {
      toast.error(error.message || `Failed to ${isActive ? 'deactivate' : 'activate'} user`);
    }
  };

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-bold">City Council Users</h2>
        <Button onClick={onRefresh} variant="outline" size="sm">
          Refresh
        </Button>
      </div>

      <div className="flex gap-4">
        <div className="flex-1 relative">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
          <Input
            placeholder="Search by email or name..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="pl-10"
          />
        </div>
      </div>

      {loading ? (
        <p className="text-gray-500">Loading...</p>
      ) : filteredUsers.length === 0 ? (
        <p className="text-gray-500">No city council users found</p>
      ) : (
        <div className="space-y-4">
          {filteredUsers.map((councilUser) => (
            <Card key={councilUser.id}>
              <CardHeader>
                <div className="flex items-center justify-between">
                  <div>
                    <CardTitle>{councilUser.full_name}</CardTitle>
                    <CardDescription>{councilUser.email}</CardDescription>
                  </div>
                  <div className="flex gap-2">
                    <span className={`px-3 py-1 rounded-full text-sm ${
                      councilUser.is_active 
                        ? "bg-green-100 text-green-800" 
                        : "bg-red-100 text-red-800"
                    }`}>
                      {councilUser.is_active ? "Active" : "Inactive"}
                    </span>
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-4">
                  <div>
                    <p className="text-sm text-gray-500">Phone</p>
                    <p className="font-medium">{councilUser.phone}</p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-500">Country</p>
                    <p className="font-medium">{councilUser.country}</p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-500">City</p>
                    <p className="font-medium">{councilUser.city}</p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-500">Created</p>
                    <p className="font-medium text-sm">
                      {new Date(councilUser.created_at).toLocaleDateString()}
                    </p>
                  </div>
                </div>
                <div className="flex gap-2 mt-4">
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => handleActivate(councilUser.id, councilUser.is_active)}
                  >
                    {councilUser.is_active ? (
                      <>
                        <XCircle className="h-4 w-4 mr-1" />
                        Deactivate
                      </>
                    ) : (
                      <>
                        <CheckCircle className="h-4 w-4 mr-1" />
                        Activate
                      </>
                    )}
                  </Button>
                  <Button
                    variant="destructive"
                    size="sm"
                    onClick={() => handleDelete(councilUser.id, councilUser.full_name)}
                  >
                    <Trash2 className="h-4 w-4 mr-1" />
                    Delete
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

export default CityCouncilListTab;

