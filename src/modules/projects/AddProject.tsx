
import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import Modal from "../../components/common/Modal";

interface Customer {
  id: number;
  customer_name: string;
}

interface ProjectForm {
  project_name: string;
  customer: string;
  project_location: string;
  project_budget: string;
  start_date: string;
  expected_completion_date: string;
  project_description: string;
  status: string;
}

type ModalType = "success" | "error";

function AddProject() {
  const navigate = useNavigate();

  const [customers, setCustomers] = useState<Customer[]>([]);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);

  const [modal, setModal] = useState({
    isOpen: false,
    title: "",
    message: "",
    type: "success" as ModalType,
  });

  const [formData, setFormData] = useState<ProjectForm>({
    project_name: "",
    customer: "",
    project_location: "",
    project_budget: "",
    start_date: "",
    expected_completion_date: "",
    project_description: "",
    status: "planning",
  });

  const showModal = (
    title: string,
    message: string,
    type: ModalType
  ) => {
    setModal({
      isOpen: true,
      title,
      message,
      type,
    });
  };

  const closeModal = () => {
    const shouldNavigate = modal.type === "success";

    setModal((previous) => ({
      ...previous,
      isOpen: false,
    }));

    if (shouldNavigate) {
      navigate("/projects");
    }
  };

  // Fetch customers from Django
  useEffect(() => {
    const fetchCustomers = async () => {
      const token = sessionStorage.getItem("accessToken");

      if (!token) {
        navigate("/login", { replace: true });
        return;
      }

      try {
        const response = await fetch(
          "http://127.0.0.1:8000/api/customers/",
          {
            headers: {
              Authorization: `Bearer ${token}`,
            },
          }
        );

        if (!response.ok) {
          throw new Error("Failed to fetch customers.");
        }

        const data = await response.json();
        setCustomers(data);
      } catch (err) {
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

    fetchCustomers();
  }, [navigate]);

  // Handle input changes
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

  // Submit project to Django
  const handleSubmit = async (
    e: React.FormEvent<HTMLFormElement>
  ) => {
    e.preventDefault();

    const token = sessionStorage.getItem("accessToken");

    if (!token) {
      navigate("/login", { replace: true });
      return;
    }

    setSubmitting(true);

    try {
      const response = await fetch(
        "http://127.0.0.1:8000/api/projects/",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
          },
          body: JSON.stringify({
            ...formData,
            customer: Number(formData.customer),
          }),
        }
      );

      if (!response.ok) {
        let errorMessage = "Failed to create project.";

        try {
          const errorData = await response.json();
          errorMessage =
            typeof errorData === "string"
              ? errorData
              : JSON.stringify(errorData);
        } catch {
          // Keep the default error message.
        }

        throw new Error(errorMessage);
      }

      showModal(
        "Success",
        "Project created successfully!",
        "success"
      );
    } catch (err) {
      showModal(
        "Creation Failed",
        err instanceof Error
          ? err.message
          : "Something went wrong.",
        "error"
      );
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="common-page">
      <div className="common-header">
        <div>
          <h2>Add Project</h2>
          <p>Create a new construction project</p>
        </div>
      </div>

      <div className="common-card">
        <h3>Project Information</h3>

        <form className="common-form" onSubmit={handleSubmit}>
          <div className="common-form-group">
            <label>Project Name</label>
            <input
              type="text"
              name="project_name"
              placeholder="Enter project name"
              value={formData.project_name}
              onChange={handleChange}
              required
            />
          </div>

          <div className="common-form-group">
            <label>Customer</label>
            <select
              name="customer"
              value={formData.customer}
              onChange={handleChange}
              required
              disabled={loading}
            >
              <option value="">
                {loading ? "Loading customers..." : "Select customer"}
              </option>

              {customers.map((customer) => (
                <option key={customer.id} value={customer.id}>
                  {customer.customer_name}
                </option>
              ))}
            </select>
          </div>

          <div className="common-form-group">
            <label>Project Location</label>
            <input
              type="text"
              name="project_location"
              placeholder="Enter project location"
              value={formData.project_location}
              onChange={handleChange}
              required
            />
          </div>

          <div className="common-form-group">
            <label>Project Budget (₹)</label>
            <input
              type="number"
              name="project_budget"
              placeholder="Enter project budget"
              value={formData.project_budget}
              onChange={handleChange}
              min="0"
              required
            />
          </div>

          <div className="common-form-group">
            <label>Start Date</label>
            <input
              type="date"
              name="start_date"
              value={formData.start_date}
              onChange={handleChange}
              required
            />
          </div>

          <div className="common-form-group">
            <label>Expected Completion Date</label>
            <input
              type="date"
              name="expected_completion_date"
              value={formData.expected_completion_date}
              onChange={handleChange}
              min={formData.start_date}
              required
            />
          </div>

          <div className="common-form-group common-full-width">
            <label>Project Description</label>
            <textarea
              name="project_description"
              placeholder="Enter project description"
              rows={4}
              value={formData.project_description}
              onChange={handleChange}
            />
          </div>

          <div className="common-form-group">
            <label>Status</label>
            <select
              name="status"
              value={formData.status}
              onChange={handleChange}
              required
            >
              <option value="planning">Planning</option>
              <option value="ongoing">Ongoing</option>
              <option value="completed">Completed</option>
              <option value="on-hold">On Hold</option>
            </select>
          </div>

          <div className="common-form-actions">
            <Link
              to="/projects"
              className="common-btn common-btn-secondary"
            >
              Cancel
            </Link>

            <button
              type="submit"
              className="common-btn common-btn-primary"
              disabled={loading || submitting || customers.length === 0}
            >
              {submitting ? "Creating..." : "Create Project"}
            </button>
          </div>
        </form>
      </div>

      <Modal
        isOpen={modal.isOpen}
        title={modal.title}
        message={modal.message}
        type={modal.type}
        onClose={closeModal}
      />
    </div>
  );
}

export default AddProject;
