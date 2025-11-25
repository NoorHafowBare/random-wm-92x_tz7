/**
 * ==========================================
 * CITY COUNCIL DASHBOARD - SIDEBAR
 * ==========================================
 * Sidebar navigation for city council dashboard
 * ==========================================
 */

import { LogOut } from "lucide-react";
import { Button } from "@/components/ui/button";
import DarkModeToggle from "@/components/DarkModeToggle";

const CityCouncilSidebar = ({ onLogout }) => {
  return (
    <div className="w-64 bg-primary border-r border-border flex flex-col">
      <div className="p-6 border-b border-border">
        <h1 className="text-2xl font-bold text-primary-foreground">City Council Dashboard</h1>
        <p className="text-sm text-muted-foreground mt-1">Waste2Wealth</p>
      </div>
      
      <nav className="flex-1 p-4">
        <div className="p-4 rounded-lg bg-secondary text-primary font-medium">
          Dashboard
        </div>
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

export default CityCouncilSidebar;

