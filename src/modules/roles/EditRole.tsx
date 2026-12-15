
import { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";

function EditRole() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchRole = async () => {
      const accessToken = sessionStorage.getItem("accessToken");

      if (!accessToken) {
        navigate("/login");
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
        setError("Unable to load role details.");
      } finally {
        setLoading(false);
      }
    };

    fetchRole();
  }, [id, navigate]);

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
        setError(JSON.stringify(data));
        return;
      }

      alert("Role updated successfully!");
      navigate("/roles");
    } catch (err) {
      console.error(err);
      setError("Unable to connect to the backend server.");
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

        {error && <p>{error}</p>}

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
            <Link to="/roles" className="common-btn common-btn-secondary">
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

export default EditRole;
