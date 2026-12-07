

import { Link } from "react-router-dom";

function AddRole() {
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

        <form className="common-form">
          <div className="common-form-group">
            <label>Role Name</label>
            <input type="text" placeholder="Enter role name" />
          </div>

          <div className="common-form-group common-full-width">
            <label>Description</label>
            <textarea
              placeholder="Enter role description"
              rows={4}
            />
          </div>

          <div className="common-form-group">
            <label>Status</label>
            <select defaultValue="active">
              <option value="active">Active</option>
              <option value="inactive">Inactive</option>
            </select>
          </div>

          <div className="common-form-actions">
            <Link to="/roles" className="common-btn common-btn-secondary">
              Cancel
            </Link>

            <button
              type="button"
              className="common-btn common-btn-primary"
            >
              Create Role
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default AddRole;
