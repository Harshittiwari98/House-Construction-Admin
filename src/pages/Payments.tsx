

import { Link } from "react-router-dom";

function Payments() {
    const payments = [
        {
            id: 1,
            transactionId: "PAY001",
            project: "Residential Building",
            customer: "Rahul Sharma",
            amount: "₹2,50,000",
            date: "01-12-2026",
            method: "Bank Transfer",
            status: "Completed",
        },
        {
            id: 2,
            transactionId: "PAY002",
            project: "Commercial Complex",
            customer: "Amit Patel",
            amount: "₹1,50,000",
            date: "03-12-2026",
            method: "UPI",
            status: "Pending",
        },
        {
            id: 3,
            transactionId: "PAY003",
            project: "Office Construction",
            customer: "Priya Verma",
            amount: "₹75,000",
            date: "05-12-2026",
            method: "Cash",
            status: "Completed",
        },
    ];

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
                        disabled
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
                            {payments.map((payment) => (
                                <tr key={payment.id}>
                                    <td>{payment.id}</td>
                                    <td>{payment.transactionId}</td>
                                    <td>{payment.project}</td>
                                    <td>{payment.customer}</td>
                                    <td>{payment.amount}</td>
                                    <td>{payment.date}</td>
                                    <td>{payment.method}</td>
                                    <td>
                                        <span
                                            className={`common-status ${
                                                payment.status === "Completed"
                                                    ? "common-status-success"
                                                    : "common-status-pending"
                                            }`}
                                        >
                                            {payment.status}
                                        </span>
                                    </td>
                                    <td>
                                        <button
                                            className="common-btn"
                                            disabled
                                        >
                                            View
                                        </button>

                                        <button
                                            className="common-btn"
                                            disabled
                                        >
                                            Edit
                                        </button>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
}

export default Payments;
