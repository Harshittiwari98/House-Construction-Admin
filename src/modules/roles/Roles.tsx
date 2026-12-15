
import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";

interface Role {
  id: number;
  name: string;
  description: string | null;
  created_at: string;
  updated_at: string;
}

function Roles() {
  const navigate = useNavigate();

  const [roles, setRoles] = useState<Role[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [deletingId, setDeletingId] = useState<number | null>(null);

  useEffect(() => {
    const fetchRoles = async () => {
      const accessToken = sessionStorage.getItem("accessToken");

      if (!accessToken) {
        setError("Session expired. Please login again.");
        setLoading(false);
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
          throw new Error("Unable to fetch roles.");
        }

        setRoles(data);
      } catch (err) {
        console.error(err);
        setError("Unable to load roles from the server.");
      } finally {
        setLoading(false);
      }
    };

    fetchRoles();
  }, []);

  const handleDelete = async (role: Role) => {
    const confirmed = window.confirm(
      `Are you sure you want to delete the "${role.name}" role?`
    );

    if (!confirmed) return;

    const accessToken = sessionStorage.getItem("accessToken");

    if (!accessToken) {
      navigate("/login");
      return;
    }

    setDeletingId(role.id);
    setError("");

    try {
      const response = await fetch(
        `http://127.0.0.1:8000/api/roles/${role.id}/`,
        {
          method: "DELETE",
          headers: {
            Authorization: `Bearer ${accessToken}`,
          },
        }
      );

      if (!response.ok) {
        const data = await response.json();
        setError(
          data.detail || "Unable to delete this role."
        );
        return;
      }

      setRoles((previousRoles) =>
        previousRoles.filter((item) => item.id !== role.id)
      );

      alert("Role deleted successfully!");
    } catch (err) {
      console.error(err);
      setError("Unable to connect to the backend server.");
    } finally {
      setDeletingId(null);
    }
  };

  return (
    <div className="common-page">
      <div className="common-header">
        <div>
          <h2>Role Management</h2>
          <p>Manage system roles and responsibilities</p>
        </div>

        <Link to="/roles/add" className="common-btn common-btn-primary">
          + Add Role
        </Link>
      </div>

      <div className="common-card">
        <div className="common-section-header">
          <h3>All Roles</h3>
        </div>

        {error && <p>{error}</p>}

        {loading ? (
          <p>Loading roles...</p>
        ) : (
          <div className="common-table-wrapper">
            <table className="common-table">
              <thead>
                <tr>
                  <th>ID</th>
                  <th>Role Name</th>
                  <th>Description</th>
                  <th>Actions</th>
                </tr>
              </thead>

              <tbody>
                {roles.length > 0 ? (
                  roles.map((role) => (
                    <tr key={role.id}>
                      <td>{role.id}</td>
                      <td>{role.name}</td>
                      <td>{role.description || "-"}</td>
                      <td>
                        <Link
                          to={`/roles/edit/${role.id}`}
                          className="common-btn common-btn-secondary"
                        >
                          Edit
                        </Link>{" "}

                        <button
                          type="button"
                          className="common-btn common-btn-primary"
                          onClick={() => handleDelete(role)}
                          disabled={deletingId === role.id}
                        >
                          {deletingId === role.id
                            ? "Deleting..."
                            : "Delete"}
                        </button>
                      </td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan={4}>No roles found.</td>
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

export default Roles;
