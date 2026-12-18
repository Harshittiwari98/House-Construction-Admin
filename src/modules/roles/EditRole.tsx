
import { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import Modal from "../../components/common/Modal";

type ModalType = "success" | "error" | "confirm";

interface ModalState {
  isOpen: boolean;
  title: string;
  message: string;
  type: ModalType;
}

function EditRole() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  const [modal, setModal] = useState<ModalState>({
    isOpen: false,
    title: "",
    message: "",
    type: "success",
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

    setModal((prev) => ({
      ...prev,
      isOpen: false,
    }));

    if (shouldNavigate) {
      navigate("/roles");
    }
  };

  useEffect(() => {
    const fetchRole = async () => {
      const accessToken = sessionStorage.getItem("accessToken");

      if (!accessToken) {
        navigate("/login", { replace: true });
        return;
      }

      try {
        const response = await fetch(
          `http://127.0.0.1:8000/api/roles/${id}/`,
          {
            headers: {
              Authorization: `Bearer ${accessToken}`,
            },
          }
        );

        const data = await response.json();

        if (!response.ok) {
          throw new Error("Unable to fetch role details.");
        }

        setName(data.name || "");
        setDescription(data.description || "");
      } catch (err) {
        console.error(err);

        showModal(
          "Loading Failed",
          "Unable to load role details. Please try again.",
          "error"
        );
      } finally {
        setLoading(false);
      }
    };

    fetchRole();
  }, [id, navigate]);

  const handleSubmit = async (
    e: React.FormEvent<HTMLFormElement>
  ) => {
    e.preventDefault();

    const accessToken = sessionStorage.getItem("accessToken");

    if (!accessToken) {
      navigate("/login", { replace: true });
      return;
    }

    setSaving(true);

    try {
      const response = await fetch(
        `http://127.0.0.1:8000/api/roles/${id}/`,
        {
          method: "PATCH",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${accessToken}`,
          },
          body: JSON.stringify({
            name: name.trim(),
            description: description.trim(),
          }),
        }
      );

      const data = await response.json();

      if (!response.ok) {
        showModal(
          "Update Failed",
          JSON.stringify(data, null, 2),
          "error"
        );
        return;
      }

      showModal(
        "Success",
        "Role updated successfully!",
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
      setSaving(false);
    }
  };

  if (loading) {
    return <div className="common-page">Loading role details...</div>;
  }

  return (
    <div className="common-page">
      <div className="common-header">
        <div>
          <h2>Edit Role</h2>
          <p>Update system role information</p>
        </div>
      </div>

      <div className="common-card">
        <h3>Role Information</h3>

        <form className="common-form" onSubmit={handleSubmit}>
          <div className="common-form-group">
            <label>Role Name</label>
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
            />
          </div>

          <div className="common-form-group common-full-width">
            <label>Description</label>
            <textarea
              rows={4}
              value={description}
              onChange={(e) => setDescription(e.target.value)}
            />
          </div>

          <div className="common-form-actions">
            <Link
              to="/roles"
              className="common-btn common-btn-secondary"
            >
              Cancel
            </Link>

            <button
              type="submit"
              className="common-btn common-btn-primary"
              disabled={saving}
            >
              {saving ? "Saving..." : "Save Changes"}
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

export default EditRole;
