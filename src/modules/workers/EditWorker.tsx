
import { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import Modal from "../../components/common/Modal";

interface WorkerForm {
  worker_name: string;
  mobile_number: string;
  email: string;
  designation: string;
  site: string;
  monthly_salary: string;
  joining_date: string;
  address: string;
  status: "active" | "inactive";
}

interface Site {
  id: number;
  site_name: string;
  status: "active" | "inactive";
}

function EditWorker() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [formData, setFormData] = useState<WorkerForm>({
    worker_name: "",
    mobile_number: "",
    email: "",
    designation: "",
    site: "",
    monthly_salary: "",
    joining_date: "",
    address: "",
    status: "active",
  });

  const [sites, setSites] = useState<Site[]>([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  const [modalOpen, setModalOpen] = useState(false);
  const [modalTitle, setModalTitle] = useState("");
  const [modalMessage, setModalMessage] = useState("");
  const [modalType, setModalType] = useState<"success" | "error">("error");

  const showModal = (
    title: string,
    message: string,
    type: "success" | "error"
  ) => {
    setModalTitle(title);
    setModalMessage(message);
    setModalType(type);
    setModalOpen(true);
  };

  useEffect(() => {
    const fetchData = async () => {
      const token = sessionStorage.getItem("accessToken");

      if (!token) {
        navigate("/login", { replace: true });
        return;
      }

      try {
        const [workerResponse, sitesResponse] = await Promise.all([
          fetch(`http://127.0.0.1:8000/api/workers/${id}/`, {
            headers: { Authorization: `Bearer ${token}` },
          }),
          fetch("http://127.0.0.1:8000/api/sites/", {
            headers: { Authorization: `Bearer ${token}` },
          }),
        ]);

        if (!workerResponse.ok) {
          throw new Error("Failed to load worker details.");
        }

        if (!sitesResponse.ok) {
          throw new Error("Failed to load site details.");
        }

        const worker = await workerResponse.json();
        const siteData = await sitesResponse.json();

        const siteList: Site[] = Array.isArray(siteData)
          ? siteData
          : siteData.results || [];

        setFormData({
          worker_name: worker.worker_name || "",
          mobile_number: worker.mobile_number || "",
          email: worker.email || "",
          designation: worker.designation || "",
          site: String(worker.site || ""),
          monthly_salary: worker.monthly_salary || "",
          joining_date: worker.joining_date || "",
          address: worker.address || "",
          status: worker.status || "active",
        });

        setSites(siteList);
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

    fetchData();
  }, [id, navigate]);

  const handleChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
    >
  ) => {
    const { name, value } = e.target;

    setFormData((previous) => ({
      ...previous,
      [name]: value,
    }));
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    const token = sessionStorage.getItem("accessToken");

    if (!token) {
      navigate("/login", { replace: true });
      return;
    }

    setSaving(true);

    try {
      const response = await fetch(
        `http://127.0.0.1:8000/api/workers/${id}/`,
        {
          method: "PUT",
          headers: {
            Authorization: `Bearer ${token}`,
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            ...formData,
            site: Number(formData.site),
            email: formData.email.trim() || null,
            monthly_salary: Number(formData.monthly_salary).toFixed(2),
          }),
        }
      );

      if (!response.ok) {
        const errorData = await response.json();

        const message =
          typeof errorData === "object" && errorData !== null
            ? Object.entries(errorData)
                .map(([field, errors]) =>
                  `${field}: ${
                    Array.isArray(errors)
                      ? errors.join(", ")
                      : String(errors)
                  }`
                )
                .join("\n")
            : "Failed to update worker.";

        throw new Error(message);
      }

      showModal(
        "Success",
        "Worker updated successfully!",
        "success"
      );
    } catch (err) {
      showModal(
        "Error",
        err instanceof Error ? err.message : "Failed to update worker.",
        "error"
      );
    } finally {
      setSaving(false);
    }
  };

  const handleModalClose = () => {
    setModalOpen(false);

    if (modalType === "success") {
      navigate("/workers");
    }
  };

  if (loading) {
    return (
      <div className="common-page">
        <p>Loading worker details...</p>

        <Modal
          isOpen={modalOpen}
          title={modalTitle}
          message={modalMessage}
          type={modalType}
          onClose={handleModalClose}
        />
      </div>
    );
  }

  if (!formData.worker_name) {
    return (
      <div className="common-page">
        <Link
          to="/workers"
          className="common-btn common-btn-secondary"
        >
          Back to Workers
        </Link>

        <Modal
          isOpen={modalOpen}
          title={modalTitle}
          message={modalMessage}
          type={modalType}
          onClose={handleModalClose}
        />
      </div>
    );
  }

  return (
    <div className="common-page">
      <div className="common-header">
        <div>
          <h2>Edit Worker</h2>
          <p>Update worker information</p>
        </div>

        <Link
          to="/workers"
          className="common-btn common-btn-secondary"
        >
          Back to Workers
        </Link>
      </div>

      <div className="common-card">
        <form onSubmit={handleSubmit}>
          <div className="common-form-grid">
            <div>
              <label>Worker Name</label>
              <input
                name="worker_name"
                value={formData.worker_name}
                onChange={handleChange}
                required
              />
            </div>

            <div>
              <label>Mobile Number</label>
              <input
                name="mobile_number"
                value={formData.mobile_number}
                onChange={handleChange}
                required
              />
            </div>

            <div>
              <label>Email Address</label>
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
              />
            </div>

            <div>
              <label>Designation</label>
              <input
                name="designation"
                value={formData.designation}
                onChange={handleChange}
                required
              />
            </div>

            <div>
              <label>Assigned Site</label>
              <select
                name="site"
                value={formData.site}
                onChange={handleChange}
                required
              >
                <option value="">Select Site</option>

                {sites.map((site) => (
                  <option key={site.id} value={site.id}>
                    {site.site_name}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label>Monthly Salary</label>
              <input
                type="number"
                name="monthly_salary"
                value={formData.monthly_salary}
                onChange={handleChange}
                min="0.01"
                step="0.01"
                required
              />
            </div>

            <div>
              <label>Joining Date</label>
              <input
                type="date"
                name="joining_date"
                value={formData.joining_date}
                onChange={handleChange}
                required
              />
            </div>

            <div>
              <label>Status</label>
              <select
                name="status"
                value={formData.status}
                onChange={handleChange}
              >
                <option value="active">Active</option>
                <option value="inactive">Inactive</option>
              </select>
            </div>

            <div className="common-form-full">
              <label>Address</label>
              <textarea
                name="address"
                value={formData.address}
                onChange={handleChange}
                rows={3}
              />
            </div>
          </div>

          <button
            type="submit"
            className="common-btn common-btn-primary"
            disabled={saving}
          >
            {saving ? "Updating..." : "Update Worker"}
          </button>
        </form>
      </div>

      <Modal
        isOpen={modalOpen}
        title={modalTitle}
        message={modalMessage}
        type={modalType}
        onClose={handleModalClose}
      />
    </div>
  );
}

export default EditWorker;
