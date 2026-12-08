

import { Link } from "react-router-dom";

function AddSite() {
  return (
    <div className="common-page">
      <div className="common-header">
        <div>
          <h2>Add Site</h2>
          <p>Register a new construction site</p>
        </div>
      </div>

      <div className="common-card">
        <h3>Site Information</h3>

        <form className="common-form">
          <div className="common-form-group">
            <label>Site Name</label>
            <input type="text" placeholder="Enter site name" />
          </div>

          <div className="common-form-group">
            <label>Project</label>
            <select defaultValue="">
              <option value="" disabled>Select project</option>
              <option value="project1">Residential Building Project</option>
              <option value="project2">Commercial Complex Project</option>
              <option value="project3">Road Construction Project</option>
            </select>
          </div>

          <div className="common-form-group">
            <label>Site Location</label>
            <input type="text" placeholder="Enter site location" />
          </div>

          <div className="common-form-group">
            <label>Site Address</label>
            <textarea
              placeholder="Enter complete site address"
              rows={3}
            />
          </div>

          <div className="common-form-group">
            <label>Site Manager</label>
            <select defaultValue="">
              <option value="" disabled>Select site manager</option>
              <option value="manager1">Rahul Sharma</option>
              <option value="manager2">Amit Patel</option>
            </select>
          </div>

          <div className="common-form-group">
            <label>Start Date</label>
            <input type="date" />
          </div>

          <div className="common-form-group">
            <label>Expected Completion Date</label>
            <input type="date" />
          </div>

          <div className="common-form-group">
            <label>Status</label>
            <select defaultValue="active">
              <option value="active">Active</option>
              <option value="inactive">Inactive</option>
              <option value="completed">Completed</option>
            </select>
          </div>

          <div className="common-form-actions">
            <Link
              to="/sites"
              className="common-btn common-btn-secondary"
            >
              Cancel
            </Link>

            <button
              type="button"
              className="common-btn common-btn-primary"
            >
              Create Site
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default AddSite;
