
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

interface Customer {
  id: number;
  customer_name: string;
}

interface Project {
  id: number;
  project_name: string;
  customer: number;
  project_location: string;
  project_budget: string;
  start_date: string;
  expected_completion_date: string;
  project_description: string;
  status: string;
}

function Projects() {
  const [projects, setProjects] = useState<Project[]>([]);
  const [customers, setCustomers] = useState<Customer[]>([]);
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

        const [projectResponse, customerResponse] = await Promise.all([
          fetch("http://127.0.0.1:8000/api/projects/", { headers }),
          fetch("http://127.0.0.1:8000/api/customers/", { headers }),
        ]);

        if (!projectResponse.ok || !customerResponse.ok) {
          throw new Error("Failed to fetch project or customer data.");
        }

        const projectData = await projectResponse.json();
        const customerData = await customerResponse.json();

        setProjects(projectData);
        setCustomers(customerData);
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

  const handleDelete = async (projectId: number) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this project?"
    );

    if (!confirmDelete) return;

    try {
      const token = sessionStorage.getItem("accessToken");

      const response = await fetch(
        `http://127.0.0.1:8000/api/projects/${projectId}/`,
        {
          method: "DELETE",
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      if (!response.ok) {
        throw new Error("Failed to delete project.");
      }

      setProjects((previousProjects) =>
        previousProjects.filter((project) => project.id !== projectId)
      );

      alert("Project deleted successfully!");
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Something went wrong."
      );
    }
  };

  const filteredProjects = projects.filter((project) => {
    const customer = customers.find(
      (item) => item.id === project.customer
    );

    const searchValue = searchTerm.toLowerCase();

    return (
      project.project_name.toLowerCase().includes(searchValue) ||
      project.project_location.toLowerCase().includes(searchValue) ||
      (customer?.customer_name || "").toLowerCase().includes(searchValue)
    );
  });

  return (
    <div className="common-page">
      <div className="common-header">
        <div>
          <h2>Project Management</h2>
          <p>Manage all construction projects</p>
        </div>

        <Link to="/projects/add" className="common-btn common-btn-primary">
          + Add Project
        </Link>
      </div>

      <div className="common-card">
        <div className="common-section-header">
          <h3>All Projects</h3>
          <input
            type="text"
            placeholder="Search by project, customer, or location..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>

        <div className="common-table-wrapper">
          <table className="common-table">
            <thead>
              <tr>
                <th>ID</th>
                <th>Project Name</th>
                <th>Customer</th>
                <th>Location</th>
                <th>Budget</th>
                <th>Progress</th>
                <th>Status</th>
                <th>Actions</th>
              </tr>
            </thead>

            <tbody>
              {loading ? (
                <tr>
                  <td colSpan={8}>Loading projects...</td>
                </tr>
              ) : error ? (
                <tr>
                  <td colSpan={8}>{error}</td>
                </tr>
              ) : projects.length === 0 ? (
                <tr>
                  <td colSpan={8}>
                    {searchTerm ? "No matching projects found." : "No projects found."}
                  </td>
                </tr>
              ) : (
                filteredProjects.map((project) => {
                  const customer = customers.find(
                    (item) => item.id === project.customer
                  );

                  return (
                    <tr key={project.id}>
                      <td>{project.id}</td>
                      <td>{project.project_name}</td>
                      <td>{customer?.customer_name || "Customer not found"}</td>
                      <td>{project.project_location}</td>
                      <td>{project.project_budget}</td>
                      <td>—</td>
                      <td>
                        <span
                          className={`common-status ${project.status === "completed"
                            ? "common-status-success"
                            : project.status === "planning"
                              ? "common-status-pending"
                              : "common-status-active"
                            }`}
                        >
                          {project.status}
                        </span>
                      </td>
                      <td>
                        <Link
                          to={`/projects/view/${project.id}`}
                          className="common-btn common-btn-secondary"
                        >
                          View
                        </Link>

                        <Link
                          to={`/projects/edit/${project.id}`}
                          className="common-btn common-btn-primary"
                        >
                          Edit
                        </Link>

                        <button
                          type="button"
                          className="common-btn common-btn-danger"
                          onClick={() => handleDelete(project.id)}
                        >
                          Delete
                        </button>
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

export default Projects;
