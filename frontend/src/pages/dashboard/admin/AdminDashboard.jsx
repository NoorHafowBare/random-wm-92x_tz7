/**
 * ==========================================
 * ADMIN DASHBOARD - MAIN COMPONENT
 * ==========================================
 * Main container for admin dashboard
 * Manages layout and tab routing
 * ==========================================
 */

import { useState } from "react";
import { useAuth } from "@/contexts/AuthContext";
import { useAdminData } from "./hooks/useAdminData";
import AdminSidebar from "./components/AdminSidebar";
import DarkModeToggle from "@/components/DarkModeToggle";
import OverviewTab from "./components/tabs/OverviewTab";
import CreateCityCouncilTab from "./components/tabs/CreateCityCouncilTab";
import CityCouncilListTab from "./components/tabs/CityCouncilListTab";
import AllUsersTab from "./components/tabs/AllUsersTab";
import DriversTab from "./components/tabs/DriversTab";
import RecyclersTab from "./components/tabs/RecyclersTab";

const AdminDashboard = () => {
  const { user, logout } = useAuth();
  const [activeTab, setActiveTab] = useState("overview");
  const [userTypeFilter, setUserTypeFilter] = useState("all");

  const {
    users,
    cityCouncilUsers,
    pendingDrivers,
    pendingRecyclers,
    loading,
    loadData
  } = useAdminData(activeTab, userTypeFilter);

  const handleLogout = async () => {
    await logout();
    window.location.href = "/auth/login";
  };

  const handleCityCouncilCreated = () => {
    if (activeTab === "city-council-list") {
      loadData();
    }
  };

  const renderTabContent = () => {
    switch (activeTab) {
      case "overview":
        return (
          <OverviewTab
            user={user}
            pendingDrivers={pendingDrivers}
            pendingRecyclers={pendingRecyclers}
            cityCouncilUsers={cityCouncilUsers}
            users={users}
          />
        );
      case "city-council":
        return <CreateCityCouncilTab onSuccess={handleCityCouncilCreated} />;
      case "city-council-list":
        return (
          <CityCouncilListTab
            cityCouncilUsers={cityCouncilUsers}
            loading={loading}
            onRefresh={loadData}
          />
        );
      case "all-users":
        return (
          <AllUsersTab
            users={users}
            loading={loading}
            onRefresh={loadData}
            userTypeFilter={userTypeFilter}
            setUserTypeFilter={setUserTypeFilter}
          />
        );
      case "drivers":
        return (
          <DriversTab
            pendingDrivers={pendingDrivers}
            loading={loading}
            onRefresh={loadData}
          />
        );
      case "recyclers":
        return (
          <RecyclersTab
            pendingRecyclers={pendingRecyclers}
            loading={loading}
            onRefresh={loadData}
          />
        );
      default:
        return <OverviewTab user={user} pendingDrivers={pendingDrivers} pendingRecyclers={pendingRecyclers} cityCouncilUsers={cityCouncilUsers} users={users} />;
    }
  };

  return (
    <div className="min-h-screen bg-secondary flex">
      <AdminSidebar
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        user={user}
        onLogout={handleLogout}
        cityCouncilCount={cityCouncilUsers.length}
        driversCount={pendingDrivers.length}
        recyclersCount={pendingRecyclers.length}
      />

      <div className="flex-1 flex flex-col">
        <div className="p-4 flex justify-end">
          <DarkModeToggle />
        </div>
        <div className="flex-1 p-8 bg-secondary">
          {renderTabContent()}
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;

