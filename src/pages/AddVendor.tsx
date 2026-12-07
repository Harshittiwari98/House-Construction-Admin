

import { Link } from "react-router-dom";

function AddVendor() {
    return (
        <div className="common-page">
            <div className="common-header">
                <div>
                    <h1>Add Vendor</h1>
                    <p>Register a new construction vendor</p>
                </div>

                <div className="admin-profile">Admin</div>
            </div>

            <div className="common-section-header">
                <div>
                    <h2>Add New Vendor</h2>
                    <p>Enter vendor information below</p>
                </div>
            </div>

            <div className="common-card">
                <div className="common-section-header">
                    <h3>Vendor Information</h3>
                </div>

                <form className="common-form">
                    <div className="common-form-group">
                        <label>Vendor Name</label>
                        <input type="text" placeholder="Enter vendor name" />
                    </div>

                    <div className="common-form-group">
                        <label>Contact Person</label>
                        <input type="text" placeholder="Enter contact person name" />
                    </div>

                    <div className="common-form-group">
                        <label>Mobile Number</label>
                        <input type="tel" placeholder="Enter mobile number" />
                    </div>

                    <div className="common-form-group">
                        <label>Email Address</label>
                        <input type="email" placeholder="Enter email address" />
                    </div>

                    <div className="common-form-group">
                        <label>Vendor Category</label>
                        <select defaultValue="">
                            <option value="" disabled>Select category</option>
                            <option value="material">Building Materials</option>
                            <option value="electrical">Electrical</option>
                            <option value="plumbing">Plumbing</option>
                            <option value="equipment">Equipment Rental</option>
                            <option value="other">Other</option>
                        </select>
                    </div>

                    <div className="common-form-group">
                        <label>Address</label>
                        <textarea
                            placeholder="Enter vendor address"
                            rows={3}
                        />
                    </div>

                    <div className="common-form-group">
                        <label>GST Number</label>
                        <input
                            type="text"
                            placeholder="Enter GST number (optional)"
                        />
                    </div>

                    <div className="common-form-group">
                        <label>Status</label>
                        <select defaultValue="active">
                            <option value="active">Active</option>
                            <option value="inactive">Inactive</option>
                        </select>
                    </div>

                    <div className="common-form-actions common-full-width">
                        <Link
                            to="/vendors"
                            className="common-btn common-btn-secondary"
                        >
                            Cancel
                        </Link>

                        <button
                            type="button"
                            className="common-btn common-btn-primary"
                        >
                            Create Vendor
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
}

export default AddVendor;
