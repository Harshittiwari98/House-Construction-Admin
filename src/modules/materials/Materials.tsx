import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import Modal from "../../components/common/Modal";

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
}

function Materials() {
  const navigate = useNavigate();

  const [materials, setMaterials] = useState<Material[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");

  const [currentPage, setCurrentPage] = useState(1);
  const materialsPerPage = 10;

  const [modalOpen, setModalOpen] = useState(false);
  const [modalTitle, setModalTitle] = useState("");
  const [modalMessage, setModalMessage] = useState("");
  const [modalType, setModalType] = useState<
    "success" | "error" | "confirm"
  >("error");

  const [selectedMaterialId, setSelectedMaterialId] = useState<number | null>(
    null
  );

  const [deleting, setDeleting] = useState(false);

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
    const fetchMaterials = async () => {
      try {
        const token = sessionStorage.getItem("accessToken");

        if (!token) {
          navigate("/login", { replace: true });
          return;
        }

        const response = await fetch(
          "http://127.0.0.1:8000/api/materials/",
          {
            headers: {
              Authorization: `Bearer ${token}`,
              "Content-Type": "application/json",
            },
          }
        );

        if (response.status === 401) {
          sessionStorage.clear();
          navigate("/login", { replace: true });
          return;
        }

        if (!response.ok) {
          throw new Error("Failed to fetch material data.");
        }

        const data = await response.json();
        setMaterials(Array.isArray(data) ? data : data.results || []);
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

    fetchMaterials();
  }, [navigate]);

  const handleDelete = (materialId: number) => {
    setSelectedMaterialId(materialId);
    showModal(
      "Confirm Delete",
      "Are you sure you want to delete this material?",
      "confirm"
    );
  };

  const confirmDelete = async (materialId: number) => {
    setDeleting(true);

    try {
      const token = sessionStorage.getItem("accessToken");

      const response = await fetch(
        `http://127.0.0.1:8000/api/materials/${materialId}/`,
        {
          method: "DELETE",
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
        throw new Error("Failed to delete material.");
      }

      setMaterials((previous) =>
        previous.filter((material) => material.id !== materialId)
      );

      showModal("Success", "Material deleted successfully!", "success");
    } catch (err) {
      showModal(
        "Error",
        err instanceof Error ? err.message : "Something went wrong.",
        "error"
      );
    } finally {
      setDeleting(false);
      setSelectedMaterialId(null);
    }
  };

  const handleModalConfirm = () => {
    const materialId = selectedMaterialId;

    setModalOpen(false);

    if (materialId !== null) {
      void confirmDelete(materialId);
    }
  };

  const filteredMaterials = materials.filter((material) =>
    [
      material.material_name,
      material.category,
      material.vendor_name,
      material.status,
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
    Math.ceil(filteredMaterials.length / materialsPerPage)
  );

  useEffect(() => {
    if (currentPage > totalPages) {
      setCurrentPage(totalPages);
    }
  }, [currentPage, totalPages]);

  const startIndex = (currentPage - 1) * materialsPerPage;
  const endIndex = startIndex + materialsPerPage;

  const currentMaterials = filteredMaterials.slice(startIndex, endIndex);

  const pageNumbers = Array.from(
    { length: totalPages },
    (_, index) => index + 1
  );

  return (
    <div className="common-page">
      <div className="common-header">
        <div>
          <h2>Material Management</h2>
          <p>Manage construction materials and supplies</p>
        </div>
      </div>

      <div className="common-section-header">
        <div>
          <h2>Material Management</h2>
          <p>View all available construction materials</p>
        </div>

        <Link to="/materials/add" className="common-btn common-btn-primary">
          + Add Material
        </Link>
      </div>

      <div className="common-card">
        <div className="common-section-header">
          <h3>All Materials</h3>

          <input
            type="text"
            placeholder="Search materials..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>

        {loading && <p>Loading materials...</p>}

        {!loading && (
          <>
            <div className="common-table-wrapper">
              <table className="common-table">
                <thead>
                  <tr>
                    <th>ID</th>
                    <th>Material Name</th>
                    <th>Category</th>
                    <th>Quantity</th>
                    <th>Unit</th>
                    <th>Price</th>
                    <th>Supplier</th>
                    <th>Status</th>
                    <th>Actions</th>
                  </tr>
                </thead>

                <tbody>
                  {currentMaterials.length > 0 ? (
                    currentMaterials.map((material) => (
                      <tr key={material.id}>
                        <td>{material.id}</td>
                        <td>{material.material_name}</td>
                        <td>{material.category}</td>
                        <td>{material.quantity}</td>
                        <td>{material.unit}</td>
                        <td>
                          ₹{Number(material.unit_price).toLocaleString("en-IN")}
                        </td>
                        <td>{material.vendor_name}</td>
                        <td>
                          <span
                            className={`common-status ${
                              material.status === "available"
                                ? "common-status-active"
                                : "common-status-pending"
                            }`}
                          >
                            {material.status}
                          </span>
                        </td>
                        <td>
                          <div className="common-actions">
                            <Link
                              to={`/materials/view/${material.id}`}
                              className="common-btn common-btn-secondary"
                            >
                              View
                            </Link>

                            <Link
                              to={`/materials/edit/${material.id}`}
                              className="common-btn common-btn-primary"
                            >
                              Edit
                            </Link>

                            {isAdmin && (
                              <button
                                type="button"
                                className="common-btn common-btn-danger"
                                onClick={() => handleDelete(material.id)}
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
                      <td colSpan={9}>No materials found.</td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>

            <div className="pagination-container">
              <div className="pagination-info">
                Showing {filteredMaterials.length === 0 ? 0 : startIndex + 1} to{" "}
                {Math.min(endIndex, filteredMaterials.length)} of{" "}
                {filteredMaterials.length} materials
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
        onClose={() => {
          setModalOpen(false);
          setSelectedMaterialId(null);
        }}
        onConfirm={handleModalConfirm}
      />
    </div>
  );
}

export default Materials;