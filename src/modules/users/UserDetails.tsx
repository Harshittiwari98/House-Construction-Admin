
import { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";

interface User {
  id: number;
  name: string;
  username: string;
  email: string;
  phone_number: string | null;
  permanent_address: string;
  city: string;
  state: string;
  pin_code: string;
  role: string;
  role_fk: number | null;
  is_active: boolean;
  created_at: string;
  updated_at: string;
}

interface Assignment {
  id: number;
  user: number;
  username: string;
  site: number;
  assigned_at: string;
}

interface Site {
  id: number;
  site_name: string;
  site_address: string;
  city: string;
  state: string;
  pin_code: string;
  status: string;
  project: number;
}

interface Project {
  id: number;
  project_name: string;
}

interface EmployeeSite {
  site: Site;
  project: Project | undefined;
  assigned_at: string;
}

function UserDetails() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [user, setUser] = useState<User | null>(null);
  const [employeeSites, setEmployeeSites] = useState<EmployeeSite[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchDetails = async () => {
      const accessToken = sessionStorage.getItem("accessToken");

      if (!accessToken) {
        navigate("/login");
        return;
      }

      try {
        const headers = {
          Authorization: `Bearer ${accessToken}`,
          "Content-Type": "application/json",
        };

        const [userResponse, assignmentResponse, siteResponse, projectResponse] =
          await Promise.all([
            fetch(`http://127.0.0.1:8000/api/accounts/users/${id}/`, {
              headers,
            }),
            fetch("http://127.0.0.1:8000/api/sites/assignments/", {
              headers,
            }),
            fetch("http://127.0.0.1:8000/api/sites/", {
              headers,
            }),
            fetch("http://127.0.0.1:8000/api/projects/", {
              headers,
            }),
          ]);

        if (
          !userResponse.ok ||
          !assignmentResponse.ok ||
          !siteResponse.ok ||
          !projectResponse.ok
        ) {
          throw new Error("Unable to fetch employee information.");
        }

        const userData: User = await userResponse.json();
        const assignments: Assignment[] = await assignmentResponse.json();
        const sites: Site[] = await siteResponse.json();
        const projects: Project[] = await projectResponse.json();

        setUser(userData);

        const employeeAssignments = assignments.filter(
          (assignment) => assignment.user === userData.id
        );

        const assignedSites: EmployeeSite[] = employeeAssignments
          .map((assignment) => {
            const site = sites.find(
              (item) => item.id === assignment.site
            );

            if (!site) return null;

            const project = projects.find(
              (item) => item.id === site.project
            );

            return {
              site,
              project,
              assigned_at: assignment.assigned_at,
            };
          })
          .filter((item): item is EmployeeSite => item !== null);

        setEmployeeSites(assignedSites);
      } catch (err) {
        console.error("Employee details error:", err);
        setError("Unable to load employee details.");
      } finally {
        setLoading(false);
      }
    };

    fetchDetails();
  }, [id, navigate]);

  const formatDate = (date: string) => {
    return new Date(date).toLocaleDateString("en-IN", {
      day: "2-digit",
      month: "short",
      year: "numeric",
    });
  };

  const getDuration = (date: string) => {
    const start = new Date(date);
    const today = new Date();

    let months =
      (today.getFullYear() - start.getFullYear()) * 12 +
      today.getMonth() -
      start.getMonth();

    let days = today.getDate() - start.getDate();

    if (days < 0) {
      months--;
      const previousMonth = new Date(
        today.getFullYear(),
        today.getMonth(),
        0
      );
      days += previousMonth.getDate();
    }

    if (months < 0) {
      return "Less than a month";
    }

    const years = Math.floor(months / 12);
    const remainingMonths = months % 12;

    const parts = [];

    if (years > 0) {
      parts.push(`${years} year${years > 1 ? "s" : ""}`);
    }

    if (remainingMonths > 0) {
      parts.push(
        `${remainingMonths} month${remainingMonths > 1 ? "s" : ""}`
      );
    }

    if (days > 0) {
      parts.push(`${days} day${days > 1 ? "s" : ""}`);
    }

    return parts.length > 0 ? parts.join(", ") : "Today";
  };

  if (loading) {
    return <div className="common-page">Loading employee details...</div>;
  }

  if (error || !user) {
    return (
      <div className="common-page">
        <p>{error || "Employee not found."}</p>
        <Link to="/users" className="common-btn common-btn-secondary">
          Back to Users
        </Link>
      </div>
    );
  }

  return (
    <div className="common-page">
      <div className="common-header">
        <div>
          <h2>Employee Details</h2>
          <p>View complete employee information</p>
        </div>

        <div>
          <Link
            to={`/users/edit/${user.id}`}
            className="common-btn common-btn-primary"
          >
            Edit Employee
          </Link>{" "}
          <Link to="/users" className="common-btn common-btn-secondary">
            Back
          </Link>
        </div>
      </div>

      <div className="employee-details-card">
        <h3>Personal Information</h3>

        <div className="employee-details-grid">
          <div className="employee-detail-item">
            <span className="employee-detail-label">Employee ID</span>
            <span className="employee-detail-value">{user.id}</span>
          </div>

          <div className="employee-detail-item">
            <span className="employee-detail-label">Full Name</span>
            <span className="employee-detail-value">{user.name || "-"}</span>
          </div>

          <div className="employee-detail-item">
            <span className="employee-detail-label">Username</span>
            <span className="employee-detail-value">{user.username}</span>
          </div>

          <div className="employee-detail-item">
            <span className="employee-detail-label">Email Address</span>
            <span className="employee-detail-value">{user.email}</span>
          </div>

          <div className="employee-detail-item">
            <span className="employee-detail-label">Mobile Number</span>
            <span className="employee-detail-value">
              {user.phone_number || "-"}
            </span>
          </div>

          <div className="employee-detail-item">
            <span className="employee-detail-label">Role</span>
            <span className="employee-detail-value">{user.role || "-"}</span>
          </div>

          <div className="employee-detail-item">
            <span className="employee-detail-label">Account Status</span>
            <span
              className={`employee-profile-status ${
                user.is_active ? "active" : "inactive"
              }`}
            >
              {user.is_active ? "Active" : "Inactive"}
            </span>
          </div>
        </div>
      </div>

      <div className="employee-details-card">
        <h3>Permanent Address</h3>

        <div className="employee-details-grid">
          <div className="employee-detail-item employee-detail-full">
            <span className="employee-detail-label">Address</span>
            <span className="employee-detail-value">
              {user.permanent_address || "-"}
            </span>
          </div>

          <div className="employee-detail-item">
            <span className="employee-detail-label">City</span>
            <span className="employee-detail-value">{user.city || "-"}</span>
          </div>

          <div className="employee-detail-item">
            <span className="employee-detail-label">State</span>
            <span className="employee-detail-value">{user.state || "-"}</span>
          </div>

          <div className="employee-detail-item">
            <span className="employee-detail-label">PIN Code</span>
            <span className="employee-detail-value">{user.pin_code || "-"}</span>
          </div>
        </div>
      </div>

      <div className="employee-details-card">
        <h3>Site Assignments ({employeeSites.length})</h3>

        {employeeSites.length === 0 ? (
          <p>This employee is not currently assigned to any site.</p>
        ) : (
          <div className="employee-details-grid">
            {employeeSites.map((item) => (
              <div className="employee-detail-item" key={item.site.id}>
                <span className="employee-detail-label">Site Name</span>
                <span className="employee-detail-value">
                  {item.site.site_name}
                </span>

                <span className="employee-detail-label">Project</span>
                <span className="employee-detail-value">
                  {item.project?.project_name || `Project #${item.site.project}`}
                </span>

                <span className="employee-detail-label">Site Address</span>
                <span className="employee-detail-value">
                  {item.site.site_address}
                </span>

                <span className="employee-detail-label">Location</span>
                <span className="employee-detail-value">
                  {[item.site.city, item.site.state, item.site.pin_code]
                    .filter(Boolean)
                    .join(", ") || "-"}
                </span>

                <span className="employee-detail-label">Assignment Date</span>
                <span className="employee-detail-value">
                  {formatDate(item.assigned_at)}
                </span>

                <span className="employee-detail-label">Assignment Duration</span>
                <span className="employee-detail-value">
                  {getDuration(item.assigned_at)}
                </span>

                <span className="employee-detail-label">Site Status</span>
                <span className="employee-detail-value">
                  {item.site.status}
                </span>
              </div>
            ))}
          </div>
        )}
      </div>

      <div className="employee-details-card">
        <h3>Account Information</h3>

        <div className="employee-details-grid">
          <div className="employee-detail-item">
            <span className="employee-detail-label">Account Created</span>
            <span className="employee-detail-value">
              {formatDate(user.created_at)}
            </span>
          </div>

          <div className="employee-detail-item">
            <span className="employee-detail-label">Last Updated</span>
            <span className="employee-detail-value">
              {formatDate(user.updated_at)}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}

export default UserDetails;
