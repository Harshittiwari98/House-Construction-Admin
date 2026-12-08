

import { Link } from "react-router-dom";

function AddCustomer() {
  return (
    <div className="common-page">
      <div className="common-header">
        <div>
          <h2>Add Customer</h2>
          <p>Register a new construction customer</p>
        </div>
      </div>

      <div className="common-card">
        <h3>Customer Information</h3>

        <form className="common-form">
          <div className="common-form-group">
            <label>Customer Name</label>
            <input type="text" placeholder="Enter customer name" />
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
            <label>Alternate Mobile Number</label>
            <input type="tel" placeholder="Enter alternate mobile number" />
          </div>

          <div className="common-form-group">
            <label>Address</label>
            <textarea
              placeholder="Enter complete address"
              rows={3}
            />
          </div>

          <div className="common-form-group">
            <label>City</label>
            <input type="text" placeholder="Enter city" />
          </div>

          <div className="common-form-group">
            <label>State</label>
            <input type="text" placeholder="Enter state" />
          </div>

          <div className="common-form-group">
            <label>PIN Code</label>
            <input type="text" placeholder="Enter PIN code" />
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
              to="/customers"
              className="common-btn common-btn-secondary"
            >
              Cancel
            </Link>

            <button
              type="button"
              className="common-btn common-btn-primary"
            >
              Create Customer
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default AddCustomer;
