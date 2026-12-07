

import { Link } from "react-router-dom";

function Materials() {
    const materials = [
        {
            id: 1,
            name: "Cement",
            category: "Building Material",
            quantity: "500 Bags",
            unit: "Bags",
            price: "₹350",
            supplier: "Sharma Building Materials",
            status: "Available",
        },
        {
            id: 2,
            name: "Steel Rods",
            category: "Steel",
            quantity: "2000 Kg",
            unit: "Kg",
            price: "₹65",
            supplier: "Patel Steel Traders",
            status: "Available",
        },
        {
            id: 3,
            name: "Sand",
            category: "Construction Material",
            quantity: "10 Ton",
            unit: "Ton",
            price: "₹1,500",
            supplier: "Local Sand Supplier",
            status: "Low Stock",
        },
    ];

    return (
        <div className="common-page">
            <div className="common-header">
                <div>
                    <h1>Material Management</h1>
                    <p>Manage construction materials and supplies</p>
                </div>

                <div className="admin-profile">
                    <span>Admin</span>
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
                        disabled
                    />
                </div>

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
                            {materials.map((material) => (
                                <tr key={material.id}>
                                    <td>{material.id}</td>
                                    <td>{material.name}</td>
                                    <td>{material.category}</td>
                                    <td>{material.quantity}</td>
                                    <td>{material.unit}</td>
                                    <td>{material.price}</td>
                                    <td>{material.supplier}</td>
                                    <td>
                                        <span
                                            className={`common-status ${
                                                material.status === "Available"
                                                    ? "common-status-active"
                                                    : "common-status-pending"
                                            }`}
                                        >
                                            {material.status}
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

export default Materials;
