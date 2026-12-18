
import { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import Modal from "../../components/common/Modal";

interface CustomerForm {
  customer_name: string;
  email: string;
  mobile_number: string;
  alternate_mobile: string;
  address: string;
  city: string;
  state: string;
  pin_code: string;
  status: "active" | "inactive";
}

type ModalType = "success" | "error";

function EditCustomer() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [formData, setFormData] = useState<CustomerForm>({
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

  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  const [modal, setModal] = useState({
    isOpen: false,
    title: "",
    message: "",
    type: "success" as ModalType,
  });

  const showModal = (
    title: string,
    message: string,
    type: ModalType
  ) => {
    setModal({
      isOpen: true,
      title,
      message,
      type,
    });
  };

  const closeModal = () => {
    const shouldNavigate = modal.type === "success";

    setModal((previous) => ({
      ...previous,
      isOpen: false,
    }));

    if (shouldNavigate) {
      navigate("/customers");
    }
  };

  // Fetch customer details
  useEffect(() => {
    const fetchCustomer = async () => {
      const token = sessionStorage.getItem("accessToken");

      if (!token) {
        navigate("/login", { replace: true });
        return;
      }

      try {
        const response = await fetch(
          `http://127.0.0.1:8000/api/customers/${id}/`,
          {
            headers: {
              Authorization: `Bearer ${token}`,
            },
          }
        );

        if (!response.ok) {
          throw new Error("Failed to load customer details.");
        }

        const data = await response.json();

        setFormData({
          customer_name: data.customer_name || "",
          email: data.email || "",
          mobile_number: data.mobile_number || "",
          alternate_mobile: data.alternate_mobile || "",
          address: data.address || "",
          city: data.city || "",
          state: data.state || "",
          pin_code: data.pin_code || "",
          status: data.status || "active",
        });
      } catch (err) {
        showModal(
          "Loading Failed",
          err instanceof Error
            ? err.message
            : "Something went wrong.",
          "error"
        );
      } finally {
        setLoading(false);
      }
    };

    fetchCustomer();
  }, [id, navigate]);

  // Handle input changes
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

  // Update customer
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
        `http://127.0.0.1:8000/api/customers/${id}/`,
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
        let errorMessage = "Failed to update customer.";

        try {
          const errorData = await response.json();
          errorMessage =
            typeof errorData === "string"
              ? errorData
              : JSON.stringify(errorData);
        } catch {
          // Keep the default error message.
        }

        throw new Error(errorMessage);
      }

      showModal(
        "Success",
        "Customer updated successfully!",
        "success"
      );
    } catch (err) {
      showModal(
        "Update Failed",
        err instanceof Error
          ? err.message
          : "Failed to update customer.",
        "error"
      );
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return (
      <div className="common-page">
        <p>Loading customer details...</p>
        <Modal
          isOpen={modal.isOpen}
          title={modal.title}
          message={modal.message}
          type={modal.type}
          onClose={closeModal}
        />
      </div>
    );
  }

  return (
    <div className="common-page">
      <div className="common-header">
        <div>
          <h2>Edit Customer</h2>
          <p>Update customer information</p>
        </div>

        <Link
          to="/customers"
          className="common-btn common-btn-secondary"
        >
          Back to Customers
        </Link>
      </div>

      <div className="common-card">
        <form onSubmit={handleSubmit}>
          <div className="common-form-grid">
            <div>
              <label>Customer Name</label>
              <input
                name="customer_name"
                value={formData.customer_name}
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
            {saving ? "Updating..." : "Update Customer"}
          </button>
        </form>
      </div>

      <Modal
        isOpen={modal.isOpen}
        title={modal.title}
        message={modal.message}
        type={modal.type}
        onClose={closeModal}
      />
    </div>
  );
}

export default EditCustomer;
