
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

function AddCustomer() {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    customer_name: "",
    email: "",
    mobile_number: "",
    alternate_mobile: "",
    address: "",
    city: "",
    state: "",
    pin_code: "",
    status: "active",
  });

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
    >
  ) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    try {
      const token = sessionStorage.getItem("accessToken");

      const response = await fetch(
        "http://127.0.0.1:8000/api/customers/",
        {
          method: "POST",
          headers: {
            Authorization: `Bearer ${token}`,
            "Content-Type": "application/json",
          },
          body: JSON.stringify(formData),
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(JSON.stringify(data));
      }

      alert("Customer created successfully!");
      navigate("/customers");
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Failed to create customer."
      );
    } finally {
      setLoading(false);
    }
  };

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

        <form className="common-form" onSubmit={handleSubmit}>
          <div className="common-form-group">
            <label>Customer Name</label>
            <input
              type="text"
              name="customer_name"
              placeholder="Enter customer name"
              value={formData.customer_name}
              onChange={handleChange}
              required
            />
          </div>

          <div className="common-form-group">
            <label>Email Address</label>
            <input
              type="email"
              name="email"
              placeholder="Enter email address"
              value={formData.email}
              onChange={handleChange}
            />
          </div>

          <div className="common-form-group">
            <label>Mobile Number</label>
            <input
              type="tel"
              name="mobile_number"
              placeholder="Enter mobile number"
              value={formData.mobile_number}
              onChange={handleChange}
            />
          </div>

          <div className="common-form-group">
            <label>Alternate Mobile Number</label>
            <input
              type="tel"
              name="alternate_mobile"
              placeholder="Enter alternate mobile number"
              value={formData.alternate_mobile}
              onChange={handleChange}
            />
          </div>

          <div className="common-form-group">
            <label>Address</label>
            <textarea
              name="address"
              placeholder="Enter complete address"
              rows={3}
              value={formData.address}
              onChange={handleChange}
            />
          </div>

          <div className="common-form-group">
            <label>City</label>
            <input
              type="text"
              name="city"
              placeholder="Enter city"
              value={formData.city}
              onChange={handleChange}
            />
          </div>

          <div className="common-form-group">
            <label>State</label>
            <input
              type="text"
              name="state"
              placeholder="Enter state"
              value={formData.state}
              onChange={handleChange}
            />
          </div>

          <div className="common-form-group">
            <label>PIN Code</label>
            <input
              type="text"
              name="pin_code"
              placeholder="Enter PIN code"
              value={formData.pin_code}
              onChange={handleChange}
            />
          </div>

          <div className="common-form-group">
            <label>Status</label>
            <select
              name="status"
              value={formData.status}
              onChange={handleChange}
            >
              <option value="active">Active</option>
              <option value="inactive">Inactive</option>
            </select>
          </div>

          {error && <p style={{ color: "red" }}>{error}</p>}

          <div className="common-form-actions">
            <Link
              to="/customers"
              className="common-btn common-btn-secondary"
            >
              Cancel
            </Link>

            <button
              type="submit"
              className="common-btn common-btn-primary"
              disabled={loading}
            >
              {loading ? "Creating..." : "Create Customer"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default AddCustomer;
