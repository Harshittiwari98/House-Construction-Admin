import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import Modal from "../../components/common/Modal";

interface Payment {
    id: number;
    transaction_id: string;
    project: number;
    project_name: string;
    customer: number;
    customer_name: string;
    amount: string;
    payment_date: string;
    payment_method: string;
    status: string;
    reference_number: string;
    description: string;
}

function Payments() {
    const navigate = useNavigate();

    const [payments, setPayments] = useState<Payment[]>([]);
    const [search, setSearch] = useState("");
    const [loading, setLoading] = useState(true);

    const [currentPage, setCurrentPage] = useState(1);
    const paymentsPerPage = 10;

    const [modalOpen, setModalOpen] = useState(false);
    const [modalTitle, setModalTitle] = useState("");
    const [modalMessage, setModalMessage] = useState("");
    const [modalType, setModalType] = useState<
        "success" | "error" | "confirm"
    >("error");

    const [selectedPaymentId, setSelectedPaymentId] = useState<number | null>(
        null
    );
    const [deleting, setDeleting] = useState(false);

    const token = sessionStorage.getItem("accessToken");

    const currentUser = JSON.parse(
        sessionStorage.getItem("user") || "{}"
    );

    const isAdmin =
        currentUser.is_superuser ||
        currentUser.role?.trim().toLowerCase() === "admin";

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
        const fetchPayments = async () => {
            try {
                if (!token) {
                    navigate("/login", { replace: true });
                    return;
                }

                const response = await fetch(
                    "http://127.0.0.1:8000/api/payments/",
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
                    throw new Error("Failed to fetch payments.");
                }

                const data = await response.json();
                setPayments(Array.isArray(data) ? data : data.results || []);
            } catch (err) {
                showModal(
                    "Error",
                    err instanceof Error
                        ? err.message
                        : "Something went wrong.",
                    "error"
                );
            } finally {
                setLoading(false);
            }
        };

        fetchPayments();
    }, [token, navigate]);

    const handleDelete = (id: number) => {
        setSelectedPaymentId(id);
        showModal(
            "Confirm Delete",
            "Are you sure you want to delete this payment?",
            "confirm"
        );
    };

    const confirmDelete = async (id: number) => {
        setDeleting(true);

        try {
            const response = await fetch(
                `http://127.0.0.1:8000/api/payments/${id}/`,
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
                throw new Error("Failed to delete payment.");
            }

            setPayments((prev) =>
                prev.filter((payment) => payment.id !== id)
            );

            showModal(
                "Success",
                "Payment deleted successfully!",
                "success"
            );
        } catch (err) {
            showModal(
                "Error",
                err instanceof Error
                    ? err.message
                    : "Something went wrong.",
                "error"
            );
        } finally {
            setDeleting(false);
            setSelectedPaymentId(null);
        }
    };

    const handleModalConfirm = () => {
        const id = selectedPaymentId;

        setModalOpen(false);

        if (id !== null) {
            void confirmDelete(id);
        }
    };

    const filteredPayments = payments.filter((payment) =>
        [
            payment.transaction_id,
            payment.project_name,
            payment.customer_name,
            payment.payment_method,
            payment.status,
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
        Math.ceil(filteredPayments.length / paymentsPerPage)
    );

    useEffect(() => {
        if (currentPage > totalPages) {
            setCurrentPage(totalPages);
        }
    }, [currentPage, totalPages]);

    const startIndex = (currentPage - 1) * paymentsPerPage;
    const endIndex = startIndex + paymentsPerPage;

    const currentPayments = filteredPayments.slice(startIndex, endIndex);

    const pageNumbers = Array.from(
        { length: totalPages },
        (_, index) => index + 1
    );

    return (
        <div className="common-page">
            <div className="common-header">
                <div>
                    <h1>Payment Management</h1>
                    <p>Manage construction project payments</p>
                </div>

                <div className="admin-profile">
                    <span>Admin</span>
                </div>
            </div>

            <div className="common-section-header">
                <div>
                    <h2>Payment Management</h2>
                    <p>View all project payment transactions</p>
                </div>

                <Link
                    to="/payments/add"
                    className="common-btn common-btn-primary"
                >
                    + Add Payment
                </Link>
            </div>

            <div className="common-card">
                <div className="common-section-header">
                    <h3>All Payments</h3>

                    <input
                        type="text"
                        placeholder="Search payments..."
                        value={search}
                        onChange={(e) => setSearch(e.target.value)}
                    />
                </div>

                <div className="common-table-wrapper">
                    <table className="common-table">
                        <thead>
                            <tr>
                                <th>ID</th>
                                <th>Transaction ID</th>
                                <th>Project</th>
                                <th>Customer</th>
                                <th>Amount</th>
                                <th>Date</th>
                                <th>Payment Method</th>
                                <th>Status</th>
                                <th>Actions</th>
                            </tr>
                        </thead>

                        <tbody>
                            {loading ? (
                                <tr>
                                    <td colSpan={9}>Loading payments...</td>
                                </tr>
                            ) : currentPayments.length === 0 ? (
                                <tr>
                                    <td colSpan={9}>No payments found.</td>
                                </tr>
                            ) : (
                                currentPayments.map((payment) => (
                                    <tr key={payment.id}>
                                        <td>{payment.id}</td>
                                        <td>{payment.transaction_id}</td>
                                        <td>{payment.project_name}</td>
                                        <td>{payment.customer_name}</td>
                                        <td>
                                            ₹{Number(payment.amount).toLocaleString("en-IN")}
                                        </td>
                                        <td>
                                            {new Date(
                                                payment.payment_date + "T00:00:00"
                                            ).toLocaleDateString("en-IN")}
                                        </td>
                                        <td>{payment.payment_method}</td>
                                        <td>
                                            <span
                                                className={`common-status ${
                                                    payment.status === "paid"
                                                        ? "common-status-success"
                                                        : "common-status-pending"
                                                }`}
                                            >
                                                {payment.status}
                                            </span>
                                        </td>
                                        <td>
                                            <Link
                                                to={`/payments/view/${payment.id}`}
                                                className="common-btn"
                                            >
                                                View
                                            </Link>

                                            <Link
                                                to={`/payments/edit/${payment.id}`}
                                                className="common-btn"
                                            >
                                                Edit
                                            </Link>

                                            {isAdmin && (
                                                <button
                                                    type="button"
                                                    className="common-btn"
                                                    onClick={() =>
                                                        handleDelete(payment.id)
                                                    }
                                                    disabled={deleting}
                                                >
                                                    Delete
                                                </button>
                                            )}
                                        </td>
                                    </tr>
                                ))
                            )}
                        </tbody>
                    </table>
                </div>

                {!loading && (
                    <div className="pagination-container">
                        <div className="pagination-info">
                            Showing {filteredPayments.length === 0 ? 0 : startIndex + 1} to{" "}
                            {Math.min(endIndex, filteredPayments.length)} of{" "}
                            {filteredPayments.length} payments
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
                                        currentPage === page
                                            ? "pagination-active"
                                            : ""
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
                )}
            </div>

            <Modal
                isOpen={modalOpen}
                title={modalTitle}
                message={modalMessage}
                type={modalType}
                onClose={() => {
                    setModalOpen(false);
                    setSelectedPaymentId(null);
                }}
                onConfirm={handleModalConfirm}
            />
        </div>
    );
}

export default Payments;