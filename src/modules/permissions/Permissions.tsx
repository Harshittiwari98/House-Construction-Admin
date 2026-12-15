
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

interface Permission {
  id: number;
  name: string;
  codename: string;
  description: string | null;
  created_at: string;
  updated_at: string;
}

function Permissions() {
  const [permissions, setPermissions] = useState<Permission[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [deletingId, setDeletingId] = useState<number | null>(null);

  const handleDelete = async (permission: Permission) => {
    const confirmed = window.confirm(
      `Are you sure you want to delete "${permission.name}"?`
    );

    if (!confirmed) return;

    const accessToken = sessionStorage.getItem("accessToken");

    if (!accessToken) {
      setError("Session expired. Please login again.");
      return;
    }

    setDeletingId(permission.id);
    setError("");

    try {
      const response = await fetch(
        `http://127.0.0.1:8000/api/permissions/${permission.id}/`,
        {
          method: "DELETE",
          headers: {
            Authorization: `Bearer ${accessToken}`,
          },
        }
      );

      if (!response.ok) {
        const data = await response.json();
        throw new Error(data.detail || "Unable to delete permission.");
      }

      setPermissions((previousPermissions) =>
        previousPermissions.filter(
          (item) => item.id !== permission.id
        )
      );

      alert("Permission deleted successfully!");
    } catch (err) {
      console.error(err);
      setError(
        err instanceof Error
          ? err.message
          : "Unable to connect to the backend server."
      );
    } finally {
      setDeletingId(null);
    }
  };

  useEffect(() => {
    const fetchPermissions = async () => {
      const accessToken = sessionStorage.getItem("accessToken");

      if (!accessToken) {
        setError("Session expired. Please login again.");
        setLoading(false);
        return;
      }

      try {
        const response = await fetch(
          "http://127.0.0.1:8000/api/permissions/",
          {
            headers: {
              Authorization: `Bearer ${accessToken}`,
            },
          }
        );

        const data = await response.json();

        if (!response.ok) {
          throw new Error("Unable to fetch permissions.");
        }

        setPermissions(data);
      } catch (err) {
        console.error(err);
        setError("Unable to load permissions from the server.");
      } finally {
        setLoading(false);
      }
    };

    fetchPermissions();
  }, []);

  return (
    <div className="common-page">
      <div className="common-header">
        <div>
          <h2>Permission Management</h2>
          <p>Manage system permissions and access rights</p>
        </div>

        <Link
          to="/permissions/add"
          className="common-btn common-btn-primary"
        >
          + Add Permission
        </Link>
      </div>

      <div className="common-card">
        <div className="common-section-header">
          <h3>All Permissions</h3>
        </div>

        {error && <p>{error}</p>}

        {loading ? (
          <p>Loading permissions...</p>
        ) : (
          <div className="common-table-wrapper">
            <table className="common-table">
              <thead>
                <tr>
                  <th>ID</th>
                  <th>Permission Name</th>
                  <th>Codename</th>
                  <th>Description</th>
                  <th>Actions</th>
                </tr>
              </thead>

              <tbody>
                {permissions.length > 0 ? (
                  permissions.map((permission) => (
                    <tr key={permission.id}>
                      <td>{permission.id}</td>
                      <td>{permission.name}</td>
                      <td>{permission.codename}</td>
                      <td>{permission.description || "-"}</td>
                      <td>
                        <Link
                          to={`/permissions/edit/${permission.id}`}
                          className="common-btn common-btn-secondary"
                        >
                          Edit
                        </Link>
                        <button
                          type="button"
                          className="common-btn common-btn-primary"
                          onClick={() => handleDelete(permission)}
                          disabled={deletingId === permission.id}
                        >
                          {deletingId === permission.id ? "Deleting..." : "Delete"}
                        </button>
                      </td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan={5}>No permissions found.</td>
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

export default Permissions;
