
import { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import Modal from "../../components/common/Modal";

interface Role {
  id: number;
  name: string;
  description: string | null;
}

interface UserFormData {
  name: string;
  username: string;
  email: string;
  phone_number: string;
  role_fk: string;
  status: string;
}

type ModalType = "success" | "error" | "confirm";

interface ModalState {
  isOpen: boolean;
  title: string;
  message: string;
  type: ModalType;
}

function EditUser() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [roles, setRoles] = useState<Role[]>([]);

  const [formData, setFormData] = useState<UserFormData>({
    name: "",
    username: "",
    email: "",
    phone_number: "",
    role_fk: "",
    status: "active",
  });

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
      navigate("/users");
    }
  };

  useEffect(() => {
    const fetchData = async () => {
      const accessToken = sessionStorage.getItem("accessToken");

      if (!accessToken) {
        navigate("/login", { replace: true });
        return;
      }

      try {
        // Fetch available roles
        const rolesResponse = await fetch(
          "http://127.0.0.1:8000/api/roles/",
          {
            headers: {
              Authorization: `Bearer ${accessToken}`,
            },
          }
        );

        if (!rolesResponse.ok) {
          throw new Error("Unable to fetch roles.");
        }

        const rolesData = await rolesResponse.json();
        setRoles(rolesData);

        // Fetch existing user
        const userResponse = await fetch(
          `http://127.0.0.1:8000/api/accounts/users/${id}/`,
          {
            headers: {
              Authorization: `Bearer ${accessToken}`,
            },
          }
        );

        if (!userResponse.ok) {
          throw new Error("Unable to fetch user details.");
        }

        const user = await userResponse.json();

        setFormData({
          name: user.name || "",
          username: user.username || "",
          email: user.email || "",
          phone_number: user.phone_number || "",
          role_fk: user.role_fk ? String(user.role_fk) : "",
          status: user.is_active ? "active" : "inactive",
        });

      } catch (err) {
        console.error(err);

        showModal(
          "Loading Failed",
          "Unable to load user details or roles. Please try again.",
          "error"
        );
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, [id, navigate]);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>
  ) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = async (
    e: React.FormEvent<HTMLFormElement>
  ) => {
    e.preventDefault();

    const accessToken = sessionStorage.getItem("accessToken");

    if (!accessToken) {
      navigate("/login", { replace: true });
      return;
    }

    if (!formData.role_fk) {
      showModal(
        "Validation Error",
        "Please select a role.",
        "error"
      );
      return;
    }

    setSaving(true);

    try {
      const response = await fetch(
        `http://127.0.0.1:8000/api/accounts/users/${id}/`,
        {
          method: "PATCH",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${accessToken}`,
          },
          body: JSON.stringify({
            name: formData.name,
            username: formData.username,
            email: formData.email,
            phone_number: formData.phone_number || null,
            role_fk: Number(formData.role_fk),
            is_active: formData.status === "active",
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
        "User updated successfully!",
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
    return <div className="common-page">Loading user details...</div>;
  }

  return (
    <div className="common-page">
      <div className="common-header">
        <div>
          <h2>Edit User</h2>
          <p>Update system user information</p>
        </div>
      </div>

      <div className="common-card">
        <h3>User Information</h3>

        <form className="common-form" onSubmit={handleSubmit}>
          <div className="common-form-group">
            <label>Full Name</label>
            <input
              type="text"
              name="name"
              value={formData.name}
              onChange={handleChange}
              required
            />
          </div>

          <div className="common-form-group">
            <label>Username</label>
            <input
              type="text"
              name="username"
              value={formData.username}
              onChange={handleChange}
              required
            />
          </div>

          <div className="common-form-group">
            <label>Email Address</label>
            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              required
            />
          </div>

          <div className="common-form-group">
            <label>Mobile Number</label>
            <input
              type="tel"
              name="phone_number"
              value={formData.phone_number}
              onChange={handleChange}
            />
          </div>

          <div className="common-form-group">
            <label>Role</label>
            <select
              name="role_fk"
              value={formData.role_fk}
              onChange={handleChange}
              required
            >
              <option value="">Select role</option>

              {roles.map((role) => (
                <option key={role.id} value={role.id}>
                  {role.name}
                </option>
              ))}
            </select>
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
              to="/users"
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

export default EditUser;
