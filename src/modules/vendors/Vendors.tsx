

import { Link } from "react-router-dom";

function Vendors() {
    const vendors = [
        {
            id: 1,
            name: "Sharma Building Materials",
            contact: "Rahul Sharma",
            mobile: "9876543210",
            email: "sharma@example.com",
            category: "Cement Supplier",
            status: "Active",
        },
        {
            id: 2,
            name: "Patel Steel Traders",
            contact: "Amit Patel",
            mobile: "9876543211",
            email: "patel@example.com",
            category: "Steel Supplier",
            status: "Active",
        },
        {
            id: 3,
            name: "Verma Electricals",
            contact: "Priya Verma",
            mobile: "9876543212",
            email: "verma@example.com",
            category: "Electrical Supplier",
            status: "Inactive",
        },
    ];

    return (
        <div className="common-page">
            <div className="common-header">
                <div>
                    <h1>Vendor Management</h1>
                    <p>Manage construction vendors and suppliers</p>
                </div>
                <div className="admin-profile">
                    <span>Admin</span>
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
                        disabled
                    />
                </div>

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
                            {vendors.map((vendor) => (
                                <tr key={vendor.id}>
                                    <td>{vendor.id}</td>
                                    <td>{vendor.name}</td>
                                    <td>{vendor.contact}</td>
                                    <td>{vendor.mobile}</td>
                                    <td>{vendor.email}</td>
                                    <td>{vendor.category}</td>
                                    <td>
                                        <span
                                            className={`common-status ${
                                                vendor.status === "Active"
                                                    ? "common-status-active"
                                                    : "common-status-inactive"
                                            }`}
                                        >
                                            {vendor.status}
                                        </span>
                                    </td>
                                    <td>
                                        <button className="common-btn" disabled>
                                            View
                                        </button>
                                        <button className="common-btn" disabled>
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

export default Vendors;
