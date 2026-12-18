
import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import Modal from "../../components/common/Modal";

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

type ModalType = "success" | "error" | "confirm";

interface ModalState {
  isOpen: boolean;
  title: string;
  message: string;
  type: ModalType;
  onConfirm?: () => void;
}

function Sites() {
  const navigate = useNavigate();

  const [sites, setSites] = useState<Site[]>([]);
  const [projects, setProjects] = useState<Project[]>([]);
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
  const sitesPerPage = 10;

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
    setModal((previous) => ({
      ...previous,
      isOpen: false,
    }));
  };

  // Fetch sites and projects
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

  // Filter sites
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

  // Reset pagination when searching
  useEffect(() => {
    setCurrentPage(1);
  }, [searchTerm]);

  // Calculate pagination
  const totalPages = Math.max(
    1,
    Math.ceil(filteredSites.length / sitesPerPage)
  );

  useEffect(() => {
    if (currentPage > totalPages) {
      setCurrentPage(totalPages);
    }
  }, [currentPage, totalPages]);

  const startIndex = (currentPage - 1) * sitesPerPage;
  const endIndex = startIndex + sitesPerPage;

  const currentSites = filteredSites.slice(startIndex, endIndex);

  const pageNumbers = Array.from(
    { length: totalPages },
    (_, index) => index + 1
  );

  // Delete site API
  const deleteSite = async (siteId: number) => {
    const token = sessionStorage.getItem("accessToken");

    if (!token) {
      navigate("/login", { replace: true });
      return;
    }

    setDeletingId(siteId);

    try {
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
        let errorMessage = "Failed to delete site.";

        try {
          const data = await response.json();
          errorMessage = data.detail || JSON.stringify(data);
        } catch {
          // Keep default error message.
        }

        showModal("Delete Failed", errorMessage, "error");
        return;
      }

      setSites((previousSites) =>
        previousSites.filter((site) => site.id !== siteId)
      );

      showModal(
        "Success",
        "Site deleted successfully!",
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

  // Show delete confirmation
  const handleDelete = (siteId: number) => {
    const site = sites.find((item) => item.id === siteId);

    showModal(
      "Confirm Delete",
      `Are you sure you want to delete "${site?.site_name || "this site"}"?`,
      "confirm",
      () => {
        void deleteSite(siteId);
      }
    );
  };

  return (
    <div className="common-page">
      <div className="common-header">
        <div>
          <h2>Site Management</h2>
          <p>Manage all construction sites</p>
        </div>

        <Link
          to="/sites/add"
          className="common-btn common-btn-primary"
        >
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
              ) : currentSites.length === 0 ? (
                <tr>
                  <td colSpan={7}>
                    {searchTerm
                      ? "No matching sites found."
                      : "No sites found."}
                  </td>
                </tr>
              ) : (
                currentSites.map((site) => {
                  const project = projects.find(
                    (item) => item.id === site.project
                  );

                  return (
                    <tr key={site.id}>
                      <td>{site.id}</td>
                      <td>{site.site_name}</td>
                      <td>
                        {site.city}, {site.state}
                      </td>
                      <td>
                        {project?.project_name || "Project not found"}
                      </td>
                      <td>
                        {site.assigned_users.length > 0
                          ? site.assigned_users
                              .map((assignment) => assignment.username)
                              .join(", ")
                          : "No users assigned"}
                      </td>
                      <td>
                        <span
                          className={`common-status ${
                            site.status === "active"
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
                            disabled={deletingId === site.id}
                          >
                            {deletingId === site.id
                              ? "Deleting..."
                              : "Delete"}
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

        {!loading && (
          <div className="pagination-container">
            <div className="pagination-info">
              Showing {filteredSites.length === 0 ? 0 : startIndex + 1} to{" "}
              {Math.min(endIndex, filteredSites.length)} of{" "}
              {filteredSites.length} sites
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

export default Sites;
