/**
 * ==========================================
 * CITY COUNCIL DASHBOARD - MAIN COMPONENT
 * ==========================================
 * Main container for city council dashboard
 * ==========================================
 */

import { useAuth } from "@/contexts/AuthContext";
import { LogOut, User } from "lucide-react";
import { Button } from "@/components/ui/button";
import DarkModeToggle from "@/components/DarkModeToggle";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import CityCouncilSidebar from "./components/CityCouncilSidebar";

const CityCouncilDashboard = () => {
  const { user, logout } = useAuth();

  const handleLogout = async () => {
    await logout();
    window.location.href = "/auth/login";
  };

  return (
    <div className="min-h-screen bg-secondary flex">
      <CityCouncilSidebar onLogout={handleLogout} />

      <div className="flex-1 flex flex-col">
        <header className="bg-card border-b border-border px-6 py-4">
          <div className="flex items-center justify-between">
            <h2 className="text-xl font-semibold text-primary">Welcome, {user?.full_name || user?.email}</h2>
            <div className="flex items-center space-x-2">
              <DarkModeToggle />
              <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="ghost" className="relative h-10 w-10 rounded-full">
                  <Avatar>
                    <AvatarFallback>
                      {user?.full_name?.charAt(0)?.toUpperCase() || user?.email?.charAt(0)?.toUpperCase() || 'C'}
                    </AvatarFallback>
                  </Avatar>
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end">
                <DropdownMenuItem>
                  <User className="mr-2 h-4 w-4" />
                  View Profile
                </DropdownMenuItem>
                <DropdownMenuItem onClick={handleLogout}>
                  <LogOut className="mr-2 h-4 w-4" />
                  Logout
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
            </div>
          </div>
        </header>

        <main className="flex-1 p-8 bg-secondary">
          <div className="max-w-4xl mx-auto">
            <div className="bg-card rounded-lg shadow-lg p-8 border border-border">
              <h1 className="text-3xl font-bold text-primary mb-4">
                Welcome to City Council Dashboard
              </h1>
              <p className="text-muted-foreground text-lg">
                Welcome, <span className="font-semibold text-primary">{user?.email}</span>
              </p>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
};

export default CityCouncilDashboard;

