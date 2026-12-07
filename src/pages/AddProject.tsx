

import { Link } from "react-router-dom";

function AddProject() {
  return (
    <div className="common-page">
      <div className="common-header">
        <div>
          <h2>Add Project</h2>
          <p>Create a new construction project</p>
        </div>
      </div>

      <div className="common-card">
        <h3>Project Information</h3>

        <form className="common-form">
          <div className="common-form-group">
            <label>Project Name</label>
            <input type="text" placeholder="Enter project name" />
          </div>

          <div className="common-form-group">
            <label>Customer</label>
            <select defaultValue="">
              <option value="" disabled>Select customer</option>
              <option value="customer1">Rahul Sharma</option>
              <option value="customer2">Priya Verma</option>
              <option value="customer3">Amit Patel</option>
            </select>
          </div>

          <div className="common-form-group">
            <label>Project Location</label>
            <input type="text" placeholder="Enter project location" />
          </div>

          <div className="common-form-group">
            <label>Project Budget (₹)</label>
            <input type="number" placeholder="Enter project budget" />
          </div>

          <div className="common-form-group">
            <label>Start Date</label>
            <input type="date" />
          </div>

          <div className="common-form-group">
            <label>Expected Completion Date</label>
            <input type="date" />
          </div>

          <div className="common-form-group common-full-width">
            <label>Project Description</label>
            <textarea
              placeholder="Enter project description"
              rows={4}
            />
          </div>

          <div className="common-form-group">
            <label>Status</label>
            <select defaultValue="planning">
              <option value="planning">Planning</option>
              <option value="ongoing">Ongoing</option>
              <option value="completed">Completed</option>
              <option value="on-hold">On Hold</option>
            </select>
          </div>

          <div className="common-form-actions">
            <Link
              to="/projects"
              className="common-btn common-btn-secondary"
            >
              Cancel
            </Link>

            <button
              type="button"
              className="common-btn common-btn-primary"
            >
              Create Project
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default AddProject;
