
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

function AddPermission() {
  const navigate = useNavigate();

  const [name, setName] = useState("");
  const [codename, setCodename] = useState("");
  const [description, setDescription] = useState("");
  const [error, setError] = useState("");
  const [saving, setSaving] = useState(false);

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
        "http://127.0.0.1:8000/api/permissions/",
        {
          method: "POST",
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
          "Unable to create permission."
        );
      }

      alert("Permission created successfully!");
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

  return (
    <div className="common-page">
      <div className="common-header">
        <div>
          <h2>Add Permission</h2>
          <p>Create a new system permission</p>
        </div>
      </div>

      <div className="common-card">
        <h3>Permission Information</h3>

        <form className="common-form" onSubmit={handleSubmit}>
          <div className="common-form-group">
            <label>Permission Name</label>
            <input
              type="text"
              placeholder="Enter permission name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
            />
          </div>

          <div className="common-form-group">
            <label>Codename</label>
            <input
              type="text"
              placeholder="Example: add_user"
              value={codename}
              onChange={(e) => setCodename(e.target.value)}
              required
            />
          </div>

          <div className="common-form-group common-full-width">
            <label>Description</label>
            <textarea
              placeholder="Enter permission description"
              rows={4}
              value={description}
              onChange={(e) => setDescription(e.target.value)}
            />
          </div>

          {error && (
            <p className="common-full-width">{error}</p>
          )}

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
              {saving ? "Creating..." : "Create Permission"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default AddPermission;
