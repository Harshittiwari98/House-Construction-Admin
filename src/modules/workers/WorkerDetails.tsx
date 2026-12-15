
import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";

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
  created_at: string;
  updated_at: string;
}

function WorkerDetails() {
  const { id } = useParams();

  const [worker, setWorker] = useState<Worker | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchWorker = async () => {
      try {
        const token = sessionStorage.getItem("accessToken");

        const response = await fetch(
          `http://127.0.0.1:8000/api/workers/${id}/`,
          {
            headers: {
              Authorization: `Bearer ${token}`,
            },
          }
        );

        if (!response.ok) {
          throw new Error("Failed to load worker details.");
        }

        const data: Worker = await response.json();
        setWorker(data);
      } catch (err) {
        setError(
          err instanceof Error ? err.message : "Something went wrong."
        );
      } finally {
        setLoading(false);
      }
    };

    fetchWorker();
  }, [id]);

  if (loading) {
    return (
      <div className="common-page">
        <p>Loading worker details...</p>
      </div>
    );
  }

  if (error || !worker) {
    return (
      <div className="common-page">
        <p>{error || "Worker not found."}</p>

        <Link
          to="/workers"
          className="common-btn common-btn-secondary"
        >
          Back to Workers
        </Link>
      </div>
    );
  }

  return (
    <div className="common-page">
      <div className="common-header">
        <div>
          <h2>Worker Details</h2>
          <p>View complete worker information</p>
        </div>

        <Link
          to="/workers"
          className="common-btn common-btn-secondary"
        >
          Back to Workers
        </Link>
      </div>

      <div className="common-card">
        <div className="common-section-header">
          <h3>{worker.worker_name}</h3>

          <span
            className={`common-status ${
              worker.status === "active"
                ? "common-status-active"
                : "common-status-inactive"
            }`}
          >
            {worker.status}
          </span>
        </div>

        <div className="common-details-grid">
          <div>
            <label>Worker ID</label>
            <p>{worker.id}</p>
          </div>

          <div>
            <label>Worker Name</label>
            <p>{worker.worker_name}</p>
          </div>

          <div>
            <label>Mobile Number</label>
            <p>{worker.mobile_number}</p>
          </div>

          <div>
            <label>Email Address</label>
            <p>{worker.email || "-"}</p>
          </div>

          <div>
            <label>Designation</label>
            <p>{worker.designation}</p>
          </div>

          <div>
            <label>Assigned Site</label>
            <p>{worker.site_name}</p>
          </div>

          <div>
            <label>Site ID</label>
            <p>{worker.site}</p>
          </div>

          <div>
            <label>Monthly Salary</label>
            <p>
              ₹{Number(worker.monthly_salary).toLocaleString("en-IN")}
            </p>
          </div>

          <div>
            <label>Joining Date</label>
            <p>{worker.joining_date}</p>
          </div>

          <div className="common-details-full">
            <label>Address</label>
            <p>{worker.address || "-"}</p>
          </div>

          <div>
            <label>Created At</label>
            <p>{new Date(worker.created_at).toLocaleString()}</p>
          </div>

          <div>
            <label>Last Updated</label>
            <p>{new Date(worker.updated_at).toLocaleString()}</p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default WorkerDetails;
