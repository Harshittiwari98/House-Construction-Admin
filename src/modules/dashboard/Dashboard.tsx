
import { useEffect, useState } from "react";

interface Project {
  id: number;
  project_name: string;
  project_location: string;
  project_budget: string;
  status: string;
  start_date: string;
  expected_completion_date: string;
  created_at: string;
}

interface User {
  id: number;
  username: string;
  name: string;
  role: string;
  is_active: boolean;
}

interface Worker {
  id: number;
  worker_name: string;
  designation: string;
  status: string;
}

interface Vendor {
  id: number;
  vendor_name: string;
  category: string;
  status: string;
}

interface Site {
  id: number;
  site_name: string;
  city: string;
  status: string;
}

interface Payment {
  id: number;
  amount: string;
  status: string;
  payment_date: string;
}

interface Activity {
  id: number;
  user: string | null;
  action: string;
  module: string;
  description: string;
  status: string;
  created_at: string;
}

interface DashboardData {
  projects: Project[];
  users: User[];
  workers: Worker[];
  vendors: Vendor[];
  sites: Site[];
  payments: Payment[];
  activities: Activity[];
}

function getList<T>(data: unknown): T[] {
  if (Array.isArray(data)) {
    return data as T[];
  }

  if (
    data &&
    typeof data === "object" &&
    "results" in data &&
    Array.isArray((data as { results: unknown }).results)
  ) {
    return (data as { results: T[] }).results;
  }

  return [];
}

async function fetchList<T>(
  endpoint: string,
  token: string
): Promise<T[]> {
  const response = await fetch(
    `http://127.0.0.1:8000${endpoint}`,
    {
      method: "GET",
      headers: {
        Authorization: `Bearer ${token}`,
        "Content-Type": "application/json",
      },
    }
  );

  if (!response.ok) {
    throw new Error(`Unable to fetch ${endpoint} (${response.status})`);
  }

  const data: unknown = await response.json();
  return getList<T>(data);
}

function formatDate(date: string) {
  if (!date) return "N/A";

  return new Date(date).toLocaleDateString("en-IN", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  });
}

function formatCurrency(amount: number) {
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(amount);
}

function getStatusClass(status: string) {
  switch (status?.toLowerCase()) {
    case "ongoing":
    case "active":
      return "ongoing";

    case "completed":
    case "paid":
    case "success":
      return "completed";

    case "pending":
    case "planning":
    case "on-hold":
      return "pending";

    default:
      return "pending";
  }
}

