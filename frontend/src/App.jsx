// App.jsx
import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Layout from "./components/Layout";
import Index from "./pages/Index";
import Contact from "./pages/Contact";
import NotFound from "./pages/NotFound";

// About pages
import Mission from "./pages/about/Mission";
import Story from "./pages/about/Story";
import Team from "./pages/about/Team";
import Impact from "./pages/about/Impact";

// Services pages
import Household from "./pages/services/Household";
import Recycler from "./pages/services/Recycler";
import Tracking from "./pages/services/Tracking";
import Reports from "./pages/services/Reports";

// Advertising pages
import Overview from "./pages/advertising/Overview";
import Households from "./pages/advertising/Households";
import RecyclerAds from "./pages/advertising/Recycler";
import Councils from "./pages/advertising/Councils";
import Sustainability from "./pages/advertising/Sustainability";

// Tools page
import Tools from "./pages/Tools";

// Authentication & Dashboard
import { AuthProvider } from "./contexts/AuthContext";
import { ThemeProvider } from "./contexts/ThemeContext";
import ProtectedRoute from "./components/auth/ProtectedRoute";
import Login from "./pages/auth/Login";
import RegisterHousehold from "./pages/auth/RegisterHousehold";
import RegisterRecycler from "./pages/auth/RegisterRecycler";
import RegisterDriver from "./pages/auth/RegisterDriver";
import VerifyOTP from "./pages/auth/VerifyOTP";
import DashboardRedirect from "./components/DashboardRedirect";
import HouseholdDashboard from "./pages/dashboard/household/HouseholdDashboard";
import RecyclerDashboard from "./pages/dashboard/recycler/RecyclerDashboard";
import CityCouncilDashboard from "./pages/dashboard/city-council/CityCouncilDashboard";
import DriverDashboard from "./pages/dashboard/driver/DriverDashboard";
import AdminDashboard from "./pages/dashboard/admin/AdminDashboard";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <ThemeProvider>
      <TooltipProvider>
        <Toaster />
        <Sonner />
        <BrowserRouter>
          <AuthProvider>
          <Routes>
            {/* Authentication Routes */}
                        <Route path="/auth/login" element={<Login />} />
                        <Route path="/auth/register/household" element={<RegisterHousehold />} />
                        <Route path="/auth/register/recycler" element={<RegisterRecycler />} />
                        <Route path="/auth/register/driver" element={<RegisterDriver />} />
                        <Route path="/auth/verify-otp" element={<VerifyOTP />} />
            
            {/* Protected Dashboard Routes */}
            <Route path="/dashboard" element={
              <ProtectedRoute allowedUserTypes={['household', 'recycler', 'city_council', 'driver', 'admin']}>
                <DashboardRedirect />
              </ProtectedRoute>
            } />
            
            <Route path="/dashboard/admin" element={
              <ProtectedRoute allowedUserTypes={['admin']}>
                <AdminDashboard />
              </ProtectedRoute>
            } />
            
            <Route path="/dashboard/household" element={
              <ProtectedRoute allowedUserTypes={['household']}>
                <HouseholdDashboard />
              </ProtectedRoute>
            } />
            
            <Route path="/dashboard/recycler" element={
              <ProtectedRoute allowedUserTypes={['recycler']}>
                <RecyclerDashboard />
              </ProtectedRoute>
            } />
            
            <Route path="/dashboard/city-council" element={
              <ProtectedRoute allowedUserTypes={['city_council']}>
                <CityCouncilDashboard />
              </ProtectedRoute>
            } />
            
            <Route path="/dashboard/driver" element={
              <ProtectedRoute allowedUserTypes={['driver']}>
                <DriverDashboard />
              </ProtectedRoute>
            } />
            
            {/* Public Routes with Layout */}
            <Route path="/" element={<Layout />}>
              <Route index element={<Index />} />
              
              {/* About Us Routes */}
              <Route path="about/mission" element={<Mission />} />
              <Route path="about/story" element={<Story />} />
              <Route path="about/team" element={<Team />} />
              <Route path="about/impact" element={<Impact />} />
              
              {/* Services Routes */}
              <Route path="services/household" element={<Household />} />
              <Route path="services/recycler" element={<Recycler />} />
              <Route path="services/tracking" element={<Tracking />} />
              <Route path="services/reports" element={<Reports />} />
              
              {/* Tools Route */}
              <Route path="tools" element={<Tools />} />
              
              {/* Advertising Routes */}
              <Route path="advertising/overview" element={<Overview />} />
              <Route path="advertising/households" element={<Households />} />
              <Route path="advertising/recycler" element={<RecyclerAds />} />
              <Route path="advertising/councils" element={<Councils />} />
              <Route path="advertising/impact" element={<Sustainability />} />
              
              {/* Contact Route */}
              <Route path="contact" element={<Contact />} />
              
              {/* 404 Route */}
              <Route path="*" element={<NotFound />} />
            </Route>
          </Routes>
          </AuthProvider>
        </BrowserRouter>
      </TooltipProvider>
    </ThemeProvider>
  </QueryClientProvider>
);

export default App;
