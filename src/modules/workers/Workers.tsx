
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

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
  const [error, setError] = useState("");
  const [search, setSearch] = useState("");

  const storedUser = sessionStorage.getItem("user");
  const currentUser = storedUser ? JSON.parse(storedUser) : null;

  const isAdmin = currentUser?.role?.toLowerCase() === "admin";

  useEffect(() => {
    const fetchWorkers = async () => {
      try {
        const token = sessionStorage.getItem("accessToken");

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

        const data: Worker[] = await response.json();
        setWorkers(data);
      } catch (err) {
        setError(
          err instanceof Error ? err.message : "Something went wrong."
        );
      } finally {
        setLoading(false);
      }
    };

    fetchWorkers();
  }, []);

  const handleDelete = async (workerId: number) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this worker?"
    );

    if (!confirmDelete) return;

    try {
      const token = sessionStorage.getItem("accessToken");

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

      alert("Worker deleted successfully!");
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Something went wrong."
      );
    }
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

        {error && <p>{error}</p>}

        {!loading && !error && (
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
                {filteredWorkers.length > 0 ? (
                  filteredWorkers.map((worker) => (
                    <tr key={worker.id}>
                      <td>{worker.id}</td>
                      <td>{worker.worker_name}</td>
                      <td>{worker.mobile_number}</td>
                      <td>{worker.designation}</td>
                      <td>{worker.site_name}</td>
                      <td>₹{Number(worker.monthly_salary).toLocaleString("en-IN")}</td>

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
        )}
      </div>
    </div>
  );
}

export default Workers;
