
import { Routes, Route, Navigate } from "react-router-dom";

import Layout from "../components/layout/Layout";

// Dashboard
import Dashboard from "../modules/dashboard/Dashboard";

// User Management
import Users from "../modules/users/Users";
import AddUser from "../modules/users/AddUser";
import EditUser from "../modules/users/EditUser";
import UserDetails from "../modules/users/UserDetails";

// Role Management
import Roles from "../modules/roles/Roles";
import AddRole from "../modules/roles/AddRole";
import EditRole from "../modules/roles/EditRole";

// Permission Management
import Permissions from "../modules/permissions/Permissions";
import AddPermission from "../modules/permissions/AddPermission";
import EditPermission from "../modules/permissions/EditPermission";
import RolePermissions from "../modules/permissions/RolePermissions";

// Project Management
import Projects from "../modules/projects/Projects";
import AddProject from "../modules/projects/AddProject";
import ProjectDetails from "../modules/projects/ProjectDetails";
import EditProject from "../modules/projects/EditProject";

// Site Management
import Sites from "../modules/sites/Sites";
import AddSite from "../modules/sites/AddSite";
import SiteDetails from "../modules/sites/SiteDetails";
import EditSite from "../modules/sites/EditSite";

// Customer Management
import Customers from "../modules/customers/Customers";
import AddCustomer from "../modules/customers/AddCustomer";
import EditCustomer from "../modules/customers/EditCustomer";
import CustomerDetails from "../modules/customers/CustomerDetails";

// Vendor Management
import Vendors from "../modules/vendors/Vendors";
import AddVendor from "../modules/vendors/AddVendor";
import VendorDetails from "../modules/vendors/VendorDetails";
import EditVendor from "../modules/vendors/EditVendor";

// Worker Management
import Workers from "../modules/workers/Workers";
import AddWorker from "../modules/workers/AddWorker";
import WorkerDetails from "../modules/workers/WorkerDetails";
import EditWorker from "../modules/workers/EditWorker";

// Material Management
import Materials from "../modules/materials/Materials";
import AddMaterial from "../modules/materials/AddMaterial";
import MaterialDetails from "../modules/materials/MaterialDetails";
import EditMaterial from "../modules/materials/EditMaterial";

// Payment Management
import Payments from "../modules/payments/Payments";
import AddPayment from "../modules/payments/AddPayment";
import PaymentDetails from "../modules/payments/PaymentDetails";
import EditPayment from "../modules/payments/EditPayment";

// Reports & Analytics
import Reports from "../modules/reports/Reports";
import GenerateReport from "../modules/reports/GenerateReport";

// Activity Logs
import ActivityLogs from "../modules/activity-logs/ActivityLogs";
import ActivityLogDetails from "../modules/activity-logs/ActivityLogDetails";

// Authentication
import Login from "../auth/Login";

// Protects Dashboard and module routes
function ProtectedRoute({ children }: { children: React.ReactNode }) {
  const accessToken = sessionStorage.getItem("accessToken");

  return accessToken ? (
    <>{children}</>
  ) : (
    <Navigate to="/login" replace />
  );
}

// Prevents logged-in users from opening Login
function PublicRoute({ children }: { children: React.ReactNode }) {
  const accessToken = sessionStorage.getItem("accessToken");

  return accessToken ? (
    <Navigate to="/" replace />
  ) : (
    <>{children}</>
  );
}

function AppRoutes() {
  return (
    <Routes>
      {/* Public Login Route */}
      <Route
        path="/login"
        element={
          <PublicRoute>
            <Login />
          </PublicRoute>
        }
      />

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

        {/* User Management */}
        <Route path="users" element={<Users />} />
        <Route path="users/add" element={<AddUser />} />
        <Route path="users/view/:id" element={<UserDetails />} />
        <Route path="users/edit/:id" element={<EditUser />} />

        {/* Role Management */}
        <Route path="roles" element={<Roles />} />
        <Route path="roles/add" element={<AddRole />} />
        <Route path="roles/edit/:id" element={<EditRole />} />

        {/* Permission Management */}
        <Route path="permissions" element={<Permissions />} />
        <Route path="permissions/add" element={<AddPermission />} />
        <Route path="permissions/edit/:id" element={<EditPermission />} />
        <Route path="role-permissions" element={<RolePermissions />} />

        {/* Project Management */}
        <Route path="projects" element={<Projects />} />
        <Route path="projects/add" element={<AddProject />} />
        <Route path="projects/view/:id" element={<ProjectDetails />} />
        <Route path="projects/edit/:id" element={<EditProject />} />

        {/* Site Management */}
        <Route path="sites" element={<Sites />} />
        <Route path="sites/add" element={<AddSite />} />
        <Route path="sites/view/:id" element={<SiteDetails />} />
        <Route path="sites/edit/:id" element={<EditSite />} />

        {/* Customer Management */}
        <Route path="customers" element={<Customers />} />
        <Route path="customers/add" element={<AddCustomer />} />
        <Route path="customers/view/:id" element={<CustomerDetails />} />
        <Route path="customers/edit/:id" element={<EditCustomer />} />

        {/* Vendor Management */}
        <Route path="vendors" element={<Vendors />} />
        <Route path="vendors/add" element={<AddVendor />} />
        <Route path="vendors/view/:id" element={<VendorDetails />} />
        <Route path="vendors/edit/:id" element={<EditVendor />} />

        {/* Worker Management */}
        <Route path="workers" element={<Workers />} />
        <Route path="workers/add" element={<AddWorker />} />
        <Route path="workers/view/:id" element={<WorkerDetails />} />
        <Route path="workers/edit/:id" element={<EditWorker />} />

        {/* Material Management */}
        <Route path="materials" element={<Materials />} />
        <Route path="materials/add" element={<AddMaterial />} />
        <Route path="materials/view/:id" element={<MaterialDetails />} />
        <Route path="materials/edit/:id" element={<EditMaterial />} />

        {/* Payment Management */}
        <Route path="payments" element={<Payments />} />
        <Route path="payments/add" element={<AddPayment />} />
        <Route path="payments/view/:id" element={<PaymentDetails />} />
        <Route path="payments/edit/:id" element={<EditPayment />} />

        {/* Reports & Analytics */}
        <Route path="reports" element={<Reports />} />
        <Route path="reports/generate" element={<GenerateReport />} />

        {/* Activity Logs */}
        <Route path="activity-logs" element={<ActivityLogs />} />
        <Route
          path="activity-logs/details"
          element={<ActivityLogDetails />}
        />
      </Route>

      {/* Unknown routes */}
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}

export default AppRoutes;
