

import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

function AddRole() {
  const navigate = useNavigate();

  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    const accessToken = sessionStorage.getItem("accessToken");

    if (!accessToken) {
      alert("Session expired. Please login again.");
      navigate("/login");
      return;
    }

    setLoading(true);
    setError("");

    try {
      const response = await fetch(
        "http://127.0.0.1:8000/api/roles/",
        {
          method: "POST",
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

      alert("Role created successfully!");
      navigate("/roles");
    } catch (err) {
      console.error(err);
      setError("Unable to connect to the backend server.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="common-page">
      <div className="common-header">
        <div>
          <h2>Add Role</h2>
          <p>Create a new system role</p>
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
              placeholder="Enter role name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
            />
          </div>

          <div className="common-form-group common-full-width">
            <label>Description</label>
            <textarea
              placeholder="Enter role description"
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
              disabled={loading}
            >
              {loading ? "Creating..." : "Create Role"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default AddRole;
