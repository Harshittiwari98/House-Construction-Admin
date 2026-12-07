
import { Link } from "react-router-dom";

function GenerateReport() {
    return (
        <div className="common-page">
            <div className="common-header">
                <div>
                    <h1>Generate Report</h1>
                    <p>Enter the details to generate a report.</p>
                </div>

                <div className="admin-profile">Admin</div>
            </div>

            <div className="common-card">
                <div className="common-section-header">
                    <h3>Report Information</h3>
                </div>

                <form className="common-form">
                    <div className="common-form-group">
                        <label>Report Name</label>
                        <input
                            type="text"
                            placeholder="Enter report name"
                        />
                    </div>

                    <div className="common-form-group">
                        <label>Report Type</label>
                        <select defaultValue="">
                            <option value="">Select Report Type</option>
                            <option value="project">Project Report</option>
                            <option value="financial">Financial Report</option>
                            <option value="worker">Worker Report</option>
                            <option value="material">Material Report</option>
                            <option value="payment">Payment Report</option>
                        </select>
                    </div>

                    <div className="common-form-group">
                        <label>Project</label>
                        <select defaultValue="">
                            <option value="">All Projects</option>
                            <option value="residential">Residential Building</option>
                            <option value="commercial">Commercial Complex</option>
                            <option value="office">Office Construction</option>
                        </select>
                    </div>

                    <div className="common-form-group">
                        <label>Start Date</label>
                        <input type="date" />
                    </div>

                    <div className="common-form-group">
                        <label>End Date</label>
                        <input type="date" />
                    </div>

                    <div className="common-form-group">
                        <label>Export Format</label>
                        <select defaultValue="pdf">
                            <option value="pdf">PDF</option>
                            <option value="excel">Excel</option>
                            <option value="csv">CSV</option>
                        </select>
                    </div>

                    <div className="common-form-actions common-full-width">
                        <Link
                            to="/reports"
                            className="common-btn common-btn-secondary"
                        >
                            Cancel
                        </Link>

                        <button
                            type="button"
                            className="common-btn common-btn-primary"
                        >
                            Generate Report
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
}

export default GenerateReport;
