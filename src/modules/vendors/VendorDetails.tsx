
import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";

interface Vendor {
  id: number;
  vendor_name: string;
  contact_person: string;
  email: string | null;
  mobile_number: string | null;
  alternate_mobile: string | null;
  category: string;
  address: string;
  city: string;
  state: string;
  pin_code: string;
  status: "active" | "inactive";
  created_at: string;
  updated_at: string;
}

function VendorDetails() {
  const { id } = useParams();

  const [vendor, setVendor] = useState<Vendor | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchVendor = async () => {
      try {
        const token = sessionStorage.getItem("accessToken");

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
        setVendor(data);
      } catch (err) {
        setError(
          err instanceof Error ? err.message : "Something went wrong."
        );
      } finally {
        setLoading(false);
      }
    };

    fetchVendor();
  }, [id]);

  if (loading) {
    return (
      <div className="common-page">
        <p>Loading vendor details...</p>
      </div>
    );
  }

  if (error || !vendor) {
    return (
      <div className="common-page">
        <p>{error || "Vendor not found."}</p>
        <Link to="/vendors" className="common-btn common-btn-secondary">
          Back to Vendors
        </Link>
      </div>
    );
  }

  return (
    <div className="common-page">
      <div className="common-header">
        <div>
          <h2>Vendor Details</h2>
          <p>View complete vendor information</p>
        </div>

        <Link to="/vendors" className="common-btn common-btn-secondary">
          Back to Vendors
        </Link>
      </div>

      <div className="common-card">
        <div className="common-section-header">
          <h3>{vendor.vendor_name}</h3>

          <span
            className={`common-status ${
              vendor.status === "active"
                ? "common-status-active"
                : "common-status-inactive"
            }`}
          >
            {vendor.status}
          </span>
        </div>

        <div className="common-details-grid">
          <div>
            <label>Vendor ID</label>
            <p>{vendor.id}</p>
          </div>

          <div>
            <label>Vendor Name</label>
            <p>{vendor.vendor_name}</p>
          </div>

          <div>
            <label>Contact Person</label>
            <p>{vendor.contact_person}</p>
          </div>

          <div>
            <label>Vendor Category</label>
            <p>{vendor.category}</p>
          </div>

          <div>
            <label>Email Address</label>
            <p>{vendor.email || "-"}</p>
          </div>

          <div>
            <label>Mobile Number</label>
            <p>{vendor.mobile_number || "-"}</p>
          </div>

          <div>
            <label>Alternate Mobile</label>
            <p>{vendor.alternate_mobile || "-"}</p>
          </div>

          <div>
            <label>City</label>
            <p>{vendor.city || "-"}</p>
          </div>

          <div>
            <label>State</label>
            <p>{vendor.state || "-"}</p>
          </div>

          <div>
            <label>PIN Code</label>
            <p>{vendor.pin_code || "-"}</p>
          </div>

          <div className="common-details-full">
            <label>Address</label>
            <p>{vendor.address || "-"}</p>
          </div>

          <div>
            <label>Created At</label>
            <p>{new Date(vendor.created_at).toLocaleString()}</p>
          </div>

          <div>
            <label>Last Updated</label>
            <p>{new Date(vendor.updated_at).toLocaleString()}</p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default VendorDetails;
