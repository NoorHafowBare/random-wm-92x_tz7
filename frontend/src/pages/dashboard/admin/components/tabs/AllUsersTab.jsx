/**
 * ==========================================
 * ADMIN DASHBOARD - ALL USERS TAB
 * ==========================================
 * List and manage all users in the system
 * ==========================================
 */

import { useState, useMemo } from "react";
import { Search, Edit, Trash2, CheckCircle, XCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { adminAPI } from "@/services/api";
import { toast } from "sonner";

const AllUsersTab = ({ users, loading, onRefresh, userTypeFilter, setUserTypeFilter }) => {
  const [searchTerm, setSearchTerm] = useState("");
  
  // Use passed filter or default to "all"
  const currentFilter = userTypeFilter || "all";

  const filteredUsers = useMemo(() => {
    return users.filter(u => 
      u.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
      u.full_name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      (u.company_name && u.company_name.toLowerCase().includes(searchTerm.toLowerCase()))
    );
  }, [users, searchTerm]);

  const filteredByType = useMemo(() => {
    return currentFilter === "all" 
      ? filteredUsers 
      : filteredUsers.filter(u => u.user_type === currentFilter);
  }, [filteredUsers, currentFilter]);
  
  const handleFilterChange = (newFilter) => {
    if (setUserTypeFilter) {
      setUserTypeFilter(newFilter);
    }
  };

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
        <h2 className="text-2xl font-bold">All Users</h2>
        <Button onClick={onRefresh} variant="outline" size="sm">
          Refresh
        </Button>
      </div>

      <div className="flex gap-4">
        <div className="flex-1 relative">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
          <Input
            placeholder="Search by email, name, or company..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="pl-10"
          />
        </div>
        <select
          value={currentFilter}
          onChange={(e) => handleFilterChange(e.target.value)}
          className="px-4 py-2 border border-gray-300 rounded-md"
        >
          <option value="all">All Types</option>
          <option value="household">Household</option>
          <option value="recycler">Recycler</option>
          <option value="driver">Driver</option>
          <option value="city_council">City Council</option>
          <option value="admin">Admin</option>
        </select>
      </div>

      {loading ? (
        <p className="text-gray-500">Loading...</p>
      ) : filteredByType.length === 0 ? (
        <p className="text-gray-500">No users found</p>
      ) : (
        <div className="space-y-4">
          {filteredByType.map((userItem) => (
            <Card key={userItem.id}>
              <CardHeader>
                <div className="flex items-center justify-between">
                  <div>
                    <CardTitle>
                      {userItem.company_name || userItem.full_name}
                    </CardTitle>
                    <CardDescription>{userItem.email}</CardDescription>
                  </div>
                  <div className="flex gap-2 items-center">
                    <span className={`px-3 py-1 rounded-full text-sm ${
                      userItem.user_type === 'household' ? 'bg-blue-100 text-blue-800' :
                      userItem.user_type === 'recycler' ? 'bg-green-100 text-green-800' :
                      userItem.user_type === 'driver' ? 'bg-purple-100 text-purple-800' :
                      userItem.user_type === 'city_council' ? 'bg-yellow-100 text-yellow-800' :
                      'bg-red-100 text-red-800'
                    }`}>
                      {userItem.user_type}
                    </span>
                    <span className={`px-3 py-1 rounded-full text-sm ${
                      userItem.is_active 
                        ? "bg-green-100 text-green-800" 
                        : "bg-red-100 text-red-800"
                    }`}>
                      {userItem.is_active ? "Active" : "Inactive"}
                    </span>
                    {userItem.verification_status && (
                      <span className={`px-3 py-1 rounded-full text-sm ${
                        userItem.verification_status === 'approved' ? 'bg-green-100 text-green-800' :
                        userItem.verification_status === 'pending' ? 'bg-yellow-100 text-yellow-800' :
                        'bg-red-100 text-red-800'
                      }`}>
                        {userItem.verification_status}
                      </span>
                    )}
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-4">
                  <div>
                    <p className="text-sm text-gray-500">Phone</p>
                    <p className="font-medium">{userItem.phone || 'N/A'}</p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-500">Location</p>
                    <p className="font-medium">
                      {userItem.city ? `${userItem.city}, ${userItem.country}` : userItem.country || 'N/A'}
                    </p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-500">Created</p>
                    <p className="font-medium text-sm">
                      {new Date(userItem.created_at).toLocaleDateString()}
                    </p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-500">Last Login</p>
                    <p className="font-medium text-sm">
                      {userItem.last_login 
                        ? new Date(userItem.last_login).toLocaleDateString() 
                        : 'Never'}
                    </p>
                  </div>
                </div>
                {userItem.user_type === 'driver' && (
                  <div className="mt-4 p-3 bg-gray-50 rounded">
                    <p className="text-sm font-medium mb-2">Driver Details:</p>
                    <div className="grid grid-cols-2 gap-2 text-sm">
                      <p><span className="text-gray-500">Vehicle:</span> {userItem.vehicle_type || 'N/A'}</p>
                      <p><span className="text-gray-500">Registration:</span> {userItem.vehicle_registration || 'N/A'}</p>
                      <p><span className="text-gray-500">Area:</span> {userItem.operation_area || 'N/A'}</p>
                    </div>
                  </div>
                )}
                {userItem.user_type === 'recycler' && (
                  <div className="mt-4 p-3 bg-gray-50 rounded">
                    <p className="text-sm font-medium mb-2">Recycler Details:</p>
                    <div className="grid grid-cols-2 gap-2 text-sm">
                      <p><span className="text-gray-500">Company:</span> {userItem.company_name || 'N/A'}</p>
                      <p><span className="text-gray-500">Reg. Number:</span> {userItem.registration_number || 'N/A'}</p>
                      <p><span className="text-gray-500">Address:</span> {userItem.business_address || 'N/A'}</p>
                    </div>
                  </div>
                )}
                <div className="flex gap-2 mt-4">
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => handleActivate(userItem.id, userItem.is_active)}
                  >
                    {userItem.is_active ? (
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
                  {userItem.user_type !== 'admin' && (
                    <Button
                      variant="destructive"
                      size="sm"
                      onClick={() => handleDelete(userItem.id, userItem.full_name || userItem.company_name)}
                    >
                      <Trash2 className="h-4 w-4 mr-1" />
                      Delete
                    </Button>
                  )}
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
};

export default AllUsersTab;

