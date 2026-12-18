
import { Link, useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";
import Modal from "../../components/common/Modal";

interface Role {
  id: number;
  name: string;
  description: string | null;
}

type ModalType = "success" | "error" | "confirm";

interface ModalState {
  isOpen: boolean;
  title: string;
  message: string;
  type: ModalType;
  onConfirm?: () => void;
  onCloseAction?: () => void;
}

function AddUser() {
  const navigate = useNavigate();

  const [roles, setRoles] = useState<Role[]>([]);
  const [rolesLoading, setRolesLoading] = useState(true);
  const [loading, setLoading] = useState(false);

  const [modal, setModal] = useState<ModalState>({
    isOpen: false,
    title: "",
    message: "",
    type: "success",
  });

  const showModal = (
    type: ModalType,
    title: string,
    message: string,
    onCloseAction?: () => void
  ) => {
    setModal({
      isOpen: true,
      title,
      message,
      type,
      onCloseAction,
    });
  };

  const closeModal = () => {
    const action = modal.onCloseAction;

    setModal((prev) => ({
      ...prev,
      isOpen: false,
    }));

    if (action) {
      action();
    }
  };

  const [formData, setFormData] = useState({
    name: "",
    username: "",
    email: "",
    phone_number: "",
    password: "",
    role_fk: "",
    permanent_address: "",
    city: "",
    state: "",
    pin_code: "",
    status: "active",
  });

  // Fetch roles from Django API
  useEffect(() => {
    const fetchRoles = async () => {
      const accessToken = sessionStorage.getItem("accessToken");

      if (!accessToken) {
        showModal(
          "error",
          "Session Expired",
          "Please login again.",
          () => navigate("/login")
        );
        setRolesLoading(false);
        return;
      }

      try {
        const response = await fetch(
          "http://127.0.0.1:8000/api/roles/",
          {
            headers: {
              Authorization: `Bearer ${accessToken}`,
            },
          }
        );

        const data = await response.json();

        if (!response.ok) {
          showModal(
            "error",
            "Unable to Load Roles",
            JSON.stringify(data, null, 2)
          );
          return;
        }

        setRoles(data);
      } catch (error) {
        console.error("Error fetching roles:", error);

        showModal(
          "error",
          "Error",
          "Unable to load roles. Please try again."
        );
      } finally {
        setRolesLoading(false);
      }
    };

    fetchRoles();
  }, [navigate]);

  // Handle input changes
  const handleChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement
    >
  ) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  // Submit user data to Django API
  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    const accessToken = sessionStorage.getItem("accessToken");

    if (!accessToken) {
      showModal(
        "error",
        "Session Expired",
        "Please login again.",
        () => navigate("/login")
      );
      return;
    }

    if (!formData.role_fk) {
      showModal(
        "error",
        "Role Required",
        "Please select a role before creating the user."
      );
      return;
    }

    setLoading(true);

    try {
      const response = await fetch(
        "http://127.0.0.1:8000/api/accounts/users/",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${accessToken}`,
          },
          body: JSON.stringify({
            name: formData.name,
            username: formData.username,
            email: formData.email,
            phone_number: formData.phone_number,
            password: formData.password,
            role_fk: Number(formData.role_fk),
            permanent_address: formData.permanent_address,
            city: formData.city,
            state: formData.state,
            pin_code: formData.pin_code,
            is_active: formData.status === "active",
          }),
        }
      );

      const data = await response.json();

      if (!response.ok) {
        showModal(
          "error",
          "User Creation Failed",
          JSON.stringify(data, null, 2)
        );
        return;
      }

      showModal(
        "success",
        "Success",
        "User created successfully!",
        () => navigate("/users")
      );

    } catch (error) {
      console.error("Error creating user:", error);

      showModal(
        "error",
        "Server Error",
        "Unable to connect to the backend server."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="common-page">
      <div className="common-header">
        <div>
          <h2>Add User</h2>
          <p>Create a new employee account</p>
        </div>
      </div>

      <div className="common-card">
        <h3>Employee Information</h3>

        <form
          className="common-form"
          onSubmit={handleSubmit}
          autoComplete="off"
        >
          <div className="common-form-group">
            <label>Full Name</label>
            <input
              type="text"
              name="name"
              value={formData.name}
              onChange={handleChange}
              placeholder="Enter full name"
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
              placeholder="Enter username"
              autoComplete="off"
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
              placeholder="Enter email address"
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
              placeholder="Enter mobile number"
            />
          </div>

          <div className="common-form-group">
            <label>Password</label>
            <input
              type="password"
              name="password"
              value={formData.password}
              onChange={handleChange}
              placeholder="Enter password"
              autoComplete="new-password"
              required
            />
          </div>

          <div className="common-form-group">
            <label>Role</label>
            <select
              name="role_fk"
              value={formData.role_fk}
              onChange={handleChange}
              required
              disabled={rolesLoading}
            >
              <option value="">
                {rolesLoading ? "Loading roles..." : "Select role"}
              </option>

              {roles.map((role) => (
                <option key={role.id} value={role.id}>
                  {role.name}
                </option>
              ))}
            </select>
          </div>

          <h3>Permanent Address</h3>

          <div className="common-form-group full-width">
            <label>Address</label>
            <textarea
              name="permanent_address"
              value={formData.permanent_address}
              onChange={handleChange}
              placeholder="Enter permanent address"
              rows={3}
            />
          </div>

          <div className="common-form-group full-width">
            <label>City</label>
            <input
              type="text"
              name="city"
              value={formData.city}
              onChange={handleChange}
              placeholder="Enter city"
            />
          </div>

          <div className="common-form-group full-width">
            <label>State</label>
            <input
              type="text"
              name="state"
              value={formData.state}
              onChange={handleChange}
              placeholder="Enter state"
            />
          </div>

          <div className="common-form-group full-width">
            <label>PIN Code</label>
            <input
              type="text"
              name="pin_code"
              value={formData.pin_code}
              onChange={handleChange}
              placeholder="Enter PIN code"
              maxLength={10}
            />
          </div>

          <div className="common-form-group full-width">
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
              disabled={loading || rolesLoading}
            >
              {loading ? "Creating..." : "Create User"}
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
        onConfirm={modal.onConfirm}
      />
    </div>
  );
}

export default AddUser;
