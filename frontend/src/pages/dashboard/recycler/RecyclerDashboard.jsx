/**
 * ==========================================
 * RECYCLER DASHBOARD - MAIN COMPONENT
 * ==========================================
 * Main container for recycler dashboard
 * ==========================================
 */

import { useState } from "react";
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
import RecyclerSidebar from "./components/RecyclerSidebar";
import VerificationStatus from "./components/VerificationStatus";
import RecyclerProfile from "@/components/profile/RecyclerProfile";

const RecyclerDashboard = () => {
  const { user, logout } = useAuth();
  const [showProfile, setShowProfile] = useState(false);

  const handleLogout = async () => {
    await logout();
    window.location.href = "/auth/login";
  };

  if (showProfile) {
    return (
      <div className="min-h-screen bg-secondary">
        <div className="bg-card border-b border-border p-4">
          <Button variant="ghost" onClick={() => setShowProfile(false)} className="text-primary">
            ← Back to Dashboard
          </Button>
        </div>
        <RecyclerProfile onClose={() => setShowProfile(false)} />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-secondary flex">
      <RecyclerSidebar onLogout={handleLogout} />

      <div className="flex-1 flex flex-col">
        <header className="bg-card border-b border-border px-6 py-4">
          <div className="flex items-center justify-between">
            <h2 className="text-xl font-semibold text-primary">
              Welcome, {user?.company_name || user?.full_name || user?.email}
            </h2>
            <div className="flex items-center space-x-2">
              <DarkModeToggle />
              <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="ghost" className="relative h-10 w-10 rounded-full">
                  <Avatar>
                    <AvatarFallback>
                      {user?.company_name?.charAt(0)?.toUpperCase() || user?.full_name?.charAt(0)?.toUpperCase() || user?.email?.charAt(0)?.toUpperCase() || 'R'}
                    </AvatarFallback>
                  </Avatar>
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end">
                <DropdownMenuItem onClick={() => setShowProfile(true)}>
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
          <div className="max-w-4xl mx-auto space-y-6">
            <VerificationStatus 
              status={user?.verification_status || 'pending'} 
              notes={user?.verification_notes}
            />

            {user?.verification_status === 'pending' && (
              <div className="bg-card rounded-lg shadow-lg p-6 border border-border">
                <h3 className="text-xl font-bold text-primary mb-4">Complete Your Profile</h3>
                <p className="text-muted-foreground mb-4">
                  To get verified, please complete your profile with company information and upload required documents.
                </p>
                <Button onClick={() => setShowProfile(true)} className="bg-primary text-primary-foreground hover:bg-primary/90">
                  Complete Profile
                </Button>
              </div>
            )}

            <div className="bg-card rounded-lg shadow-lg p-8 border border-border">
              <h1 className="text-3xl font-bold text-primary mb-4">
                Welcome to Recycler Dashboard
              </h1>
              <p className="text-muted-foreground text-lg">
                Email: <span className="font-semibold text-primary">{user?.email}</span>
              </p>
              {user?.company_name && (
                <p className="text-muted-foreground text-lg mt-2">
                  Company: <span className="font-semibold text-primary">{user.company_name}</span>
                </p>
              )}
              {user?.verification_status === 'approved' && (
                <div className="mt-4 p-4 bg-secondary border border-border rounded-lg">
                  <p className="text-primary font-medium">
                    ✓ Your account is verified. You can now receive waste deliveries.
                  </p>
                </div>
              )}
            </div>
          </div>
        </main>
      </div>
    </div>
  );
};

export default RecyclerDashboard;

