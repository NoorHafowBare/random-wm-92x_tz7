/**
 * ==========================================
 * ADMIN DASHBOARD - OVERVIEW TAB
 * ==========================================
 * Overview tab showing dashboard statistics
 * ==========================================
 */

import { Clock, Shield, Users } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

const OverviewTab = ({ user, pendingDrivers, pendingRecyclers, cityCouncilUsers, users = [] }) => {
  return (
    <div className="space-y-6">
      <h2 className="text-3xl font-bold text-primary">Welcome, {user?.email}</h2>
      <p className="text-muted-foreground">Admin Dashboard - Waste2Wealth</p>
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <Card className="bg-card border-border">
          <CardHeader>
            <CardTitle className="flex items-center text-primary">
              <Clock className="mr-2 h-5 w-5 text-primary" />
              Pending Drivers
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-3xl font-bold text-primary">{pendingDrivers.length}</p>
          </CardContent>
        </Card>
        
        <Card className="bg-card border-border">
          <CardHeader>
            <CardTitle className="flex items-center text-primary">
              <Clock className="mr-2 h-5 w-5 text-primary" />
              Pending Recyclers
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-3xl font-bold text-primary">{pendingRecyclers.length}</p>
          </CardContent>
        </Card>

        <Card className="bg-card border-border">
          <CardHeader>
            <CardTitle className="flex items-center text-primary">
              <Shield className="mr-2 h-5 w-5 text-primary" />
              City Council Users
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-3xl font-bold text-primary">{cityCouncilUsers.length}</p>
          </CardContent>
        </Card>

        <Card className="bg-card border-border">
          <CardHeader>
            <CardTitle className="flex items-center text-primary">
              <Users className="mr-2 h-5 w-5 text-primary" />
              Total Users
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-3xl font-bold text-primary">{users.length}</p>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default OverviewTab;

