/**
 * ==========================================
 * ADMIN DASHBOARD - DATA HOOK
 * ==========================================
 * Custom hook for managing admin dashboard data
 * ==========================================
 */

import { useState, useEffect, useCallback } from 'react';
import { adminAPI } from '@/services/api';
import { toast } from 'sonner';

export const useAdminData = (activeTab, userTypeFilter) => {
  const [users, setUsers] = useState([]);
  const [cityCouncilUsers, setCityCouncilUsers] = useState([]);
  const [pendingDrivers, setPendingDrivers] = useState([]);
  const [pendingRecyclers, setPendingRecyclers] = useState([]);
  const [loading, setLoading] = useState(false);

  const loadData = useCallback(async () => {
    setLoading(true);
    try {
      if (activeTab === "city-council-list" || activeTab === "all-users") {
        // Load all users or city council users
        const params = { per_page: 100 };
        
        if (activeTab === "city-council-list") {
          params.user_type = "city_council";
        } else if (userTypeFilter && userTypeFilter !== "all") {
          params.user_type = userTypeFilter;
        }
        // If userTypeFilter is "all" or undefined, don't include user_type param
        
        console.log("Loading users with params:", params);
        const response = await adminAPI.getUsers(params);
        console.log("Users response:", response);
        
        if (activeTab === "city-council-list") {
          setCityCouncilUsers(response.users || []);
        } else {
          setUsers(response.users || []);
        }
      } else if (activeTab === "overview") {
        // Load all data for overview
        const [driversRes, recyclersRes, allUsersRes, cityCouncilRes] = await Promise.all([
          adminAPI.getPendingDrivers(),
          adminAPI.getPendingRecyclers(),
          adminAPI.getUsers({ per_page: 100 }),
          adminAPI.getUsers({ user_type: "city_council", per_page: 100 })
        ]);
        
        setPendingDrivers(driversRes.drivers || []);
        setPendingRecyclers(recyclersRes.recyclers || []);
        setUsers(allUsersRes.users || []);
        setCityCouncilUsers(cityCouncilRes.users || []);
      } else {
        // Load pending drivers and recyclers for other tabs
        const [driversRes, recyclersRes] = await Promise.all([
          adminAPI.getPendingDrivers(),
          adminAPI.getPendingRecyclers()
        ]);
        
        setPendingDrivers(driversRes.drivers || []);
        setPendingRecyclers(recyclersRes.recyclers || []);
      }
    } catch (error) {
      console.error("Error loading data:", error);
      toast.error(error.message || "Failed to load data");
    } finally {
      setLoading(false);
    }
  }, [activeTab, userTypeFilter]);

  useEffect(() => {
    loadData();
  }, [loadData]);

  return {
    users,
    cityCouncilUsers,
    pendingDrivers,
    pendingRecyclers,
    loading,
    loadData,
    setUsers,
    setCityCouncilUsers,
    setPendingDrivers,
    setPendingRecyclers
  };
};