function Dashboard() {
  const [data, setData] = useState<DashboardData>({
    projects: [],
    users: [],
    workers: [],
    vendors: [],
    sites: [],
    payments: [],
    activities: [],
  });

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const storedUser = sessionStorage.getItem("user");

  let loggedInUser = {
    name: "Admin",
    role: "Administrator",
  };

  try {
    if (storedUser) {
      const user = JSON.parse(storedUser);

      loggedInUser = {
        name: user.name || user.username || "Admin",
        role: user.role || "Administrator",
      };
    }
  } catch {
    // Use default profile if stored user data is invalid.
  }

  useEffect(() => {
    let cancelled = false;

    const loadDashboard = async () => {
      try {
        setLoading(true);
        setError("");

        const token = sessionStorage.getItem("accessToken");

        if (!token) {
          throw new Error("Please log in to view the Dashboard.");
        }

        const [
          projects,
          users,
          workers,
          vendors,
          sites,
          payments,
          activities,
        ] = await Promise.all([
          fetchList<Project>("/api/projects/", token),
          fetchList<User>("/api/accounts/users/", token),
          fetchList<Worker>("/api/workers/", token),
          fetchList<Vendor>("/api/vendors/", token),
          fetchList<Site>("/api/sites/", token),
          fetchList<Payment>("/api/payments/", token),
          fetchList<Activity>("/api/activity-logs/", token),
        ]);

        if (!cancelled) {
          setData({
            projects,
            users,
            workers,
            vendors,
            sites,
            payments,
            activities,
          });
        }
      } catch (err) {
        if (!cancelled) {
          setError(
            err instanceof Error
              ? err.message
              : "Unable to load Dashboard data."
          );
        }
      } finally {
        if (!cancelled) {
          setLoading(false);
        }
      }
    };

    loadDashboard();

    return () => {
      cancelled = true;
    };
  }, []);

  // Payment calculations
  const receivedAmount = data.payments
    .filter((payment) => payment.status === "paid")
    .reduce(
      (total, payment) => total + Number(payment.amount || 0),
      0
    );

  const pendingAmount = data.payments
    .filter((payment) => payment.status === "pending")
    .reduce(
      (total, payment) => total + Number(payment.amount || 0),
      0
    );

  // User counts
  const activeUsers = data.users.filter(
    (user) => user.is_active === true
  ).length;

  const inactiveUsers = data.users.filter(
    (user) => user.is_active === false
  ).length;

  // Project counts
  // Active = planning + ongoing
  // Inactive = completed + on-hold
  const activeProjects = data.projects.filter((project) =>
    ["planning", "ongoing"].includes(project.status?.toLowerCase())
  ).length;

  const inactiveProjects = data.projects.filter((project) =>
    ["completed", "on-hold"].includes(project.status?.toLowerCase())
  ).length;

  // Worker counts
  const activeWorkers = data.workers.filter(
    (worker) => worker.status?.toLowerCase() === "active"
  ).length;

  const inactiveWorkers = data.workers.filter(
    (worker) => worker.status?.toLowerCase() === "inactive"
  ).length;

  // Vendor counts
  const activeVendors = data.vendors.filter(
    (vendor) => vendor.status?.toLowerCase() === "active"
  ).length;

  const inactiveVendors = data.vendors.filter(
    (vendor) => vendor.status?.toLowerCase() === "inactive"
  ).length;

  // Site counts
  const activeSites = data.sites.filter(
    (site) => site.status?.toLowerCase() === "active"
  ).length;

  const inactiveSites = data.sites.filter(
    (site) => site.status?.toLowerCase() === "inactive"
  ).length;

  // Recent projects
  const recentProjects = [...data.projects]
    .sort(
      (a, b) =>
        new Date(b.created_at).getTime() -
        new Date(a.created_at).getTime()
    )
    .slice(0, 5);

  // Recent activities
  const recentActivities = [...data.activities]
    .sort(
      (a, b) =>
        new Date(b.created_at).getTime() -
        new Date(a.created_at).getTime()
    )
    .slice(0, 5);

  return (
    <div className="dashboard-page">

      {/* Topbar */}
      <header className="topbar">
        <div>
          <h2>Dashboard</h2>
          <p>Welcome to BuildMaster Construction Management</p>
        </div>

        <div className="profile">
          <div className="avatar">
            {loggedInUser.name.charAt(0).toUpperCase()}
          </div>

          <div>
            <strong>{loggedInUser.name}</strong>
            <small>{loggedInUser.role}</small>
          </div>
        </div>
      </header>

      <section className="content">

        {loading && (
          <div className="dashboard-message">
            Loading Dashboard data...
          </div>
        )}

        {error && (
          <div className="dashboard-error">
            {error}
          </div>
        )}

        {!loading && !error && (
          <>

            {/* Main Statistics */}
            <div className="stats">

              {/* Total Projects */}
              <div className="stat-card">
                <p>Total Projects</p>
                <h2>{data.projects.length}</h2>

                <div className="status-counts">
                  <span className="active-count">
                    Active: {activeProjects}
                  </span>

                  <span className="inactive-count">
                    Inactive: {inactiveProjects}
                  </span>
                </div>
              </div>

              {/* Total Users */}
              <div className="stat-card">
                <p>Total Users</p>
                <h2>{data.users.length}</h2>

                <div className="status-counts">
                  <span className="active-count">
                    Active: {activeUsers}
                  </span>

                  <span className="inactive-count">
                    Inactive: {inactiveUsers}
                  </span>
                </div>
              </div>

              {/* Total Workers */}
              <div className="stat-card">
                <p>Total Workers</p>
                <h2>{data.workers.length}</h2>

                <div className="status-counts">
                  <span className="active-count">
                    Active: {activeWorkers}
                  </span>

                  <span className="inactive-count">
                    Inactive: {inactiveWorkers}
                  </span>
                </div>
              </div>

              {/* Total Vendors */}
              <div className="stat-card">
                <p>Total Vendors</p>
                <h2>{data.vendors.length}</h2>

                <div className="status-counts">
                  <span className="active-count">
                    Active: {activeVendors}
                  </span>

                  <span className="inactive-count">
                    Inactive: {inactiveVendors}
                  </span>
                </div>
              </div>

            </div>

            {/* Welcome Section */}
            <div className="welcome-card">
              <h2>Construction Management Overview</h2>

              <p>
                Manage your construction sites, projects, users,
                vendors, workers, materials and payments from
                one centralized dashboard.
              </p>
            </div>

            {/* Site Summary */}
            <div className="dashboard-section">
              <h3>Site Summary</h3>

              <div className="stats dashboard-summary-grid">
                <div className="stat-card">
                  <p>Total Sites</p>
                  <h2>{data.sites.length}</h2>

                  <div className="status-counts">
                    <span className="active-count">
                      Active: {activeSites}
                    </span>

                    <span className="inactive-count">
                      Inactive: {inactiveSites}
                    </span>
                  </div>
                </div>
              </div>
            </div>

            {/* Payment Summary */}
            <div className="dashboard-section">
              <h3>Payment Summary</h3>

              <div className="stats dashboard-summary-grid">

                <div className="stat-card">
                  <p>Received Amount</p>
                  <h2>{formatCurrency(receivedAmount)}</h2>
                  <small>Total successful payments</small>
                </div>

                <div className="stat-card">
                  <p>Pending Amount</p>
                  <h2>{formatCurrency(pendingAmount)}</h2>
                  <small>Total pending payments</small>
                </div>

              </div>
            </div>

            {/* Recent Projects */}
            <div className="table-card">
              <h3>Recent Projects</h3>

              <table>
                <thead>
                  <tr>
                    <th>Project Name</th>
                    <th>Location</th>
                    <th>Status</th>
                    <th>Start Date</th>
                    <th>Expected Completion</th>
                  </tr>
                </thead>

                <tbody>
                  {recentProjects.length === 0 ? (
                    <tr>
                      <td colSpan={5}>No projects found.</td>
                    </tr>
                  ) : (
                    recentProjects.map((project) => (
                      <tr key={project.id}>
                        <td>{project.project_name}</td>
                        <td>{project.project_location}</td>
                        <td>
                          <span
                            className={`status ${getStatusClass(project.status)}`}
                          >
                            {project.status}
                          </span>
                        </td>
                        <td>{formatDate(project.start_date)}</td>
                        <td>
                          {formatDate(project.expected_completion_date)}
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>

            {/* Recent Activities */}
            <div className="table-card">
              <h3>Recent Activities</h3>

              <table>
                <thead>
                  <tr>
                    <th>User</th>
                    <th>Action</th>
                    <th>Module</th>
                    <th>Description</th>
                    <th>Date</th>
                    <th>Status</th>
                  </tr>
                </thead>

                <tbody>
                  {recentActivities.length === 0 ? (
                    <tr>
                      <td colSpan={6}>No activities found.</td>
                    </tr>
                  ) : (
                    recentActivities.map((activity) => (
                      <tr key={activity.id}>
                        <td>{activity.user || "Unknown"}</td>
                        <td>{activity.action}</td>
                        <td>{activity.module}</td>
                        <td>{activity.description}</td>
                        <td>{formatDate(activity.created_at)}</td>
                        <td>
                          <span
                            className={`status ${
                              activity.status === "success"
                                ? "completed"
                                : "pending"
                            }`}
                          >
                            {activity.status}
                          </span>
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>

          </>
        )}

      </section>
    </div>
  );
}

export default Dashboard;
