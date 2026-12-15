
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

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
}

function Vendors() {
  const [vendors, setVendors] = useState<Vendor[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [search, setSearch] = useState("");

  const storedUser = sessionStorage.getItem("user");
  const currentUser = storedUser ? JSON.parse(storedUser) : null;

  const isAdmin = currentUser?.role?.toLowerCase() === "admin";

  useEffect(() => {
    const fetchVendors = async () => {
      try {
        const token = sessionStorage.getItem("accessToken");

        const response = await fetch(
          "http://127.0.0.1:8000/api/vendors/",
          {
            headers: {
              Authorization: `Bearer ${token}`,
              "Content-Type": "application/json",
            },
          }
        );

        if (!response.ok) {
          throw new Error("Failed to fetch vendor data.");
        }

        const data: Vendor[] = await response.json();
        setVendors(data);
      } catch (err) {
        setError(
          err instanceof Error ? err.message : "Something went wrong."
        );
      } finally {
        setLoading(false);
      }
    };

    fetchVendors();
  }, []);

  const handleDelete = async (vendorId: number) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this vendor?"
    );

    if (!confirmDelete) return;

    try {
      const token = sessionStorage.getItem("accessToken");

      const response = await fetch(
        `http://127.0.0.1:8000/api/vendors/${vendorId}/`,
        {
          method: "DELETE",
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      if (!response.ok) {
        throw new Error("Failed to delete vendor.");
      }

      setVendors((previous) =>
        previous.filter((vendor) => vendor.id !== vendorId)
      );

      alert("Vendor deleted successfully!");
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Something went wrong."
      );
    }
  };

  const filteredVendors = vendors.filter((vendor) =>
    [
      vendor.vendor_name,
      vendor.contact_person,
      vendor.category,
      vendor.city,
      vendor.mobile_number || "",
    ]
      .join(" ")
      .toLowerCase()
      .includes(search.toLowerCase())
  );

  return (
    <div className="common-page">
      <div className="common-header">
        <div>
          <h2>Vendor Management</h2>
          <p>Manage construction vendors and suppliers</p>
        </div>
      </div>

      <div className="common-section-header">
        <div>
          <h2>Vendor Management</h2>
          <p>View all registered vendors</p>
        </div>

        <Link
          to="/vendors/add"
          className="common-btn common-btn-primary"
        >
          + Add Vendor
        </Link>
      </div>

      <div className="common-card">
        <div className="common-section-header">
          <h3>All Vendors</h3>

          <input
            type="text"
            placeholder="Search vendors..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>

        {loading && <p>Loading vendors...</p>}

        {error && <p>{error}</p>}

        {!loading && !error && (
          <div className="common-table-wrapper">
            <table className="common-table">
              <thead>
                <tr>
                  <th>ID</th>
                  <th>Vendor Name</th>
                  <th>Contact Person</th>
                  <th>Mobile</th>
                  <th>Email</th>
                  <th>Category</th>
                  <th>Status</th>
                  <th>Actions</th>
                </tr>
              </thead>

              <tbody>
                {filteredVendors.length > 0 ? (
                  filteredVendors.map((vendor) => (
                    <tr key={vendor.id}>
                      <td>{vendor.id}</td>
                      <td>{vendor.vendor_name}</td>
                      <td>{vendor.contact_person}</td>
                      <td>{vendor.mobile_number || "-"}</td>
                      <td>{vendor.email || "-"}</td>
                      <td>{vendor.category}</td>

                      <td>
                        <span
                          className={`common-status ${
                            vendor.status === "active"
                              ? "common-status-active"
                              : "common-status-inactive"
                          }`}
                        >
                          {vendor.status}
                        </span>
                      </td>

                      <td>
                        <div className="common-actions">
                          <Link
                            to={`/vendors/view/${vendor.id}`}
                            className="common-btn common-btn-secondary"
                          >
                            View
                          </Link>

                          <Link
                            to={`/vendors/edit/${vendor.id}`}
                            className="common-btn common-btn-primary"
                          >
                            Edit
                          </Link>

                          {isAdmin && (
                            <button
                              type="button"
                              className="common-btn common-btn-danger"
                              onClick={() => handleDelete(vendor.id)}
                            >
                              Delete
                            </button>
                          )}
                        </div>
                      </td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan={8}>No vendors found.</td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}

export default Vendors;
