
import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import Modal from "../../components/common/Modal";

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

type ModalType = "success" | "error" | "confirm";

interface ModalState {
  isOpen: boolean;
  title: string;
  message: string;
  type: ModalType;
  onConfirm?: () => void;
}

function Projects() {
  const navigate = useNavigate();

  const [projects, setProjects] = useState<Project[]>([]);
  const [customers, setCustomers] = useState<Customer[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState("");
  const [deletingId, setDeletingId] = useState<number | null>(null);

  const [modal, setModal] = useState<ModalState>({
    isOpen: false,
    title: "",
    message: "",
    type: "success",
  });

  // Pagination states
  const [currentPage, setCurrentPage] = useState(1);
  const projectsPerPage = 10;

  const showModal = (
    title: string,
    message: string,
    type: ModalType,
    onConfirm?: () => void
  ) => {
    setModal({
      isOpen: true,
      title,
      message,
      type,
      onConfirm,
    });
  };

  const closeModal = () => {
    setModal((prev) => ({
      ...prev,
      isOpen: false,
    }));
  };

  useEffect(() => {
    const fetchData = async () => {
      const token = sessionStorage.getItem("accessToken");

      if (!token) {
        navigate("/login", { replace: true });
        return;
      }

      try {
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
        console.error(err);

        showModal(
          "Loading Failed",
          err instanceof Error
            ? err.message
            : "Something went wrong.",
          "error"
        );
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, [navigate]);

  // Delete project API
  const deleteProject = async (projectId: number) => {
    const token = sessionStorage.getItem("accessToken");

    if (!token) {
      navigate("/login", { replace: true });
      return;
    }

    setDeletingId(projectId);

    try {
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
        let message = "Failed to delete project.";

        try {
          const data = await response.json();
          message = data.detail || JSON.stringify(data);
        } catch {
          // Keep default error message.
        }

        showModal("Delete Failed", message, "error");
        return;
      }

      setProjects((previousProjects) =>
        previousProjects.filter(
          (project) => project.id !== projectId
        )
      );

      showModal(
        "Success",
        "Project deleted successfully!",
        "success"
      );
    } catch (err) {
      console.error(err);

      showModal(
        "Error",
        "Unable to connect to the backend server.",
        "error"
      );
    } finally {
      setDeletingId(null);
    }
  };

  // Show delete confirmation modal
  const handleDelete = (projectId: number) => {
    const project = projects.find(
      (item) => item.id === projectId
    );

    showModal(
      "Confirm Delete",
      `Are you sure you want to delete "${project?.project_name || "this project"}"?`,
      "confirm",
      () => {
        void deleteProject(projectId);
      }
    );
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

  // Reset pagination when searching
  useEffect(() => {
    setCurrentPage(1);
  }, [searchTerm]);

  // Calculate pagination
  const totalPages = Math.max(
    1,
    Math.ceil(filteredProjects.length / projectsPerPage)
  );

  useEffect(() => {
    if (currentPage > totalPages) {
      setCurrentPage(totalPages);
    }
  }, [currentPage, totalPages]);

  const startIndex = (currentPage - 1) * projectsPerPage;
  const endIndex = startIndex + projectsPerPage;

  const currentProjects = filteredProjects.slice(startIndex, endIndex);

  const pageNumbers = Array.from(
    { length: totalPages },
    (_, index) => index + 1
  );

  return (
    <div className="common-page">
      <div className="common-header">
        <div>
          <h2>Project Management</h2>
          <p>Manage all construction projects</p>
        </div>

        <Link
          to="/projects/add"
          className="common-btn common-btn-primary"
        >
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
              ) : currentProjects.length === 0 ? (
                <tr>
                  <td colSpan={8}>
                    {searchTerm
                      ? "No matching projects found."
                      : "No projects found."}
                  </td>
                </tr>
              ) : (
                currentProjects.map((project) => {
                  const customer = customers.find(
                    (item) => item.id === project.customer
                  );

                  return (
                    <tr key={project.id}>
                      <td>{project.id}</td>
                      <td>{project.project_name}</td>
                      <td>
                        {customer?.customer_name || "Customer not found"}
                      </td>
                      <td>{project.project_location}</td>
                      <td>{project.project_budget}</td>
                      <td>—</td>
                      <td>
                        <span
                          className={`common-status ${
                            project.status === "completed"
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
                          disabled={deletingId === project.id}
                        >
                          {deletingId === project.id
                            ? "Deleting..."
                            : "Delete"}
                        </button>
                      </td>
                    </tr>
                  );
                })
              )}
            </tbody>
          </table>
        </div>

        {!loading && (
          <div className="pagination-container">
            <div className="pagination-info">
              Showing{" "}
              {filteredProjects.length === 0 ? 0 : startIndex + 1} to{" "}
              {Math.min(endIndex, filteredProjects.length)} of{" "}
              {filteredProjects.length} projects
            </div>

            <div className="pagination-buttons">
              <button
                className="pagination-btn"
                onClick={() => setCurrentPage(currentPage - 1)}
                disabled={currentPage === 1}
              >
                Previous
              </button>

              {pageNumbers.map((page) => (
                <button
                  key={page}
                  className={`pagination-btn ${
                    currentPage === page ? "pagination-active" : ""
                  }`}
                  onClick={() => setCurrentPage(page)}
                >
                  {page}
                </button>
              ))}

              <button
                className="pagination-btn"
                onClick={() => setCurrentPage(currentPage + 1)}
                disabled={currentPage === totalPages}
              >
                Next
              </button>
            </div>
          </div>
        )}
      </div>

      <Modal
        isOpen={modal.isOpen}
        title={modal.title}
        message={modal.message}
        type={modal.type}
        onClose={closeModal}
        onConfirm={modal.onConfirm}
      />
    </div>
  );
}

export default Projects;
