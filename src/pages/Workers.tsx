

import { Link } from "react-router-dom";

function Workers() {
    const workers = [
        {
            id: 1,
            name: "Rajesh Kumar",
            mobile: "9876543210",
            role: "Mason",
            site: "Residential Building Site",
            salary: "₹18,000",
            status: "Active",
        },
        {
            id: 2,
            name: "Suresh Patel",
            mobile: "9876543211",
            role: "Electrician",
            site: "Commercial Complex Site",
            salary: "₹20,000",
            status: "Active",
        },
        {
            id: 3,
            name: "Ramesh Verma",
            mobile: "9876543212",
            role: "Plumber",
            site: "Office Construction Site",
            salary: "₹16,000",
            status: "Inactive",
        },
    ];

    return (
        <div className="common-page">
            <div className="common-header">
                <div>
                    <h1>Worker Management</h1>
                    <p>Manage construction workers and their assignments</p>
                </div>

                <div className="admin-profile">
                    <span>Admin</span>
                </div>
            </div>

            <div className="common-section-header">
                <div>
                    <h2>Worker Management</h2>
                    <p>View all registered workers</p>
                </div>

                <Link
                    to="/workers/add"
                    className="common-btn common-btn-primary"
                >
                    + Add Worker
                </Link>
            </div>

            <div className="common-card">
                <div className="common-section-header">
                    <h3>All Workers</h3>

                    <input
                        type="text"
                        placeholder="Search workers..."
                        disabled
                    />
                </div>

                <div className="common-table-wrapper">
                    <table className="common-table">
                        <thead>
                            <tr>
                                <th>ID</th>
                                <th>Worker Name</th>
                                <th>Mobile</th>
                                <th>Designation</th>
                                <th>Assigned Site</th>
                                <th>Monthly Salary</th>
                                <th>Status</th>
                                <th>Actions</th>
                            </tr>
                        </thead>

                        <tbody>
                            {workers.map((worker) => (
                                <tr key={worker.id}>
                                    <td>{worker.id}</td>
                                    <td>{worker.name}</td>
                                    <td>{worker.mobile}</td>
                                    <td>{worker.role}</td>
                                    <td>{worker.site}</td>
                                    <td>{worker.salary}</td>
                                    <td>
                                        <span
                                            className={`common-status ${
                                                worker.status === "Active"
                                                    ? "common-status-active"
                                                    : "common-status-inactive"
                                            }`}
                                        >
                                            {worker.status}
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

export default Workers;
