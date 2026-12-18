
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import Modal from "../../components/common/Modal";

function AddVendor() {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    vendor_name: "",
    contact_person: "",
    email: "",
    mobile_number: "",
    alternate_mobile: "",
    category: "",
    address: "",
    city: "",
    state: "",
    pin_code: "",
    status: "active",
  });

  const [loading, setLoading] = useState(false);

  const [modalOpen, setModalOpen] = useState(false);
  const [modalTitle, setModalTitle] = useState("");
  const [modalMessage, setModalMessage] = useState("");
  const [modalType, setModalType] = useState<"success" | "error">("error");

  const showModal = (
    title: string,
    message: string,
    type: "success" | "error"
  ) => {
    setModalTitle(title);
    setModalMessage(message);
    setModalType(type);
    setModalOpen(true);
  };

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

    const token = sessionStorage.getItem("accessToken");

    if (!token) {
      navigate("/login", { replace: true });
      return;
    }

    setLoading(true);

    try {
      const response = await fetch(
        "http://127.0.0.1:8000/api/vendors/",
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
        throw new Error(
          typeof data === "object"
            ? Object.entries(data)
                .map(([key, value]) => `${key}: ${JSON.stringify(value)}`)
                .join("\n")
            : "Failed to create vendor."
        );
      }

      showModal(
        "Success",
        "Vendor created successfully!",
        "success"
      );
    } catch (err) {
      showModal(
        "Error",
        err instanceof Error ? err.message : "Failed to create vendor.",
        "error"
      );
    } finally {
      setLoading(false);
    }
  };

  const handleModalClose = () => {
    setModalOpen(false);

    if (modalType === "success") {
      navigate("/vendors");
    }
  };

  return (
    <div className="common-page">
      <div className="common-header">
        <div>
          <h2>Add Vendor</h2>
          <p>Register a new construction vendor or supplier</p>
        </div>
      </div>

      <div className="common-card">
        <h3>Vendor Information</h3>

        <form className="common-form" onSubmit={handleSubmit}>
          <div className="common-form-group">
            <label>Vendor Name</label>
            <input
              type="text"
              name="vendor_name"
              placeholder="Enter vendor or company name"
              value={formData.vendor_name}
              onChange={handleChange}
              required
            />
          </div>

          <div className="common-form-group">
            <label>Contact Person</label>
            <input
              type="text"
              name="contact_person"
              placeholder="Enter contact person name"
              value={formData.contact_person}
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
            <label>Vendor Category</label>
            <input
              type="text"
              name="category"
              placeholder="e.g. Cement Supplier, Steel Supplier"
              value={formData.category}
              onChange={handleChange}
              required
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

          <div className="common-form-actions">
            <Link
              to="/vendors"
              className="common-btn common-btn-secondary"
            >
              Cancel
            </Link>

            <button
              type="submit"
              className="common-btn common-btn-primary"
              disabled={loading}
            >
              {loading ? "Creating..." : "Create Vendor"}
            </button>
          </div>
        </form>
      </div>

      <Modal
        isOpen={modalOpen}
        title={modalTitle}
        message={modalMessage}
        type={modalType}
        onClose={handleModalClose}
      />
    </div>
  );
}

export default AddVendor;
