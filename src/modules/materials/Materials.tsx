
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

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
  const [materials, setMaterials] = useState<Material[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [search, setSearch] = useState("");

  const storedUser = sessionStorage.getItem("user");
  const currentUser = storedUser ? JSON.parse(storedUser) : null;
  const isAdmin = currentUser?.role?.toLowerCase() === "admin";

  useEffect(() => {
    const fetchMaterials = async () => {
      try {
        const token = sessionStorage.getItem("accessToken");

        const response = await fetch(
          "http://127.0.0.1:8000/api/materials/",
          {
            headers: {
              Authorization: `Bearer ${token}`,
              "Content-Type": "application/json",
            },
          }
        );

        if (!response.ok) {
          throw new Error("Failed to fetch material data.");
        }

        const data: Material[] = await response.json();
        setMaterials(data);
      } catch (err) {
        setError(
          err instanceof Error ? err.message : "Something went wrong."
        );
      } finally {
        setLoading(false);
      }
    };

    fetchMaterials();
  }, []);

  const handleDelete = async (materialId: number) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this material?"
    );

    if (!confirmDelete) return;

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

      if (!response.ok) {
        throw new Error("Failed to delete material.");
      }

      setMaterials((previous) =>
        previous.filter((material) => material.id !== materialId)
      );

      alert("Material deleted successfully!");
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Something went wrong."
      );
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

        <Link
          to="/materials/add"
          className="common-btn common-btn-primary"
        >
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

        {error && <p>{error}</p>}

        {!loading && !error && (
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
                {filteredMaterials.length > 0 ? (
                  filteredMaterials.map((material) => (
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
        )}
      </div>
    </div>
  );
}

export default Materials;
