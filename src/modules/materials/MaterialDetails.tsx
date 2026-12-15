
import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";

interface Material {
  id: number;
  material_name: string;
  category: string;
  quantity: string;
  unit: string;
  unit_price: string;
  vendor: number;
  vendor_name: string;
  purchase_date: string;
  description: string;
  status: "available" | "low-stock" | "out-of-stock";
  created_at: string;
  updated_at: string;
}

function MaterialDetails() {
  const { id } = useParams();

  const [material, setMaterial] = useState<Material | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchMaterial = async () => {
      try {
        const token = sessionStorage.getItem("accessToken");

        const response = await fetch(
          `http://127.0.0.1:8000/api/materials/${id}/`,
          {
            headers: {
              Authorization: `Bearer ${token}`,
            },
          }
        );

        if (!response.ok) {
          throw new Error("Failed to load material details.");
        }

        const data = await response.json();
        setMaterial(data);
      } catch (err) {
        setError(
          err instanceof Error ? err.message : "Something went wrong."
        );
      } finally {
        setLoading(false);
      }
    };

    fetchMaterial();
  }, [id]);

  if (loading) {
    return (
      <div className="common-page">
        <p>Loading material details...</p>
      </div>
    );
  }

  if (error || !material) {
    return (
      <div className="common-page">
        <p>{error || "Material not found."}</p>
        <Link to="/materials" className="common-btn common-btn-secondary">
          Back to Materials
        </Link>
      </div>
    );
  }

  return (
    <div className="common-page">
      <div className="common-header">
        <div>
          <h2>Material Details</h2>
          <p>View complete material information</p>
        </div>

        <Link to="/materials" className="common-btn common-btn-secondary">
          Back to Materials
        </Link>
      </div>

      <div className="common-card">
        <div className="common-section-header">
          <h3>{material.material_name}</h3>

          <span
            className={`common-status ${
              material.status === "available"
                ? "common-status-active"
                : "common-status-pending"
            }`}
          >
            {material.status}
          </span>
        </div>

        <div className="common-details-grid">
          <div>
            <label>Material ID</label>
            <p>{material.id}</p>
          </div>

          <div>
            <label>Material Name</label>
            <p>{material.material_name}</p>
          </div>

          <div>
            <label>Category</label>
            <p>{material.category}</p>
          </div>

          <div>
            <label>Quantity</label>
            <p>{material.quantity} {material.unit}</p>
          </div>

          <div>
            <label>Unit Price</label>
            <p>₹{material.unit_price}</p>
          </div>

          <div>
            <label>Total Value</label>
            <p>
              ₹{(
                Number(material.quantity) * Number(material.unit_price)
              ).toLocaleString("en-IN", {
                minimumFractionDigits: 2,
                maximumFractionDigits: 2,
              })}
            </p>
          </div>

          <div>
            <label>Supplier / Vendor</label>
            <p>{material.vendor_name}</p>
          </div>

          <div>
            <label>Vendor ID</label>
            <p>{material.vendor}</p>
          </div>

          <div>
            <label>Purchase Date</label>
            <p>{material.purchase_date}</p>
          </div>

          <div>
            <label>Status</label>
            <p>{material.status}</p>
          </div>

          <div className="common-details-full">
            <label>Description</label>
            <p>{material.description || "-"}</p>
          </div>

          <div>
            <label>Created At</label>
            <p>{new Date(material.created_at).toLocaleString()}</p>
          </div>

          <div>
            <label>Last Updated</label>
            <p>{new Date(material.updated_at).toLocaleString()}</p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default MaterialDetails;
