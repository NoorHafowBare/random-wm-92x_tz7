/**
 * ==========================================
 * ADMIN DASHBOARD - SIDEBAR
 * ==========================================
 * Sidebar navigation component for admin dashboard
 * ==========================================
 */

import { LogOut, Users, UserPlus, Clock, Shield } from "lucide-react";
import { Button } from "@/components/ui/button";
import DarkModeToggle from "@/components/DarkModeToggle";

const AdminSidebar = ({ 
  activeTab, 
  setActiveTab, 
  user, 
  onLogout,
  cityCouncilCount = 0,
  driversCount = 0,
  recyclersCount = 0
}) => {
  const menuItems = [
    { id: "overview", label: "Overview", icon: null },
    { id: "city-council", label: "Create City Council", icon: UserPlus },
    { id: "city-council-list", label: "City Council Users", icon: Shield, count: cityCouncilCount },
    { id: "all-users", label: "All Users", icon: Users },
    { id: "drivers", label: "Drivers", icon: Clock, count: driversCount },
    { id: "recyclers", label: "Recyclers", icon: Clock, count: recyclersCount },
  ];

  return (
    <div className="w-64 bg-primary border-r border-border flex flex-col">
      <div className="p-6 border-b border-border">
        <h1 className="text-2xl font-bold text-primary-foreground">Admin Panel</h1>
        <p className="text-sm text-muted-foreground mt-1">{user?.email}</p>
      </div>
      
      <nav className="flex-1 p-4 space-y-2">
        {menuItems.map((item) => {
          const Icon = item.icon;
          return (
            <button
              key={item.id}
              onClick={() => setActiveTab(item.id)}
              className={`w-full text-left px-4 py-2 rounded-lg transition-colors ${
                activeTab === item.id
                  ? "bg-secondary text-primary font-medium"
                  : "text-primary-foreground hover:bg-secondary/50"
              }`}
            >
              {Icon && <Icon className="inline mr-2 h-4 w-4" />}
              {item.label}
              {item.count !== undefined && ` (${item.count})`}
            </button>
          );
        })}
      </nav>
      
      <div className="p-4 border-t border-border space-y-2">
        <div className="flex items-center justify-center">
          <DarkModeToggle className="w-full" />
        </div>
        <Button
          onClick={onLogout}
          variant="outline"
          className="w-full bg-secondary text-primary hover:bg-secondary/80"
        >
          <LogOut className="mr-2 h-4 w-4" />
          Logout
        </Button>
      </div>
    </div>
  );
};

export default AdminSidebar;

