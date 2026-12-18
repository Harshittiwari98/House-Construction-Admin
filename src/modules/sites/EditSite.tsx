
import { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import Modal from "../../components/common/Modal";

interface Project {
  id: number;
  project_name: string;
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
}

type ModalType = "success" | "error";

function EditSite() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [projects, setProjects] = useState<Project[]>([]);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);

  const [modal, setModal] = useState({
    isOpen: false,
    title: "",
    message: "",
    type: "success" as ModalType,
  });

  const [formData, setFormData] = useState({
    site_name: "",
    project: "",
    site_address: "",
    city: "",
    state: "",
    pin_code: "",
    status: "active",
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
    const wasSuccess = modal.type === "success";

    setModal((previous) => ({
      ...previous,
      isOpen: false,
    }));

    if (wasSuccess) {
      navigate(`/sites/view/${id}`, { replace: true });
    }
  };

  // Fetch site and project information
  useEffect(() => {
    const fetchSite = async () => {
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
          fetch(`http://127.0.0.1:8000/api/sites/${id}/`, { headers }),
          fetch("http://127.0.0.1:8000/api/projects/", { headers }),
        ]);

        if (!siteResponse.ok || !projectResponse.ok) {
          throw new Error("Failed to fetch site information.");
        }

        const siteData: Site = await siteResponse.json();
        const projectData: Project[] = await projectResponse.json();

        setProjects(projectData);

        setFormData({
          site_name: siteData.site_name,
          project: String(siteData.project),
          site_address: siteData.site_address,
          city: siteData.city,
          state: siteData.state,
          pin_code: siteData.pin_code,
          status: siteData.status,
        });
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

    fetchSite();
  }, [id, navigate]);

  const handleChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement
    >
  ) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  // Update site
  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    const token = sessionStorage.getItem("accessToken");

    if (!token) {
      navigate("/login", { replace: true });
      return;
    }

    setSubmitting(true);

    try {
      const response = await fetch(
        `http://127.0.0.1:8000/api/sites/${id}/`,
        {
          method: "PATCH",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
          },
          body: JSON.stringify({
            ...formData,
            project: Number(formData.project),
          }),
        }
      );

      const data = await response.json().catch(() => null);

      if (!response.ok) {
        const errorMessage = data
          ? typeof data === "string"
            ? data
            : JSON.stringify(data)
          : "Failed to update site.";

        throw new Error(errorMessage);
      }

      showModal(
        "Success",
        "Site updated successfully!",
        "success"
      );
    } catch (err) {
      console.error(err);

      showModal(
        "Update Failed",
        err instanceof Error
          ? err.message
          : "Something went wrong.",
        "error"
      );
    } finally {
      setSubmitting(false);
    }
  };

  if (loading) {
    return (
      <>
        <div className="common-page">
          Loading site information...
        </div>

        <Modal
          isOpen={modal.isOpen}
          title={modal.title}
          message={modal.message}
          type={modal.type}
          onClose={closeModal}
        />
      </>
    );
  }

  return (
    <div className="common-page">
      <div className="common-header">
        <div>
          <h2>Edit Site</h2>
          <p>Update construction site information</p>
        </div>
      </div>

      <div className="common-card">
        <h3>Site Information</h3>

        <form className="common-form" onSubmit={handleSubmit}>
          <div className="common-form-group">
            <label>Site Name</label>
            <input
              type="text"
              name="site_name"
              value={formData.site_name}
              onChange={handleChange}
              required
            />
          </div>

          <div className="common-form-group">
            <label>Project</label>
            <select
              name="project"
              value={formData.project}
              onChange={handleChange}
              required
            >
              <option value="">Select project</option>

              {projects.map((project) => (
                <option key={project.id} value={project.id}>
                  {project.project_name}
                </option>
              ))}
            </select>
          </div>

          <div className="common-form-group">
            <label>Site Address</label>
            <textarea
              name="site_address"
              rows={3}
              value={formData.site_address}
              onChange={handleChange}
              required
            />
          </div>

          <div className="common-form-group">
            <label>City</label>
            <input
              type="text"
              name="city"
              value={formData.city}
              onChange={handleChange}
              required
            />
          </div>

          <div className="common-form-group">
            <label>State</label>
            <input
              type="text"
              name="state"
              value={formData.state}
              onChange={handleChange}
              required
            />
          </div>

          <div className="common-form-group">
            <label>PIN Code</label>
            <input
              type="text"
              name="pin_code"
              value={formData.pin_code}
              onChange={handleChange}
              required
            />
          </div>

          <div className="common-form-group">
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

          <div className="common-form-actions">
            <Link
              to={`/sites/view/${id}`}
              className="common-btn common-btn-secondary"
            >
              Cancel
            </Link>

            <button
              type="submit"
              className="common-btn common-btn-primary"
              disabled={submitting}
            >
              {submitting ? "Updating..." : "Update Site"}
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

export default EditSite;
