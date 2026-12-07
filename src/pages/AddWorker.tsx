

import { Link } from "react-router-dom";

function AddWorker() {
    return (
        <div className="common-page">
            <div className="common-header">
                <div>
                    <h1>Add Worker</h1>
                    <p>Register a new construction worker</p>
                </div>

                <div className="admin-profile">Admin</div>
            </div>

            <div className="common-section-header">
                <div>
                    <h2>Add New Worker</h2>
                    <p>Enter worker information below</p>
                </div>
            </div>

            <div className="common-card">
                <div className="common-section-header">
                    <h3>Worker Information</h3>
                </div>

                <form className="common-form">
                    <div className="common-form-group">
                        <label>Worker Name</label>
                        <input type="text" placeholder="Enter worker name" />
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
                        <label>Designation</label>
                        <select defaultValue="">
                            <option value="" disabled>Select designation</option>
                            <option value="mason">Mason</option>
                            <option value="carpenter">Carpenter</option>
                            <option value="electrician">Electrician</option>
                            <option value="plumber">Plumber</option>
                            <option value="painter">Painter</option>
                            <option value="helper">Helper</option>
                            <option value="supervisor">Supervisor</option>
                        </select>
                    </div>

                    <div className="common-form-group">
                        <label>Assigned Site</label>
                        <select defaultValue="">
                            <option value="" disabled>Select site</option>
                            <option value="site1">Indore Construction Site</option>
                            <option value="site2">Bhopal Project Site</option>
                            <option value="site3">Ujjain Construction Site</option>
                        </select>
                    </div>

                    <div className="common-form-group">
                        <label>Monthly Salary (₹)</label>
                        <input
                            type="number"
                            placeholder="Enter monthly salary"
                        />
                    </div>

                    <div className="common-form-group">
                        <label>Joining Date</label>
                        <input type="date" />
                    </div>

                    <div className="common-form-group">
                        <label>Address</label>
                        <textarea
                            placeholder="Enter worker address"
                            rows={3}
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
                            to="/workers"
                            className="common-btn common-btn-secondary"
                        >
                            Cancel
                        </Link>

                        <button
                            type="button"
                            className="common-btn common-btn-primary"
                        >
                            Create Worker
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
}

export default AddWorker;
