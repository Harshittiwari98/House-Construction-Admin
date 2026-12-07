

import { Link } from "react-router-dom";

function AddPermission() {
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

        <form className="common-form">
          <div className="common-form-group">
            <label>Permission Name</label>
            <input
              type="text"
              placeholder="Enter permission name"
            />
          </div>

          <div className="common-form-group">
            <label>Module</label>
            <select defaultValue="">
              <option value="" disabled>Select module</option>
              <option value="users">User Management</option>
              <option value="roles">Role Management</option>
              <option value="projects">Project Management</option>
              <option value="customers">Customer Management</option>
              <option value="payments">Payment Management</option>
            </select>
          </div>

          <div className="common-form-group common-full-width">
            <label>Description</label>
            <textarea
              placeholder="Enter permission description"
              rows={4}
            />
          </div>

          <div className="common-form-group">
            <label>Permission Type</label>
            <select defaultValue="">
              <option value="" disabled>Select permission type</option>
              <option value="view">View</option>
              <option value="create">Create</option>
              <option value="edit">Edit</option>
              <option value="delete">Delete</option>
            </select>
          </div>

          <div className="common-form-group">
            <label>Status</label>
            <select defaultValue="active">
              <option value="active">Active</option>
              <option value="inactive">Inactive</option>
            </select>
          </div>

          <div className="common-form-actions">
            <Link
              to="/permissions"
              className="common-btn common-btn-secondary"
            >
              Cancel
            </Link>

            <button
              type="button"
              className="common-btn common-btn-primary"
            >
              Create Permission
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default AddPermission;

