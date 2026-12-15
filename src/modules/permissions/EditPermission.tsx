
import { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";

interface Permission {
  id: number;
  name: string;
  codename: string;
  description: string | null;
}

function EditPermission() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [name, setName] = useState("");
  const [codename, setCodename] = useState("");
  const [description, setDescription] = useState("");
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchPermission = async () => {
      const accessToken = sessionStorage.getItem("accessToken");

      if (!accessToken) {
        setError("Session expired. Please login again.");
        setLoading(false);
        return;
      }

      try {
        const response = await fetch(
          `http://127.0.0.1:8000/api/permissions/${id}/`,
          {
            headers: {
              Authorization: `Bearer ${accessToken}`,
            },
          }
        );

        const data: Permission = await response.json();

        if (!response.ok) {
          throw new Error("Unable to fetch permission.");
        }

        setName(data.name);
        setCodename(data.codename);
        setDescription(data.description || "");
      } catch (err) {
        console.error(err);
        setError("Unable to load permission details.");
      } finally {
        setLoading(false);
      }
    };

    fetchPermission();
  }, [id]);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    const accessToken = sessionStorage.getItem("accessToken");

    if (!accessToken) {
      setError("Session expired. Please login again.");
      return;
    }

    setSaving(true);
    setError("");

    try {
      const response = await fetch(
        `http://127.0.0.1:8000/api/permissions/${id}/`,
        {
          method: "PATCH",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${accessToken}`,
          },
          body: JSON.stringify({
            name,
            codename,
            description,
          }),
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(
          data.codename?.[0] ||
          data.name?.[0] ||
          data.detail ||
          "Unable to update permission."
        );
      }

      alert("Permission updated successfully!");
      navigate("/permissions");
    } catch (err) {
      console.error(err);
      setError(
        err instanceof Error
          ? err.message
          : "Unable to connect to the backend server."
      );
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return <div className="common-page">Loading permission...</div>;
  }

  return (
    <div className="common-page">
      <div className="common-header">
        <div>
          <h2>Edit Permission</h2>
          <p>Update system permission information</p>
        </div>
      </div>

      <div className="common-card">
        <h3>Permission Information</h3>

        {error && <p>{error}</p>}

        <form className="common-form" onSubmit={handleSubmit}>
          <div className="common-form-group">
            <label>Permission Name</label>
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
            />
          </div>

          <div className="common-form-group">
            <label>Codename</label>
            <input
              type="text"
              value={codename}
              onChange={(e) => setCodename(e.target.value)}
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
              to="/permissions"
              className="common-btn common-btn-secondary"
            >
              Cancel
            </Link>

            <button
              type="submit"
              className="common-btn common-btn-primary"
              disabled={saving}
            >
              {saving ? "Updating..." : "Update Permission"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default EditPermission;
