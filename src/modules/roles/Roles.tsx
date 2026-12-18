
import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import Modal from "../../components/common/Modal";

interface Role {
  id: number;
  name: string;
  description: string | null;
  created_at: string;
  updated_at: string;
}

type ModalType = "success" | "error" | "confirm";

interface ModalState {
  isOpen: boolean;
  title: string;
  message: string;
  type: ModalType;
  onConfirm?: () => void;
}

function Roles() {
  const navigate = useNavigate();

  const [roles, setRoles] = useState<Role[]>([]);
  const [loading, setLoading] = useState(true);
  const [deletingId, setDeletingId] = useState<number | null>(null);

  const [modal, setModal] = useState<ModalState>({
    isOpen: false,
    title: "",
    message: "",
    type: "success",
  });

  // Pagination states
  const [currentPage, setCurrentPage] = useState(1);
  const rolesPerPage = 10;

  const showModal = (
    title: string,
    message: string,
    type: ModalType,
    onConfirm?: () => void
  ) => {
    setModal({
      isOpen: true,
      title,
      message,
      type,
      onConfirm,
    });
  };

  const closeModal = () => {
    setModal((prev) => ({
      ...prev,
      isOpen: false,
    }));
  };

  useEffect(() => {
    const fetchRoles = async () => {
      const accessToken = sessionStorage.getItem("accessToken");

      if (!accessToken) {
        navigate("/login", { replace: true });
        return;
      }

      try {
        const response = await fetch(
          "http://127.0.0.1:8000/api/roles/",
          {
            headers: {
              Authorization: `Bearer ${accessToken}`,
            },
          }
        );

        const data = await response.json();

        if (!response.ok) {
          throw new Error("Unable to fetch roles.");
        }

        setRoles(data);
      } catch (err) {
        console.error(err);

        showModal(
          "Error",
          "Unable to load roles from the server.",
          "error"
        );
      } finally {
        setLoading(false);
      }
    };

    fetchRoles();
  }, [navigate]);

  // Delete role API
  const deleteRole = async (role: Role) => {
    const accessToken = sessionStorage.getItem("accessToken");

    if (!accessToken) {
      navigate("/login", { replace: true });
      return;
    }

    setDeletingId(role.id);

    try {
      const response = await fetch(
        `http://127.0.0.1:8000/api/roles/${role.id}/`,
        {
          method: "DELETE",
          headers: {
            Authorization: `Bearer ${accessToken}`,
          },
        }
      );

      if (!response.ok) {
        let message = "Unable to delete this role.";

        try {
          const data = await response.json();
          message = data.detail || JSON.stringify(data);
        } catch {
          // Keep the default error message.
        }

        showModal("Delete Failed", message, "error");
        return;
      }

      setRoles((previousRoles) =>
        previousRoles.filter((item) => item.id !== role.id)
      );

      showModal(
        "Success",
        "Role deleted successfully!",
        "success"
      );
    } catch (err) {
      console.error(err);

      showModal(
        "Error",
        "Unable to connect to the backend server.",
        "error"
      );
    } finally {
      setDeletingId(null);
    }
  };

  // Show delete confirmation modal
  const handleDelete = (role: Role) => {
    showModal(
      "Confirm Delete",
      `Are you sure you want to delete the "${role.name}" role?`,
      "confirm",
      () => {
        void deleteRole(role);
      }
    );
  };

  // Calculate pagination
  const totalPages = Math.max(
    1,
    Math.ceil(roles.length / rolesPerPage)
  );

  useEffect(() => {
    if (currentPage > totalPages) {
      setCurrentPage(totalPages);
    }
  }, [currentPage, totalPages]);

  const startIndex = (currentPage - 1) * rolesPerPage;
  const endIndex = startIndex + rolesPerPage;

  const currentRoles = roles.slice(startIndex, endIndex);

  const pageNumbers = Array.from(
    { length: totalPages },
    (_, index) => index + 1
  );

  return (
    <div className="common-page">
      <div className="common-header">
        <div>
          <h2>Role Management</h2>
          <p>Manage system roles and responsibilities</p>
        </div>

        <Link to="/roles/add" className="common-btn common-btn-primary">
          + Add Role
        </Link>
      </div>

      <div className="common-card">
        <div className="common-section-header">
          <h3>All Roles</h3>
        </div>

        {loading ? (
          <p>Loading roles...</p>
        ) : (
          <>
            <div className="common-table-wrapper">
              <table className="common-table">
                <thead>
                  <tr>
                    <th>ID</th>
                    <th>Role Name</th>
                    <th>Description</th>
                    <th>Actions</th>
                  </tr>
                </thead>

                <tbody>
                  {currentRoles.length > 0 ? (
                    currentRoles.map((role) => (
                      <tr key={role.id}>
                        <td>{role.id}</td>
                        <td>{role.name}</td>
                        <td>{role.description || "-"}</td>
                        <td>
                          <Link
                            to={`/roles/edit/${role.id}`}
                            className="common-btn common-btn-secondary"
                          >
                            Edit
                          </Link>{" "}

                          <button
                            type="button"
                            className="common-btn common-btn-primary"
                            onClick={() => handleDelete(role)}
                            disabled={deletingId === role.id}
                          >
                            {deletingId === role.id
                              ? "Deleting..."
                              : "Delete"}
                          </button>
                        </td>
                      </tr>
                    ))
                  ) : (
                    <tr>
                      <td colSpan={4}>No roles found.</td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>

            {/* Pagination */}
            <div className="pagination-container">
              <div className="pagination-info">
                Showing {roles.length === 0 ? 0 : startIndex + 1} to{" "}
                {Math.min(endIndex, roles.length)} of {roles.length} roles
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
        isOpen={modal.isOpen}
        title={modal.title}
        message={modal.message}
        type={modal.type}
        onClose={closeModal}
        onConfirm={modal.onConfirm}
      />
    </div>
  );
}

export default Roles;
