
import { Link } from "react-router-dom";

function ActivityLogDetails() {
    return (
        <div className="common-page">
            <div className="common-header">
                <div>
                    <h1>Activity Log Details</h1>
                    <p>View complete information about this activity.</p>
                </div>
            </div>

            <div className="common-card">
                <div className="common-section-header">
                    <h3>Activity Information</h3>
                </div>

                <div className="common-form">
                    <div className="common-form-group">
                        <label>Activity ID</label>
                        <input type="text" value="LOG-001" readOnly />
                    </div>

                    <div className="common-form-group">
                        <label>User Name</label>
                        <input type="text" value="Admin" readOnly />
                    </div>

                    <div className="common-form-group">
                        <label>Action</label>
                        <input type="text" value="Created" readOnly />
                    </div>

                    <div className="common-form-group">
                        <label>Module</label>
                        <input type="text" value="Project Management" readOnly />
                    </div>

                    <div className="common-form-group common-full-width">
                        <label>Description</label>
                        <textarea
                            value="A new construction project was created."
                            readOnly
                        />
                    </div>

                    <div className="common-form-group">
                        <label>IP Address</label>
                        <input type="text" value="192.168.1.10" readOnly />
                    </div>

                    <div className="common-form-group">
                        <label>Activity Date & Time</label>
                        <input type="text" value="07-12-2026 10:30 AM" readOnly />
                    </div>

                    <div className="common-form-group">
                        <label>Status</label>
                        <input type="text" value="Successful" readOnly />
                    </div>

                    <div className="common-form-actions common-full-width">
                        <Link
                            to="/activity-logs"
                            className="common-btn common-btn-secondary"
                        >
                            Back to Activity Logs
                        </Link>
                    </div>
                </div>
            </div>
        </div>
    );
}

export default ActivityLogDetails;
