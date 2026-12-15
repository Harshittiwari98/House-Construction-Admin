
import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";

interface Payment {
  id: number;
  transaction_id: string;
  project_name: string;
  customer_name: string;
  amount: string;
  payment_date: string;
  payment_method: string;
  reference_number: string;
  status: "paid" | "pending" | "failed";
  description: string;
  created_at: string;
  updated_at: string;
}

function PaymentDetails() {
  const { id } = useParams();

  const [payment, setPayment] = useState<Payment | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchPayment = async () => {
      try {
        const token = sessionStorage.getItem("accessToken");

        const response = await fetch(
          `http://127.0.0.1:8000/api/payments/${id}/`,
          {
            headers: {
              Authorization: `Bearer ${token}`,
            },
          }
        );

        if (!response.ok) {
          throw new Error("Failed to load payment details.");
        }

        const data = await response.json();
        setPayment(data);
      } catch (err) {
        setError(
          err instanceof Error ? err.message : "Something went wrong."
        );
      } finally {
        setLoading(false);
      }
    };

    fetchPayment();
  }, [id]);

  if (loading) {
    return (
      <div className="common-page">
        <p>Loading payment details...</p>
      </div>
    );
  }

  if (error || !payment) {
    return (
      <div className="common-page">
        <p>{error || "Payment not found."}</p>
        <Link to="/payments" className="common-btn common-btn-secondary">
          Back to Payments
        </Link>
      </div>
    );
  }

  return (
    <div className="common-page">
      <div className="common-header">
        <div>
          <h2>Payment Details</h2>
          <p>View complete payment information</p>
        </div>

        <Link to="/payments" className="common-btn common-btn-secondary">
          Back to Payments
        </Link>
      </div>

      <div className="common-card">
        <div className="common-section-header">
          <h3>{payment.transaction_id}</h3>

          <span
            className={`common-status ${
              payment.status === "paid"
                ? "common-status-active"
                : "common-status-pending"
            }`}
          >
            {payment.status}
          </span>
        </div>

        <div className="common-details-grid">
          <div>
            <label>Payment ID</label>
            <p>{payment.id}</p>
          </div>

          <div>
            <label>Transaction ID</label>
            <p>{payment.transaction_id}</p>
          </div>

          <div>
            <label>Project</label>
            <p>{payment.project_name}</p>
          </div>

          <div>
            <label>Customer</label>
            <p>{payment.customer_name}</p>
          </div>

          <div>
            <label>Amount</label>
            <p>
              ₹{Number(payment.amount).toLocaleString("en-IN", {
                minimumFractionDigits: 2,
                maximumFractionDigits: 2,
              })}
            </p>
          </div>

          <div>
            <label>Payment Date</label>
            <p>{payment.payment_date}</p>
          </div>

          <div>
            <label>Payment Method</label>
            <p>{payment.payment_method}</p>
          </div>

          <div>
            <label>Reference Number</label>
            <p>{payment.reference_number || "-"}</p>
          </div>

          <div>
            <label>Status</label>
            <p>{payment.status}</p>
          </div>

          <div className="common-details-full">
            <label>Description</label>
            <p>{payment.description || "-"}</p>
          </div>

          <div>
            <label>Created At</label>
            <p>{new Date(payment.created_at).toLocaleString()}</p>
          </div>

          <div>
            <label>Last Updated</label>
            <p>{new Date(payment.updated_at).toLocaleString()}</p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default PaymentDetails;
