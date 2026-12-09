
import { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";

interface UserFormData {
  name: string;
  username: string;
  email: string;
  phone_number: string;
  role: string;
  status: string;
}

function EditUser() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [formData, setFormData] = useState<UserFormData>({
    name: "",
    username: "",
    email: "",
    phone_number: "",
    role: "employee",
    status: "active",
  });

  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchUser = async () => {
      const accessToken = sessionStorage.getItem("accessToken");

      if (!accessToken) {
        navigate("/login");
        return;
      }

      try {
        const response = await fetch(
          `http://127.0.0.1:8000/api/accounts/users/${id}/`,
          {
            headers: {
              Authorization: `Bearer ${accessToken}`,
            },
          }
        );

        if (!response.ok) {
          throw new Error("Unable to fetch user details.");
        }

        const user = await response.json();

        setFormData({
          name: user.name || "",
          username: user.username || "",
          email: user.email || "",
          phone_number: user.phone_number || "",
          role: user.role || "employee",
          status: user.is_active ? "active" : "inactive",
        });
      } catch (err) {
        console.error(err);
        setError("Unable to load user details.");
      } finally {
        setLoading(false);
      }
    };

    fetchUser();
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

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    const accessToken = sessionStorage.getItem("accessToken");

    if (!accessToken) {
      navigate("/login");
      return;
    }

    setSaving(true);
    setError("");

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
            role: formData.role,
            is_active: formData.status === "active",
          }),
        }
      );

      const data = await response.json();

      if (!response.ok) {
        setError(JSON.stringify(data));
        return;
      }

      alert("User updated successfully!");
      navigate("/users");
    } catch (err) {
      console.error(err);
      setError("Unable to connect to the backend server.");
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

        {error && <p>{error}</p>}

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
            <select name="role" value={formData.role} onChange={handleChange}>
              <option value="admin">Admin</option>
              <option value="manager">Manager</option>
              <option value="employee">Employee</option>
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
            <Link to="/users" className="common-btn common-btn-secondary">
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
    </div>
  );
}

export default EditUser;
