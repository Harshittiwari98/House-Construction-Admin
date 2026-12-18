
import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import Modal from "../../components/common/Modal";

interface Permission {
    id: number;
    name: string;
    codename: string;
    description: string | null;
    created_at: string;
    updated_at: string;
}

function Permissions() {
    const navigate = useNavigate();
    const [permissions, setPermissions] = useState<Permission[]>([]);
    const [loading, setLoading] = useState(true);
    const [deletingId, setDeletingId] = useState<number | null>(null);

    const [currentPage, setCurrentPage] = useState(1);
    const permissionsPerPage = 10;

    const [modalOpen, setModalOpen] = useState(false);
    const [modalTitle, setModalTitle] = useState("");
    const [modalMessage, setModalMessage] = useState("");
    const [modalType, setModalType] = useState<"success" | "error" | "confirm">("error");
    const [selectedPermission, setSelectedPermission] = useState<Permission | null>(null);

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

    const handleDelete = (permission: Permission) => {
        setSelectedPermission(permission);
        showModal(
            "Confirm Delete",
            `Are you sure you want to delete "${permission.name}"?`,
            "confirm"
        );
    };

    const confirmDelete = async (permission: Permission) => {
        const accessToken = sessionStorage.getItem("accessToken");

        if (!accessToken) {
            navigate("/login", { replace: true });
            return;
        }

        setDeletingId(permission.id);

        try {
            const response = await fetch(
                `http://127.0.0.1:8000/api/permissions/${permission.id}/`,
                {
                    method: "DELETE",
                    headers: {
                        Authorization: `Bearer ${accessToken}`,
                    },
                }
            );

            if (!response.ok) {
                const data = await response.json();
                throw new Error(data.detail || "Unable to delete permission.");
            }

            setPermissions((previous) =>
                previous.filter((item) => item.id !== permission.id)
            );

            showModal(
                "Success",
                "Permission deleted successfully!",
                "success"
            );
        } catch (err) {
            showModal(
                "Delete Failed",
                err instanceof Error
                    ? err.message
                    : "Unable to connect to the backend server.",
                "error"
            );
        } finally {
            setDeletingId(null);
        }
    };

    useEffect(() => {
        const fetchPermissions = async () => {
            const accessToken = sessionStorage.getItem("accessToken");

            if (!accessToken) {
                navigate("/login", { replace: true });
                setLoading(false);
                return;
            }

            try {
                const response = await fetch(
                    "http://127.0.0.1:8000/api/permissions/",
                    {
                        headers: {
                            Authorization: `Bearer ${accessToken}`,
                        },
                    }
                );

                if (!response.ok) {
                    throw new Error("Unable to fetch permissions.");
                }

                const data = await response.json();
                setPermissions(Array.isArray(data) ? data : data.results || []);
            } catch (err) {
                showModal(
                    "Loading Failed",
                    err instanceof Error
                        ? err.message
                        : "Unable to load permissions from the server.",
                    "error"
                );
            } finally {
                setLoading(false);
            }
        };

        fetchPermissions();
    }, [navigate]);

    const totalPages = Math.max(
        1,
        Math.ceil(permissions.length / permissionsPerPage)
    );

    useEffect(() => {
        if (currentPage > totalPages) {
            setCurrentPage(totalPages);
        }
    }, [currentPage, totalPages]);

    const startIndex = (currentPage - 1) * permissionsPerPage;
    const endIndex = startIndex + permissionsPerPage;

    const currentPermissions = permissions.slice(startIndex, endIndex);

    const pageNumbers = Array.from(
        { length: totalPages },
        (_, index) => index + 1
    );

    const handleModalConfirm = () => {
        if (selectedPermission) {
            void confirmDelete(selectedPermission);
        }
        setSelectedPermission(null);
    };

    const handleModalClose = () => {
        setModalOpen(false);
        setSelectedPermission(null);
    };

    return (
        <div className="common-page">
            <div className="common-header">
                <div>
                    <h2>Permission Management</h2>
                    <p>Manage system permissions and access rights</p>
                </div>

                <Link
                    to="/permissions/add"
                    className="common-btn common-btn-primary"
                >
                    + Add Permission
                </Link>
            </div>

            <div className="common-card">
                <div className="common-section-header">
                    <h3>All Permissions</h3>
                </div>

                {loading ? (
                    <p>Loading permissions...</p>
                ) : (
                    <>
                        <div className="common-table-wrapper">
                            <table className="common-table">
                                <thead>
                                    <tr>
                                        <th>ID</th>
                                        <th>Permission Name</th>
                                        <th>Codename</th>
                                        <th>Description</th>
                                        <th>Actions</th>
                                    </tr>
                                </thead>

                                <tbody>
                                    {currentPermissions.length > 0 ? (
                                        currentPermissions.map((permission) => (
                                            <tr key={permission.id}>
                                                <td>{permission.id}</td>
                                                <td>{permission.name}</td>
                                                <td>{permission.codename}</td>
                                                <td>{permission.description || "-"}</td>
                                                <td>
                                                    <Link
                                                        to={`/permissions/edit/${permission.id}`}
                                                        className="common-btn common-btn-secondary"
                                                    >
                                                        Edit
                                                    </Link>

                                                    <button
                                                        type="button"
                                                        className="common-btn common-btn-primary"
                                                        onClick={() => handleDelete(permission)}
                                                        disabled={deletingId === permission.id}
                                                    >
                                                        {deletingId === permission.id
                                                            ? "Deleting..."
                                                            : "Delete"}
                                                    </button>
                                                </td>
                                            </tr>
                                        ))
                                    ) : (
                                        <tr>
                                            <td colSpan={5}>No permissions found.</td>
                                        </tr>
                                    )}
                                </tbody>
                            </table>
                        </div>

                        <div className="pagination-container">
                            <div className="pagination-info">
                                Showing {permissions.length === 0 ? 0 : startIndex + 1} to{" "}
                                {Math.min(endIndex, permissions.length)} of{" "}
                                {permissions.length} permissions
                            </div>

                            <div className="pagination-buttons">
                                <button
                                    className="pagination-btn"
                                    onClick={() => setCurrentPage((page) => page - 1)}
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
                                    onClick={() => setCurrentPage((page) => page + 1)}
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

export default Permissions;
