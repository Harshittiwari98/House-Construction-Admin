


import { Routes, Route, Navigate } from "react-router-dom";

import Layout from "../components/layout/Layout";

// Dashboard
import Dashboard from "../modules/dashboard/Dashboard";

// User Management
import Users from "../modules/users/Users";
import AddUser from "../modules/users/AddUser";

// Role Management
import Roles from "../modules/roles/Roles";
import AddRole from "../modules/roles/AddRole";

// Permission Management
import Permissions from "../modules/permissions/Permissions";
import AddPermission from "../modules/permissions/AddPermission";

// Project Management
import Projects from "../modules/projects/Projects";
import AddProject from "../modules/projects/AddProject";

// Site Management
import Sites from "../modules/sites/Sites";
import AddSite from "../modules/sites/AddSite";

// Customer Management
import Customers from "../modules/customers/Customers";
import AddCustomer from "../modules/customers/AddCustomer";

// Vendor Management
import Vendors from "../modules/vendors/Vendors";
import AddVendor from "../modules/vendors/AddVendor";

// Worker Management
import Workers from "../modules/workers/Workers";
import AddWorker from "../modules/workers/AddWorker";

// Material Management
import Materials from "../modules/materials/Materials";
import AddMaterial from "../modules/materials/AddMaterial";

// Payment Management
import Payments from "../modules/payments/Payments";
import AddPayment from "../modules/payments/AddPayment";

// Reports & Analytics
import Reports from "../modules/reports/Reports";
import GenerateReport from "../modules/reports/GenerateReport";

// Activity Logs
import ActivityLogs from "../modules/activity-logs/ActivityLogs";
import ActivityLogDetails from "../modules/activity-logs/ActivityLogDetails";

import EditUser from "../modules/users/EditUser";

import EditRole from "../modules/roles/EditRole";

import EditPermission from "../modules/permissions/EditPermission";

import RolePermissions from "../modules/permissions/RolePermissions";

import EditCustomer from "../modules/customers/EditCustomer";

import CustomerDetails from "../modules/customers/CustomerDetails";

import ProjectDetails from "../modules/projects/ProjectDetails";

import EditProject from "../modules/projects/EditProject";

import SiteDetails from "../modules/sites/SiteDetails";

import EditSite from "../modules/sites/EditSite";

import UserDetails from "../modules/users/UserDetails";
// Authentication
import Login from "../auth/Login";

import VendorDetails from "../modules/vendors/VendorDetails";

import EditVendor from "../modules/vendors/EditVendor";

import WorkerDetails from "../modules/workers/WorkerDetails";

import EditWorker from "../modules/workers/EditWorker";

import MaterialDetails from "../modules/materials/MaterialDetails";

import EditMaterial from "../modules/materials/EditMaterial";

import PaymentDetails from "../modules/payments/PaymentDetails";

import EditPayment from "../modules/payments/EditPayment";

function ProtectedRoute({ children }: { children: React.ReactNode }) {
  const accessToken = sessionStorage.getItem("accessToken");

  return accessToken ? (
    <>{children}</>
  ) : (
    <Navigate to="/login" replace />
  );
}

function AppRoutes() {
  return (
    <Routes>
      {/* Public Login Route */}
      <Route path="/login" element={<Login />} />

      {/* Protected Dashboard and Module Routes */}
      <Route
        path="/"
        element={
          <ProtectedRoute>
            <Layout />
          </ProtectedRoute>
        }
      >
        <Route index element={<Dashboard />} />

        {/* Module Pages */}
        <Route path="users" element={<Users />} />
        <Route path="users/view/:id" element={<UserDetails />} />
        
        <Route path="roles" element={<Roles />} />
        <Route path="roles/edit/:id" element={<EditRole />} />
        <Route path="permissions" element={<Permissions />} />
        <Route path="role-permissions" element={<RolePermissions />} />
        <Route path="permissions/edit/:id" element={<EditPermission />} />
        <Route path="projects" element={<Projects />} />
        <Route path="projects/view/:id" element={<ProjectDetails />} />
        <Route path="projects/edit/:id" element={<EditProject />} />
        <Route path="sites" element={<Sites />} />
        <Route path="sites/view/:id" element={<SiteDetails />} />
        <Route path="sites/edit/:id" element={<EditSite />} />
        <Route path="customers" element={<Customers />} />
        <Route path="customers/edit/:id" element={<EditCustomer />} />
        <Route path="customers/view/:id" element={<CustomerDetails />} />
        
        <Route path="vendors" element={<Vendors />} />
        <Route path="vendors/view/:id" element={<VendorDetails />} />
        <Route path="vendors/edit/:id" element={<EditVendor />} />

        <Route path="workers" element={<Workers />} />
        <Route path="workers/view/:id" element={<WorkerDetails />} />
        <Route path="workers/edit/:id" element={<EditWorker />} />


        <Route path="materials" element={<Materials />} />
        <Route path="materials/view/:id" element={<MaterialDetails />} />
        <Route path="materials/edit/:id" element={<EditMaterial />} />

        <Route path="payments" element={<Payments />} />
        <Route path="payments/view/:id" element={<PaymentDetails />} />
        <Route path="payments/edit/:id" element={<EditPayment />} />

        <Route path="reports" element={<Reports />} />
        <Route path="activity-logs" element={<ActivityLogs />} />
        <Route path="users/edit/:id" element={<EditUser />} />

        {/* Add Pages */}
        <Route path="users/add" element={<AddUser />} />
        <Route path="roles/add" element={<AddRole />} />
        <Route path="projects/add" element={<AddProject />} />
        <Route path="customers/add" element={<AddCustomer />} />
        <Route path="permissions/add" element={<AddPermission />} />
        <Route path="sites/add" element={<AddSite />} />
        <Route path="vendors/add" element={<AddVendor />} />
        <Route path="workers/add" element={<AddWorker />} />
        <Route path="materials/add" element={<AddMaterial />} />
        <Route path="payments/add" element={<AddPayment />} />

        {/* Other Inner Pages */}
        <Route path="reports/generate" element={<GenerateReport />} />
        <Route
          path="activity-logs/details"
          element={<ActivityLogDetails />}
        />
      </Route>
    </Routes>
  );
}

export default AppRoutes;
