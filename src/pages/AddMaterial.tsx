

import { Link } from "react-router-dom";

function AddMaterial() {
    return (
        <div className="common-page">
            <div className="common-header">
                <div>
                    <h1>Add Material</h1>
                    <p>Register a new construction material</p>
                </div>

                <div className="admin-profile">Admin</div>
            </div>

            <div className="common-section-header">
                <div>
                    <h2>Add New Material</h2>
                    <p>Enter material information below</p>
                </div>
            </div>

            <div className="common-card">
                <div className="common-section-header">
                    <h3>Material Information</h3>
                </div>

                <form className="common-form">
                    <div className="common-form-group">
                        <label>Material Name</label>
                        <input type="text" placeholder="Enter material name" />
                    </div>

                    <div className="common-form-group">
                        <label>Category</label>
                        <select defaultValue="">
                            <option value="" disabled>Select category</option>
                            <option value="cement">Cement</option>
                            <option value="steel">Steel</option>
                            <option value="sand">Sand</option>
                            <option value="bricks">Bricks</option>
                            <option value="electrical">Electrical</option>
                            <option value="plumbing">Plumbing</option>
                            <option value="other">Other</option>
                        </select>
                    </div>

                    <div className="common-form-group">
                        <label>Quantity</label>
                        <input type="number" placeholder="Enter quantity" />
                    </div>

                    <div className="common-form-group">
                        <label>Unit</label>
                        <select defaultValue="">
                            <option value="" disabled>Select unit</option>
                            <option value="kg">Kilogram (kg)</option>
                            <option value="ton">Ton</option>
                            <option value="bag">Bag</option>
                            <option value="piece">Piece</option>
                            <option value="cubic-feet">Cubic Feet</option>
                            <option value="liter">Liter</option>
                        </select>
                    </div>

                    <div className="common-form-group">
                        <label>Unit Price (₹)</label>
                        <input type="number" placeholder="Enter unit price" />
                    </div>

                    <div className="common-form-group">
                        <label>Supplier / Vendor</label>
                        <select defaultValue="">
                            <option value="" disabled>Select vendor</option>
                            <option value="vendor1">ABC Building Materials</option>
                            <option value="vendor2">XYZ Suppliers</option>
                            <option value="vendor3">Shree Traders</option>
                        </select>
                    </div>

                    <div className="common-form-group">
                        <label>Purchase Date</label>
                        <input type="date" />
                    </div>

                    <div className="common-form-group">
                        <label>Description</label>
                        <textarea
                            placeholder="Enter material description"
                            rows={3}
                        />
                    </div>

                    <div className="common-form-group">
                        <label>Status</label>
                        <select defaultValue="available">
                            <option value="available">Available</option>
                            <option value="low-stock">Low Stock</option>
                            <option value="out-of-stock">Out of Stock</option>
                        </select>
                    </div>

                    <div className="common-form-actions common-full-width">
                        <Link
                            to="/materials"
                            className="common-btn common-btn-secondary"
                        >
                            Cancel
                        </Link>

                        <button
                            type="button"
                            className="common-btn common-btn-primary"
                        >
                            Create Material
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
}

export default AddMaterial;
