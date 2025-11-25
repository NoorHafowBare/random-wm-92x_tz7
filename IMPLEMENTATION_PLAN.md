# Implementation Plan - Multi-Role System with Verification

## Overview
Implementing admin role, driver/recycler self-registration with verification, and custom dashboard designs.

---

## Phase 1: Admin Role & Dashboard ✅

### Backend Changes:
1. ✅ Add ADMIN to UserRole enum
2. ✅ Remove email uniqueness constraint (allow same email for different roles)
3. ✅ Add admin fields to User model (if needed)
4. ✅ Create admin login endpoint
5. ✅ Create admin API endpoints:
   - Create CITY_COUNCIL users
   - View all users
   - Approve/reject driver verification
   - Approve/reject recycler verification

### Frontend Changes:
1. ✅ Create AdminDashboard component with sidebar
2. ✅ Add admin login route
3. ✅ Create admin user management UI
4. ✅ Add logout button to all dashboards

---

## Phase 2: Driver Self-Registration & Verification ✅

### Backend Changes:
1. ✅ Update driver registration (self-service)
2. ✅ Add driver verification fields:
   - vehicle_type (required)
   - vehicle_registration (required)
   - operation_area/zone (required)
   - driving_license_doc (file)
   - vehicle_registration_doc (file)
   - vehicle_insurance_doc (file)
   - photo_id_doc (file)
   - profile_photo (optional)
   - verification_status (pending/approved/rejected)
   - verification_notes
3. ✅ Add driver profile update endpoint
4. ✅ Add admin driver verification endpoints

### Frontend Changes:
1. ✅ Update driver registration form
2. ✅ Create driver profile page (accessible via avatar)
3. ✅ Add document upload functionality
4. ✅ Show verification status in dashboard

---

## Phase 3: Recycler Self-Registration & Verification ✅

### Backend Changes:
1. ✅ Update recycler registration (self-service)
2. ✅ Add recycler verification fields:
   - company_name (required)
   - registration_number (required)
   - address/location (required)
   - waste_types_accepted (JSON array)
   - business_registration_doc (file)
   - tax_compliance_doc (file)
   - environmental_permits_doc (optional)
   - verification_status (pending/approved/rejected)
   - verification_notes
3. ✅ Add recycler profile update endpoint
4. ✅ Add admin recycler verification endpoints

### Frontend Changes:
1. ✅ Update recycler registration form
2. ✅ Create recycler profile page (accessible via avatar)
3. ✅ Add document upload functionality
4. ✅ Show verification status in dashboard

---

## Phase 4: Custom Dashboard Design ✅

### Design Requirements:
1. ✅ Custom login page design
2. ✅ All dashboards with:
   - Left sidebar navigation
   - Top header with avatar/profile icon
   - Logout button
   - Custom color scheme
3. ✅ Profile dropdown menu (avatar click)
4. ✅ Responsive design

---

## Database Schema Updates

### User Model Additions:
- `verification_status` (Enum: pending, approved, rejected)
- `verification_notes` (Text)
- `vehicle_type` (String) - Driver only
- `vehicle_registration` (String) - Driver only
- `operation_area` (String) - Driver only
- `company_name` (String) - Recycler only
- `registration_number` (String) - Recycler only
- `waste_types_accepted` (Text/JSON) - Recycler only
- Document fields (file paths/URLs)

---

## API Endpoints Needed

### Admin:
- `POST /api/v1/admin/create-city-council` - Create city council user
- `GET /api/v1/admin/users` - List all users
- `POST /api/v1/admin/drivers/{id}/verify` - Approve/reject driver
- `POST /api/v1/admin/recyclers/{id}/verify` - Approve/reject recycler

### Driver:
- `PUT /api/v1/users/me/profile` - Update driver profile with documents
- `GET /api/v1/users/me/profile` - Get driver profile

### Recycler:
- `PUT /api/v1/users/me/profile` - Update recycler profile with documents
- `GET /api/v1/users/me/profile` - Get recycler profile

---

## File Structure

```
backend/
  models.py (updated with new fields)
  api/
    auth.py (admin login)
    users.py (profile updates)
    admin.py (new - admin endpoints)

frontend/
  src/
    pages/
      auth/
        Login.jsx (updated)
      dashboard/
        AdminDashboard.jsx (new)
        DriverDashboard.jsx (updated)
        RecyclerDashboard.jsx (updated)
    components/
      profile/
        DriverProfile.jsx (new)
        RecyclerProfile.jsx (new)
      dashboard/
        Sidebar.jsx (new)
        Header.jsx (new)
```

---

## Implementation Order:
1. Phase 1: Admin (Foundation)
2. Phase 2: Driver Verification
3. Phase 3: Recycler Verification  
4. Phase 4: Design Polish

