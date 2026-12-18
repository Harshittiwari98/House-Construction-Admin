
import { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import Modal from "../../components/common/Modal";

interface VendorForm {
  vendor_name: string;
  contact_person: string;
  email: string;
  mobile_number: string;
  alternate_mobile: string;
  category: string;
  address: string;
  city: string;
  state: string;
  pin_code: string;
  status: "active" | "inactive";
}

function EditVendor() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [formData, setFormData] = useState<VendorForm>({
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

  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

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

  useEffect(() => {
    const fetchVendor = async () => {
      const token = sessionStorage.getItem("accessToken");

      if (!token) {
        navigate("/login", { replace: true });
        return;
      }

      try {
        const response = await fetch(
          `http://127.0.0.1:8000/api/vendors/${id}/`,
          {
            headers: {
              Authorization: `Bearer ${token}`,
            },
          }
        );

        if (!response.ok) {
          throw new Error("Failed to load vendor details.");
        }

        const data = await response.json();

        setFormData({
          vendor_name: data.vendor_name || "",
          contact_person: data.contact_person || "",
          email: data.email || "",
          mobile_number: data.mobile_number || "",
          alternate_mobile: data.alternate_mobile || "",
          category: data.category || "",
          address: data.address || "",
          city: data.city || "",
          state: data.state || "",
          pin_code: data.pin_code || "",
          status: data.status || "active",
        });
      } catch (err) {
        showModal(
          "Error",
          err instanceof Error ? err.message : "Something went wrong.",
          "error"
        );
      } finally {
        setLoading(false);
      }
    };

    fetchVendor();
  }, [id, navigate]);

  const handleChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
    >
  ) => {
    const { name, value } = e.target;

    setFormData((previous) => ({
      ...previous,
      [name]: value,
    }));
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    const token = sessionStorage.getItem("accessToken");

    if (!token) {
      navigate("/login", { replace: true });
      return;
    }

    setSaving(true);

    try {
      const response = await fetch(
        `http://127.0.0.1:8000/api/vendors/${id}/`,
        {
          method: "PUT",
          headers: {
            Authorization: `Bearer ${token}`,
            "Content-Type": "application/json",
          },
          body: JSON.stringify(formData),
        }
      );

      if (!response.ok) {
        const errorData = await response.json();

        throw new Error(
          typeof errorData === "object"
            ? Object.entries(errorData)
                .map(([key, value]) => `${key}: ${JSON.stringify(value)}`)
                .join("\n")
            : "Failed to update vendor."
        );
      }

      showModal(
        "Success",
        "Vendor updated successfully!",
        "success"
      );
    } catch (err) {
      showModal(
        "Error",
        err instanceof Error ? err.message : "Failed to update vendor.",
        "error"
      );
    } finally {
      setSaving(false);
    }
  };

  const handleModalClose = () => {
    setModalOpen(false);

    if (modalType === "success") {
      navigate("/vendors");
    }
  };

  if (loading) {
    return (
      <>
        <p>Loading vendor details...</p>

        <Modal
          isOpen={modalOpen}
          title={modalTitle}
          message={modalMessage}
          type={modalType}
          onClose={handleModalClose}
        />
      </>
    );
  }

  return (
    <div className="common-page">
      <div className="common-header">
        <div>
          <h2>Edit Vendor</h2>
          <p>Update vendor information</p>
        </div>

        <Link to="/vendors" className="common-btn common-btn-secondary">
          Back to Vendors
        </Link>
      </div>

      <div className="common-card">
        <form onSubmit={handleSubmit}>
          <div className="common-form-grid">
            <div>
              <label>Vendor Name</label>
              <input
                name="vendor_name"
                value={formData.vendor_name}
                onChange={handleChange}
                required
              />
            </div>

            <div>
              <label>Contact Person</label>
              <input
                name="contact_person"
                value={formData.contact_person}
                onChange={handleChange}
                required
              />
            </div>

            <div>
              <label>Email Address</label>
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
              />
            </div>

            <div>
              <label>Mobile Number</label>
              <input
                name="mobile_number"
                value={formData.mobile_number}
                onChange={handleChange}
              />
            </div>

            <div>
              <label>Alternate Mobile Number</label>
              <input
                name="alternate_mobile"
                value={formData.alternate_mobile}
                onChange={handleChange}
              />
            </div>

            <div>
              <label>Vendor Category</label>
              <input
                name="category"
                value={formData.category}
                onChange={handleChange}
                required
              />
            </div>

            <div>
              <label>City</label>
              <input
                name="city"
                value={formData.city}
                onChange={handleChange}
              />
            </div>

            <div>
              <label>State</label>
              <input
                name="state"
                value={formData.state}
                onChange={handleChange}
              />
            </div>

            <div>
              <label>PIN Code</label>
              <input
                name="pin_code"
                value={formData.pin_code}
                onChange={handleChange}
              />
            </div>

            <div>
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

            <div className="common-form-full">
              <label>Address</label>
              <textarea
                name="address"
                value={formData.address}
                onChange={handleChange}
                rows={3}
              />
            </div>
          </div>

          <button
            type="submit"
            className="common-btn common-btn-primary"
            disabled={saving}
          >
            {saving ? "Updating..." : "Update Vendor"}
          </button>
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

export default EditVendor;
