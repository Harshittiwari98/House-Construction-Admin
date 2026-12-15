
import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";

interface Customer {
  id: number;
  customer_name: string;
  email: string | null;
  mobile_number: string | null;
  alternate_mobile: string | null;
  address: string;
  city: string;
  state: string;
  pin_code: string;
  status: "active" | "inactive";
  created_at: string;
  updated_at: string;
}

function CustomerDetails() {
  const { id } = useParams();

  const [customer, setCustomer] = useState<Customer | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchCustomer = async () => {
      try {
        const token = sessionStorage.getItem("accessToken");

        const response = await fetch(
          `http://127.0.0.1:8000/api/customers/${id}/`,
          {
            headers: {
              Authorization: `Bearer ${token}`,
            },
          }
        );

        if (!response.ok) {
          throw new Error("Failed to load customer details.");
        }

        const data = await response.json();
        setCustomer(data);
      } catch (err) {
        setError(
          err instanceof Error ? err.message : "Something went wrong."
        );
      } finally {
        setLoading(false);
      }
    };

    fetchCustomer();
  }, [id]);

  if (loading) {
    return <div className="common-page"><p>Loading customer details...</p></div>;
  }

  if (error || !customer) {
    return (
      <div className="common-page">
        <p>{error || "Customer not found."}</p>
        <Link to="/customers" className="common-btn common-btn-secondary">
          Back to Customers
        </Link>
      </div>
    );
  }

  return (
    <div className="common-page">
      <div className="common-header">
        <div>
          <h2>Customer Details</h2>
          <p>View complete customer information</p>
        </div>

        <Link to="/customers" className="common-btn common-btn-secondary">
          Back to Customers
        </Link>
      </div>

      <div className="common-card">
        <div className="common-section-header">
          <h3>{customer.customer_name}</h3>

          <span
            className={`common-status ${
              customer.status === "active"
                ? "common-status-active"
                : "common-status-inactive"
            }`}
          >
            {customer.status}
          </span>
        </div>

        <div className="common-details-grid">
          <div>
            <label>Customer ID</label>
            <p>{customer.id}</p>
          </div>

          <div>
            <label>Customer Name</label>
            <p>{customer.customer_name}</p>
          </div>

          <div>
            <label>Email Address</label>
            <p>{customer.email || "-"}</p>
          </div>

          <div>
            <label>Mobile Number</label>
            <p>{customer.mobile_number || "-"}</p>
          </div>

          <div>
            <label>Alternate Mobile</label>
            <p>{customer.alternate_mobile || "-"}</p>
          </div>

          <div>
            <label>City</label>
            <p>{customer.city || "-"}</p>
          </div>

          <div>
            <label>State</label>
            <p>{customer.state || "-"}</p>
          </div>

          <div>
            <label>PIN Code</label>
            <p>{customer.pin_code || "-"}</p>
          </div>

          <div className="common-details-full">
            <label>Address</label>
            <p>{customer.address || "-"}</p>
          </div>

          <div>
            <label>Created At</label>
            <p>{new Date(customer.created_at).toLocaleString()}</p>
          </div>

          <div>
            <label>Last Updated</label>
            <p>{new Date(customer.updated_at).toLocaleString()}</p>
          </div>
        </div>

        <Link
          to={`/customers/edit/${customer.id}`}
          className="common-btn common-btn-primary"
        >
          Edit Customer
        </Link>
      </div>
    </div>
  );
}

export default CustomerDetails;
