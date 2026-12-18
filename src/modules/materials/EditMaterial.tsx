import { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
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
  status: "available" | "low-stock" | "out-of-stock";
}

function EditMaterial() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [vendors, setVendors] = useState<Vendor[]>([]);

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
    const fetchData = async () => {
      try {
        const token = sessionStorage.getItem("accessToken");

        if (!token) {
          navigate("/login", { replace: true });
          return;
        }

        const [materialResponse, vendorResponse] = await Promise.all([
          fetch(`http://127.0.0.1:8000/api/materials/${id}/`, {
            headers: { Authorization: `Bearer ${token}` },
          }),
          fetch("http://127.0.0.1:8000/api/vendors/", {
            headers: { Authorization: `Bearer ${token}` },
          }),
        ]);

        if (materialResponse.status === 401 || vendorResponse.status === 401) {
          sessionStorage.clear();
          navigate("/login", { replace: true });
          return;
        }

        if (!materialResponse.ok) {
          throw new Error("Failed to load material details.");
        }

        if (!vendorResponse.ok) {
          throw new Error("Failed to load vendors.");
        }

        const material = await materialResponse.json();
        const vendorData = await vendorResponse.json();

        const vendorList: Vendor[] = Array.isArray(vendorData)
          ? vendorData
          : vendorData.results || [];

        setVendors(
          vendorList.filter(
            (vendor) =>
              vendor.status === "active" ||
              vendor.id === material.vendor
          )
        );

        setFormData({
          material_name: material.material_name || "",
          category: material.category || "",
          quantity: String(material.quantity ?? ""),
          unit: material.unit || "",
          unit_price: String(material.unit_price ?? ""),
          vendor: String(material.vendor || ""),
          purchase_date: material.purchase_date || "",
          description: material.description || "",
          status: material.status || "available",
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

    fetchData();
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
        `http://127.0.0.1:8000/api/materials/${id}/`,
        {
          method: "PUT",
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
            : "Failed to update material.";

        throw new Error(errorMessage);
      }

      showModal(
        "Success",
        "Material updated successfully!",
        "success"
      );
    } catch (err) {
      showModal(
        "Error",
        err instanceof Error ? err.message : "Failed to update material.",
        "error"
      );
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return (
      <div className="common-page">
        <p>Loading material details...</p>
        <Modal
          isOpen={modalOpen}
          title={modalTitle}
          message={modalMessage}
          type={modalType}
          onClose={() => setModalOpen(false)}
        />
      </div>
    );
  }

  return (
    <div className="common-page">
      <div className="common-header">
        <div>
          <h2>Edit Material</h2>
          <p>Update material information</p>
        </div>

        <Link to="/materials" className="common-btn common-btn-secondary">
          Back to Materials
        </Link>
      </div>

      <div className="common-card">
        <form onSubmit={handleSubmit}>
          <div className="common-form-grid">
            <div>
              <label>Material Name</label>
              <input
                name="material_name"
                value={formData.material_name}
                onChange={handleChange}
                required
              />
            </div>

            <div>
              <label>Category</label>
              <select
                name="category"
                value={formData.category}
                onChange={handleChange}
                required
              >
                <option value="cement">Cement</option>
                <option value="steel">Steel</option>
                <option value="sand">Sand</option>
                <option value="bricks">Bricks</option>
                <option value="electrical">Electrical</option>
                <option value="plumbing">Plumbing</option>
                <option value="other">Other</option>
              </select>
            </div>

            <div>
              <label>Quantity</label>
              <input
                type="number"
                name="quantity"
                value={formData.quantity}
                onChange={handleChange}
                min="0.01"
                step="0.01"
                required
              />
            </div>

            <div>
              <label>Unit</label>
              <select
                name="unit"
                value={formData.unit}
                onChange={handleChange}
                required
              >
                <option value="kg">Kilogram (kg)</option>
                <option value="ton">Ton</option>
                <option value="bag">Bag</option>
                <option value="piece">Piece</option>
                <option value="cubic-feet">Cubic Feet</option>
                <option value="liter">Liter</option>
              </select>
            </div>

            <div>
              <label>Unit Price (₹)</label>
              <input
                type="number"
                name="unit_price"
                value={formData.unit_price}
                onChange={handleChange}
                min="0.01"
                step="0.01"
                required
              />
            </div>

            <div>
              <label>Supplier / Vendor</label>
              <select
                name="vendor"
                value={formData.vendor}
                onChange={handleChange}
                required
              >
                <option value="">Select vendor</option>
                {vendors.map((vendor) => (
                  <option key={vendor.id} value={vendor.id}>
                    {vendor.vendor_name}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label>Purchase Date</label>
              <input
                type="date"
                name="purchase_date"
                value={formData.purchase_date}
                onChange={handleChange}
                required
              />
            </div>

            <div>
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

            <div className="common-form-full">
              <label>Description</label>
              <textarea
                name="description"
                value={formData.description}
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
            {saving ? "Updating..." : "Update Material"}
          </button>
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

export default EditMaterial;