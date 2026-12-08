

import { Link } from "react-router-dom";

function AddUser() {
  return (
    <div className="common-page">
      <div className="common-header">
        <div>
          <h2>Add User</h2>
          <p>Create a new system user</p>
        </div>
      </div>

      <div className="common-card">
        <h3>User Information</h3>

        <form className="common-form">
          <div className="common-form-group">
            <label>Full Name</label>
            <input type="text" placeholder="Enter full name" />
          </div>

          <div className="common-form-group">
            <label>Username</label>
            <input type="text" placeholder="Enter username" />
          </div>

          <div className="common-form-group">
            <label>Email Address</label>
            <input type="email" placeholder="Enter email address" />
          </div>

          <div className="common-form-group">
            <label>Mobile Number</label>
            <input type="tel" placeholder="Enter mobile number" />
          </div>

          <div className="common-form-group">
            <label>Password</label>
            <input type="password" placeholder="Enter password" />
          </div>

          <div className="common-form-group">
            <label>Role</label>
            <select defaultValue="">
              <option value="" disabled>Select role</option>
              <option value="admin">Admin</option>
              <option value="manager">Manager</option>
              <option value="employee">Employee</option>
            </select>
          </div>

          <div className="common-form-group">
            <label>Assigned Site</label>
            <select defaultValue="">
              <option value="" disabled>Select site</option>
              <option value="site1">Indore Construction Site</option>
              <option value="site2">Bhopal Project Site</option>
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
            <Link to="/users" className="common-btn common-btn-secondary">
              Cancel
            </Link>

            <button
              type="button"
              className="common-btn common-btn-primary"
            >
              Create User
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default AddUser;
