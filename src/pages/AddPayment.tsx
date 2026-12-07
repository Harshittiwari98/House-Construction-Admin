
import { Link } from "react-router-dom";

function AddPayment() {
    return (
        <div className="common-page">
            <div className="common-header">
                <div>
                    <h1>Add Payment</h1>
                    <p>Enter the payment details below.</p>
                </div>

                <div className="admin-profile">Admin</div>
            </div>

            <div className="common-card">
                <div className="common-section-header">
                    <h3>Payment Information</h3>
                </div>

                <form className="common-form">
                    <div className="common-form-group">
                        <label>Transaction ID</label>
                        <input
                            type="text"
                            placeholder="Enter transaction ID"
                        />
                    </div>

                    <div className="common-form-group">
                        <label>Project</label>
                        <select defaultValue="">
                            <option value="">Select Project</option>
                            <option value="residential">Residential Building</option>
                            <option value="commercial">Commercial Complex</option>
                            <option value="office">Office Construction</option>
                        </select>
                    </div>

                    <div className="common-form-group">
                        <label>Customer</label>
                        <select defaultValue="">
                            <option value="">Select Customer</option>
                            <option value="rahul">Rahul Sharma</option>
                            <option value="amit">Amit Verma</option>
                            <option value="priya">Priya Patel</option>
                        </select>
                    </div>

                    <div className="common-form-group">
                        <label>Amount (₹)</label>
                        <input type="number" placeholder="Enter amount" />
                    </div>

                    <div className="common-form-group">
                        <label>Payment Date</label>
                        <input type="date" />
                    </div>

                    <div className="common-form-group">
                        <label>Payment Method</label>
                        <select defaultValue="">
                            <option value="">Select Payment Method</option>
                            <option value="cash">Cash</option>
                            <option value="bank-transfer">Bank Transfer</option>
                            <option value="upi">UPI</option>
                            <option value="cheque">Cheque</option>
                        </select>
                    </div>

                    <div className="common-form-group">
                        <label>Reference Number</label>
                        <input
                            type="text"
                            placeholder="Enter reference number"
                        />
                    </div>

                    <div className="common-form-group">
                        <label>Status</label>
                        <select defaultValue="paid">
                            <option value="paid">Paid</option>
                            <option value="pending">Pending</option>
                            <option value="failed">Failed</option>
                        </select>
                    </div>

                    <div className="common-form-group common-full-width">
                        <label>Description</label>
                        <textarea
                            placeholder="Enter payment description"
                            rows={3}
                        />
                    </div>

                    <div className="common-form-actions common-full-width">
                        <Link
                            to="/payments"
                            className="common-btn common-btn-secondary"
                        >
                            Cancel
                        </Link>

                        <button
                            type="button"
                            className="common-btn common-btn-primary"
                        >
                            Record Payment
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
}

export default AddPayment;
