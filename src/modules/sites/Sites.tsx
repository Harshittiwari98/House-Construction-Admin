
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

interface UserAssignment {
  id: number;
  user: number;
  username: string;
  site: number;
  assigned_at: string;
}

interface Site {
  id: number;
  site_name: string;
  project: number;
  site_address: string;
  city: string;
  state: string;
  pin_code: string;
  status: string;
  assigned_users: UserAssignment[];
}

interface Project {
  id: number;
  project_name: string;
}

function Sites() {
  const [sites, setSites] = useState<Site[]>([]);
  const [projects, setProjects] = useState<Project[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [searchTerm, setSearchTerm] = useState("");

  useEffect(() => {
    const fetchData = async () => {
      try {
        const token = sessionStorage.getItem("accessToken");

        const headers = {
          Authorization: `Bearer ${token}`,
        };

        const [siteResponse, projectResponse] = await Promise.all([
          fetch("http://127.0.0.1:8000/api/sites/", { headers }),
          fetch("http://127.0.0.1:8000/api/projects/", { headers }),
        ]);

        if (!siteResponse.ok || !projectResponse.ok) {
          throw new Error("Failed to fetch site or project data.");
        }

        const siteData: Site[] = await siteResponse.json();
        const projectData: Project[] = await projectResponse.json();

        setSites(siteData);
        setProjects(projectData);
      } catch (err) {
        setError(
          err instanceof Error ? err.message : "Something went wrong."
        );
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  const filteredSites = sites.filter((site) => {
    const project = projects.find(
      (item) => item.id === site.project
    );

    const assignedUsernames = site.assigned_users
      .map((assignment) => assignment.username)
      .join(" ");

    const searchValue = searchTerm.toLowerCase();

    return (
      site.site_name.toLowerCase().includes(searchValue) ||
      site.city.toLowerCase().includes(searchValue) ||
      site.state.toLowerCase().includes(searchValue) ||
      (project?.project_name || "").toLowerCase().includes(searchValue) ||
      assignedUsernames.toLowerCase().includes(searchValue)
    );
  });

  const handleDelete = async (siteId: number) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this site?"
    );

    if (!confirmDelete) return;

    try {
      const token = sessionStorage.getItem("accessToken");

      const response = await fetch(
        `http://127.0.0.1:8000/api/sites/${siteId}/`,
        {
          method: "DELETE",
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      if (!response.ok) {
        throw new Error("Failed to delete site.");
      }

      setSites((previousSites) =>
        previousSites.filter((site) => site.id !== siteId)
      );

      alert("Site deleted successfully!");
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Something went wrong."
      );
    }
  };

  return (
    <div className="common-page">
      <div className="common-header">
        <div>
          <h2>Site Management</h2>
          <p>Manage all construction sites</p>
        </div>

        <Link to="/sites/add" className="common-btn common-btn-primary">
          + Add Site
        </Link>
      </div>

      <div className="common-card">
        <div className="common-section-header">
          <h3>All Sites</h3>

          <input
            type="text"
            placeholder="Search by site, project, city, or user..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>

        <div className="common-table-wrapper">
          <table className="common-table">
            <thead>
              <tr>
                <th>ID</th>
                <th>Site Name</th>
                <th>Location</th>
                <th>Project</th>
                <th>Assigned Users</th>
                <th>Status</th>
                <th>Actions</th>
              </tr>
            </thead>

            <tbody>
              {loading ? (
                <tr>
                  <td colSpan={7}>Loading sites...</td>
                </tr>
              ) : error ? (
                <tr>
                  <td colSpan={7}>{error}</td>
                </tr>
              ) : filteredSites.length === 0 ? (
                <tr>
                  <td colSpan={7}>
                    {searchTerm
                      ? "No matching sites found."
                      : "No sites found."}
                  </td>
                </tr>
              ) : (
                filteredSites.map((site) => {
                  const project = projects.find(
                    (item) => item.id === site.project
                  );

                  return (
                    <tr key={site.id}>
                      <td>{site.id}</td>
                      <td>{site.site_name}</td>
                      <td>{site.city}, {site.state}</td>
                      <td>{project?.project_name || "Project not found"}</td>
                      <td>
                        {site.assigned_users.length > 0
                          ? site.assigned_users
                            .map((assignment) => assignment.username)
                            .join(", ")
                          : "No users assigned"}
                      </td>
                      <td>
                        <span
                          className={`common-status ${site.status === "active"
                            ? "common-status-active"
                            : "common-status-inactive"
                            }`}
                        >
                          {site.status}
                        </span>
                      </td>

                      <td>
                        <div
                          style={{
                            display: "flex",
                            alignItems: "center",
                            gap: "6px",
                            flexWrap: "nowrap",
                            whiteSpace: "nowrap",
                          }}
                        >
                          <Link
                            to={`/sites/view/${site.id}`}
                            className="common-btn common-btn-primary"
                          >
                            View
                          </Link>

                          <Link
                            to={`/sites/edit/${site.id}`}
                            className="common-btn common-btn-primary"
                          >
                            Edit
                          </Link>

                          <button
                            type="button"
                            className="common-btn common-btn-danger"
                            onClick={() => handleDelete(site.id)}
                          >
                            Delete
                          </button>
                        </div>
                      </td>

                    </tr>
                  );
                })
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

export default Sites;
