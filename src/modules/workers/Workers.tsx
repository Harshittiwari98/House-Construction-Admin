
import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import Modal from "../../components/common/Modal";

interface Worker {
  id: number;
  worker_name: string;
  mobile_number: string;
  email: string | null;
  designation: string;
  site: number;
  site_name: string;
  monthly_salary: string;
  joining_date: string;
  address: string;
  status: "active" | "inactive";
}

function Workers() {
  const [workers, setWorkers] = useState<Worker[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");

  const [currentPage, setCurrentPage] = useState(1);
  const workersPerPage = 10;

  const [modalOpen, setModalOpen] = useState(false);
  const [modalTitle, setModalTitle] = useState("");
  const [modalMessage, setModalMessage] = useState("");
  const [modalType, setModalType] = useState<
    "success" | "error" | "confirm"
  >("error");

  const [selectedWorkerId, setSelectedWorkerId] = useState<number | null>(
    null
  );
  const [deleting, setDeleting] = useState(false);

  const navigate = useNavigate();

  const storedUser = sessionStorage.getItem("user");
  const currentUser = storedUser ? JSON.parse(storedUser) : null;
  const isAdmin = currentUser?.role?.toLowerCase() === "admin";

  const showModal = (
    title: string,
    message: string,
    type: "success" | "error" | "confirm"
  ) => {
    setModalTitle(title);
    setModalMessage(message);
    setModalType(type);
    setModalOpen(true);
  };

  useEffect(() => {
    const fetchWorkers = async () => {
      const token = sessionStorage.getItem("accessToken");

      if (!token) {
        navigate("/login", { replace: true });
        return;
      }

      try {
        const response = await fetch(
          "http://127.0.0.1:8000/api/workers/",
          {
            headers: {
              Authorization: `Bearer ${token}`,
              "Content-Type": "application/json",
            },
          }
        );

        if (!response.ok) {
          throw new Error("Failed to fetch worker data.");
        }

        const data = await response.json();
        setWorkers(Array.isArray(data) ? data : data.results || []);
      } catch (err) {
        showModal(
          "Error",
          err instanceof Error ? err.message : "Something went wrong.",
          "error"
        );
      } finally {
        setLoading(false);
      }
    };

    fetchWorkers();
  }, [navigate]);

  const handleDelete = (workerId: number) => {
    setSelectedWorkerId(workerId);

    showModal(
      "Confirm Delete",
      "Are you sure you want to delete this worker?",
      "confirm"
    );
  };

  const confirmDelete = async () => {
    const workerId = selectedWorkerId;

    if (workerId === null) return;

    setDeleting(true);

    try {
      const token = sessionStorage.getItem("accessToken");

      if (!token) {
        navigate("/login", { replace: true });
        return;
      }

      const response = await fetch(
        `http://127.0.0.1:8000/api/workers/${workerId}/`,
        {
          method: "DELETE",
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      if (!response.ok) {
        throw new Error("Failed to delete worker.");
      }

      setWorkers((previous) =>
        previous.filter((worker) => worker.id !== workerId)
      );

      setSelectedWorkerId(null);

      showModal(
        "Success",
        "Worker deleted successfully!",
        "success"
      );
    } catch (err) {
      setSelectedWorkerId(null);

      showModal(
        "Error",
        err instanceof Error ? err.message : "Something went wrong.",
        "error"
      );
    } finally {
      setDeleting(false);
    }
  };

  const handleModalClose = () => {
    setModalOpen(false);
    setSelectedWorkerId(null);
  };

  const filteredWorkers = workers.filter((worker) =>
    [
      worker.worker_name,
      worker.mobile_number,
      worker.designation,
      worker.site_name,
    ]
      .join(" ")
      .toLowerCase()
      .includes(search.toLowerCase())
  );

  useEffect(() => {
    setCurrentPage(1);
  }, [search]);

  const totalPages = Math.max(
    1,
    Math.ceil(filteredWorkers.length / workersPerPage)
  );

  useEffect(() => {
    if (currentPage > totalPages) {
      setCurrentPage(totalPages);
    }
  }, [currentPage, totalPages]);

  const startIndex = (currentPage - 1) * workersPerPage;
  const endIndex = startIndex + workersPerPage;

  const currentWorkers = filteredWorkers.slice(startIndex, endIndex);

  const pageNumbers = Array.from(
    { length: totalPages },
    (_, index) => index + 1
  );

  return (
    <div className="common-page">
      <div className="common-header">
        <div>
          <h2>Worker Management</h2>
          <p>Manage construction workers and their assignments</p>
        </div>
      </div>

      <div className="common-section-header">
        <div>
          <h2>Worker Management</h2>
          <p>View all registered workers</p>
        </div>

        <Link
          to="/workers/add"
          className="common-btn common-btn-primary"
        >
          + Add Worker
        </Link>
      </div>

      <div className="common-card">
        <div className="common-section-header">
          <h3>All Workers</h3>

          <input
            type="text"
            placeholder="Search workers..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>

        {loading && <p>Loading workers...</p>}

        {!loading && (
          <>
            <div className="common-table-wrapper">
              <table className="common-table">
                <thead>
                  <tr>
                    <th>ID</th>
                    <th>Worker Name</th>
                    <th>Mobile</th>
                    <th>Designation</th>
                    <th>Assigned Site</th>
                    <th>Monthly Salary</th>
                    <th>Status</th>
                    <th>Actions</th>
                  </tr>
                </thead>

                <tbody>
                  {currentWorkers.length > 0 ? (
                    currentWorkers.map((worker) => (
                      <tr key={worker.id}>
                        <td>{worker.id}</td>
                        <td>{worker.worker_name}</td>
                        <td>{worker.mobile_number}</td>
                        <td>{worker.designation}</td>
                        <td>{worker.site_name}</td>
                        <td>
                          ₹{Number(worker.monthly_salary).toLocaleString("en-IN")}
                        </td>

                        <td>
                          <span
                            className={`common-status ${
                              worker.status === "active"
                                ? "common-status-active"
                                : "common-status-inactive"
                            }`}
                          >
                            {worker.status}
                          </span>
                        </td>

                        <td>
                          <div className="common-actions">
                            <Link
                              to={`/workers/view/${worker.id}`}
                              className="common-btn common-btn-secondary"
                            >
                              View
                            </Link>

                            <Link
                              to={`/workers/edit/${worker.id}`}
                              className="common-btn common-btn-primary"
                            >
                              Edit
                            </Link>

                            {isAdmin && (
                              <button
                                type="button"
                                className="common-btn common-btn-danger"
                                onClick={() => handleDelete(worker.id)}
                                disabled={deleting}
                              >
                                Delete
                              </button>
                            )}
                          </div>
                        </td>
                      </tr>
                    ))
                  ) : (
                    <tr>
                      <td colSpan={8}>No workers found.</td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>

            <div className="pagination-container">
              <div className="pagination-info">
                Showing {filteredWorkers.length === 0 ? 0 : startIndex + 1} to{" "}
                {Math.min(endIndex, filteredWorkers.length)} of{" "}
                {filteredWorkers.length} workers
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
          </>
        )}
      </div>

      <Modal
        isOpen={modalOpen}
        title={modalTitle}
        message={modalMessage}
        type={modalType}
        onClose={handleModalClose}
        onConfirm={confirmDelete}
      />
    </div>
  );
}

export default Workers;
