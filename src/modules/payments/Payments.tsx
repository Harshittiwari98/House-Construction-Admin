
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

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
    const [payments, setPayments] = useState<Payment[]>([]);
    const [search, setSearch] = useState("");
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    const token = sessionStorage.getItem("accessToken");

    const currentUser = JSON.parse(
        sessionStorage.getItem("user") || "{}"
    );

    const isAdmin =
        currentUser.is_superuser ||
        currentUser.role?.trim().toLowerCase() === "admin";

    const fetchPayments = async () => {
        try {
            const response = await fetch(
                "http://127.0.0.1:8000/api/payments/",
                {
                    headers: {
                        Authorization: `Bearer ${token}`,
                    },
                }
            );

            if (!response.ok) {
                throw new Error("Failed to fetch payments.");
            }

            const data = await response.json();
            setPayments(data);
        } catch (err) {
            setError(
                err instanceof Error ? err.message : "Something went wrong."
            );
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchPayments();
    }, []);

    const handleDelete = async (id: number) => {
        if (!window.confirm("Are you sure you want to delete this payment?")) {
            return;
        }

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

            if (!response.ok) {
                throw new Error("Failed to delete payment.");
            }

            setPayments((prev) =>
                prev.filter((payment) => payment.id !== id)
            );
        } catch (err) {
            alert(
                err instanceof Error ? err.message : "Something went wrong."
            );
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
                            ) : error ? (
                                <tr>
                                    <td colSpan={9}>{error}</td>
                                </tr>
                            ) : filteredPayments.length === 0 ? (
                                <tr>
                                    <td colSpan={9}>No payments found.</td>
                                </tr>
                            ) : (
                                filteredPayments.map((payment) => (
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
                                                    className="common-btn"
                                                    onClick={() =>
                                                        handleDelete(payment.id)
                                                    }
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
            </div>
        </div>
    );
}

export default Payments;
