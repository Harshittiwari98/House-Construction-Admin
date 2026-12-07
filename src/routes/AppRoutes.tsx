

import { Routes, Route, Navigate } from "react-router-dom";

import Layout from "../components/Layout";

import Dashboard from "../pages/Dashboard";
import Users from "../pages/Users";
import Roles from "../pages/Roles";
import Permissions from "../pages/Permissions";
import Projects from "../pages/Projects";
import Sites from "../pages/Sites";
import Customers from "../pages/Customers";
import Vendors from "../pages/Vendors";
import Workers from "../pages/Workers";
import Materials from "../pages/Materials";
import Payments from "../pages/Payments";
import Reports from "../pages/Reports";
import ActivityLogs from "../pages/ActivityLogs";

import AddUser from "../pages/AddUser";
import AddRole from "../pages/AddRole";
import AddProject from "../pages/AddProject";
import AddCustomer from "../pages/AddCustomer";
import AddPermission from "../pages/AddPermission";
import AddSite from "../pages/AddSite";
import AddVendor from "../pages/AddVendor";
import AddWorker from "../pages/AddWorker";
import AddMaterial from "../pages/AddMaterial";
import AddPayment from "../pages/AddPayment";

import GenerateReport from "../pages/GenerateReport";
import ActivityLogDetails from "../pages/ActivityLogDetails";
import Login from "../pages/Login";

function ProtectedRoute({ children }: { children: React.ReactNode }) {
  const isLoggedIn = sessionStorage.getItem("isLoggedIn") === "true";

  return isLoggedIn ? (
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

        <Route path="users" element={<Users />} />
        <Route path="roles" element={<Roles />} />
        <Route path="permissions" element={<Permissions />} />
        <Route path="projects" element={<Projects />} />
        <Route path="sites" element={<Sites />} />
        <Route path="customers" element={<Customers />} />
        <Route path="vendors" element={<Vendors />} />
        <Route path="workers" element={<Workers />} />
        <Route path="materials" element={<Materials />} />
        <Route path="payments" element={<Payments />} />
        <Route path="reports" element={<Reports />} />
        <Route path="activity-logs" element={<ActivityLogs />} />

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
