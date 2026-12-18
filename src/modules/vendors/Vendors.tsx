
import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import Modal from "../../components/common/Modal";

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
  const [search, setSearch] = useState("");

  const [currentPage, setCurrentPage] = useState(1);
  const vendorsPerPage = 10;

  const [modalOpen, setModalOpen] = useState(false);
  const [modalTitle, setModalTitle] = useState("");
  const [modalMessage, setModalMessage] = useState("");
  const [modalType, setModalType] = useState<
    "success" | "error" | "confirm"
  >("error");

  const [selectedVendorId, setSelectedVendorId] = useState<number | null>(
    null
  );
  const [deleting, setDeleting] = useState(false);

  const navigate = useNavigate();

  const storedUser = sessionStorage.getItem("user");
  const currentUser = storedUser ? JSON.parse(storedUser) : null;
  const isAdmin = currentUser?.role?.toLowerCase() === "admin";

  const showModal = (
    title: string,
    message: string,
    type: "success" | "error" | "confirm"
  ) => {
    setModalTitle(title);
    setModalMessage(message);
    setModalType(type);
    setModalOpen(true);
  };

  useEffect(() => {
    const fetchVendors = async () => {
      const token = sessionStorage.getItem("accessToken");

      if (!token) {
        navigate("/login", { replace: true });
        return;
      }

      try {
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

        const data = await response.json();
        setVendors(Array.isArray(data) ? data : data.results || []);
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

  const handleDelete = (vendorId: number) => {
    setSelectedVendorId(vendorId);

    showModal(
      "Confirm Delete",
      "Are you sure you want to delete this vendor?",
      "confirm"
    );
  };

  const confirmDelete = async () => {
    if (selectedVendorId === null) return;

    setDeleting(true);

    try {
      const token = sessionStorage.getItem("accessToken");

      if (!token) {
        navigate("/login", { replace: true });
        return;
      }

      const response = await fetch(
        `http://127.0.0.1:8000/api/vendors/${selectedVendorId}/`,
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
        previous.filter((vendor) => vendor.id !== selectedVendorId)
      );

      setSelectedVendorId(null);

      showModal(
        "Success",
        "Vendor deleted successfully!",
        "success"
      );
    } catch (err) {
      setSelectedVendorId(null);

      showModal(
        "Error",
        err instanceof Error ? err.message : "Something went wrong.",
        "error"
      );
    } finally {
      setDeleting(false);
    }
  };

  const handleModalClose = () => {
    setModalOpen(false);
    setSelectedVendorId(null);
  };

  const handleModalConfirm = () => {
    setModalOpen(false);
    confirmDelete();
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

  useEffect(() => {
    setCurrentPage(1);
  }, [search]);

  const totalPages = Math.max(
    1,
    Math.ceil(filteredVendors.length / vendorsPerPage)
  );

  useEffect(() => {
    if (currentPage > totalPages) {
      setCurrentPage(totalPages);
    }
  }, [currentPage, totalPages]);

  const startIndex = (currentPage - 1) * vendorsPerPage;
  const endIndex = startIndex + vendorsPerPage;

  const currentVendors = filteredVendors.slice(startIndex, endIndex);

  const pageNumbers = Array.from(
    { length: totalPages },
    (_, index) => index + 1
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

        <Link to="/vendors/add" className="common-btn common-btn-primary">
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

        {!loading && (
          <>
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
                  {currentVendors.length > 0 ? (
                    currentVendors.map((vendor) => (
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
                                disabled={deleting}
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

            <div className="pagination-container">
              <div className="pagination-info">
                Showing {filteredVendors.length === 0 ? 0 : startIndex + 1} to{" "}
                {Math.min(endIndex, filteredVendors.length)} of{" "}
                {filteredVendors.length} vendors
              </div>

              <div className="pagination-buttons">
                <button
                  className="pagination-btn"
                  onClick={() => setCurrentPage(currentPage - 1)}
                  disabled={currentPage === 1}
                >
                  Previous
                </button>

                {pageNumbers.map((page) => (
                  <button
                    key={page}
                    className={`pagination-btn ${
                      currentPage === page ? "pagination-active" : ""
                    }`}
                    onClick={() => setCurrentPage(page)}
                  >
                    {page}
                  </button>
                ))}

                <button
                  className="pagination-btn"
                  onClick={() => setCurrentPage(currentPage + 1)}
                  disabled={currentPage === totalPages}
                >
                  Next
                </button>
              </div>
            </div>
          </>
        )}
      </div>

      <Modal
        isOpen={modalOpen}
        title={modalTitle}
        message={modalMessage}
        type={modalType}
        onClose={handleModalClose}
        onConfirm={handleModalConfirm}
      />
    </div>
  );
}

export default Vendors;
