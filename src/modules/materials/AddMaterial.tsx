import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import Modal from "../../components/common/Modal";

interface Vendor {
  id: number;
  vendor_name: string;
  status: "active" | "inactive";
}

interface MaterialForm {
  material_name: string;
  category: string;
  quantity: string;
  unit: string;
  unit_price: string;
  vendor: string;
  purchase_date: string;
  description: string;
  status: string;
}

function AddMaterial() {
  const navigate = useNavigate();

  const [vendors, setVendors] = useState<Vendor[]>([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  const [formData, setFormData] = useState<MaterialForm>({
    material_name: "",
    category: "",
    quantity: "",
    unit: "",
    unit_price: "",
    vendor: "",
    purchase_date: "",
    description: "",
    status: "available",
  });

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
    const fetchVendors = async () => {
      try {
        const token = sessionStorage.getItem("accessToken");

        if (!token) {
          navigate("/login", { replace: true });
          return;
        }

        const response = await fetch(
          "http://127.0.0.1:8000/api/vendors/",
          {
            headers: {
              Authorization: `Bearer ${token}`,
            },
          }
        );

        if (response.status === 401) {
          sessionStorage.clear();
          navigate("/login", { replace: true });
          return;
        }

        if (!response.ok) {
          throw new Error("Failed to load vendors.");
        }

        const data = await response.json();
        const vendorList: Vendor[] = Array.isArray(data)
          ? data
          : data.results || [];

        setVendors(
          vendorList.filter((vendor) => vendor.status === "active")
        );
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

    fetchVendors();
  }, [navigate]);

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

    if (Number(formData.quantity) <= 0 || Number(formData.unit_price) <= 0) {
      showModal(
        "Validation Error",
        "Quantity and unit price must be greater than zero.",
        "error"
      );
      return;
    }

    setSaving(true);

    try {
      const token = sessionStorage.getItem("accessToken");

      if (!token) {
        navigate("/login", { replace: true });
        return;
      }

      const response = await fetch(
        "http://127.0.0.1:8000/api/materials/",
        {
          method: "POST",
          headers: {
            Authorization: `Bearer ${token}`,
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            ...formData,
            quantity: Number(formData.quantity).toFixed(2),
            unit_price: Number(formData.unit_price).toFixed(2),
            vendor: Number(formData.vendor),
          }),
        }
      );

      if (response.status === 401) {
        sessionStorage.clear();
        navigate("/login", { replace: true });
        return;
      }

      if (!response.ok) {
        const errorData = await response.json();

        const errorMessage =
          typeof errorData === "object" && errorData !== null
            ? Object.entries(errorData)
                .map(([field, errors]) => {
                  const message = Array.isArray(errors)
                    ? errors.join(", ")
                    : String(errors);

                  return `${field}: ${message}`;
                })
                .join("\n")
            : "Failed to create material.";

        throw new Error(errorMessage);
      }

      showModal(
        "Success",
        "Material created successfully!",
        "success"
      );
    } catch (err) {
      showModal(
        "Error",
        err instanceof Error ? err.message : "Failed to create material.",
        "error"
      );
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="common-page">
      <div className="common-header">
        <div>
          <h1>Add Material</h1>
          <p>Register a new construction material</p>
        </div>
      </div>

      <div className="common-section-header">
        <div>
          <h2>Add New Material</h2>
          <p>Enter material information below</p>
        </div>
      </div>

      <div className="common-card">
        <div className="common-section-header">
          <h3>Material Information</h3>
        </div>

        {loading && <p>Loading vendors...</p>}

        <form className="common-form" onSubmit={handleSubmit}>
          <div className="common-form-group">
            <label>Material Name</label>
            <input
              type="text"
              name="material_name"
              value={formData.material_name}
              onChange={handleChange}
              placeholder="Enter material name"
              required
            />
          </div>

          <div className="common-form-group">
            <label>Category</label>
            <select
              name="category"
              value={formData.category}
              onChange={handleChange}
              required
            >
              <option value="">Select category</option>
              <option value="cement">Cement</option>
              <option value="steel">Steel</option>
              <option value="sand">Sand</option>
              <option value="bricks">Bricks</option>
              <option value="electrical">Electrical</option>
              <option value="plumbing">Plumbing</option>
              <option value="other">Other</option>
            </select>
          </div>

          <div className="common-form-group">
            <label>Quantity</label>
            <input
              type="number"
              name="quantity"
              value={formData.quantity}
              onChange={handleChange}
              min="0.01"
              step="0.01"
              placeholder="Enter quantity"
              required
            />
          </div>

          <div className="common-form-group">
            <label>Unit</label>
            <select
              name="unit"
              value={formData.unit}
              onChange={handleChange}
              required
            >
              <option value="">Select unit</option>
              <option value="kg">Kilogram (kg)</option>
              <option value="ton">Ton</option>
              <option value="bag">Bag</option>
              <option value="piece">Piece</option>
              <option value="cubic-feet">Cubic Feet</option>
              <option value="liter">Liter</option>
            </select>
          </div>

          <div className="common-form-group">
            <label>Unit Price (₹)</label>
            <input
              type="number"
              name="unit_price"
              value={formData.unit_price}
              onChange={handleChange}
              min="0.01"
              step="0.01"
              placeholder="Enter unit price"
              required
            />
          </div>

          <div className="common-form-group">
            <label>Supplier / Vendor</label>
            <select
              name="vendor"
              value={formData.vendor}
              onChange={handleChange}
              required
              disabled={loading || vendors.length === 0}
            >
              <option value="">Select vendor</option>
              {vendors.map((vendor) => (
                <option key={vendor.id} value={vendor.id}>
                  {vendor.vendor_name}
                </option>
              ))}
            </select>

            {!loading && vendors.length === 0 && (
              <p>No active vendors available.</p>
            )}
          </div>

          <div className="common-form-group">
            <label>Purchase Date</label>
            <input
              type="date"
              name="purchase_date"
              value={formData.purchase_date}
              onChange={handleChange}
              required
            />
          </div>

          <div className="common-form-group">
            <label>Description</label>
            <textarea
              name="description"
              value={formData.description}
              onChange={handleChange}
              placeholder="Enter material description"
              rows={3}
            />
          </div>

          <div className="common-form-group">
            <label>Status</label>
            <select
              name="status"
              value={formData.status}
              onChange={handleChange}
            >
              <option value="available">Available</option>
              <option value="low-stock">Low Stock</option>
              <option value="out-of-stock">Out of Stock</option>
            </select>
          </div>

          <div className="common-form-actions common-full-width">
            <Link
              to="/materials"
              className="common-btn common-btn-secondary"
            >
              Cancel
            </Link>

            <button
              type="submit"
              className="common-btn common-btn-primary"
              disabled={saving || loading || vendors.length === 0}
            >
              {saving ? "Creating..." : "Create Material"}
            </button>
          </div>
        </form>
      </div>

      <Modal
        isOpen={modalOpen}
        title={modalTitle}
        message={modalMessage}
        type={modalType}
        onClose={() => {
          setModalOpen(false);

          if (modalType === "success") {
            navigate("/materials");
          }
        }}
      />
    </div>
  );
}

export default AddMaterial;