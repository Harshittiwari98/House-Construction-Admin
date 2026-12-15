
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

interface Customer {
  id: number;
  customer_name: string;
  email: string | null;
  mobile_number: string | null;
  address: string;
  city: string;
  state: string;
  status: "active" | "inactive";
}

interface Project {
  id: number;
  customer: number;
}

function Customers() {
  const [customers, setCustomers] = useState<Customer[]>([]);
  const [projectCounts, setProjectCounts] = useState<Record<number, number>>({});
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [search, setSearch] = useState("");

  const storedUser = sessionStorage.getItem("user");
  const currentUser = storedUser ? JSON.parse(storedUser) : null;

  const isAdmin = currentUser?.role?.toLowerCase() === "admin";

  useEffect(() => {
    const fetchCustomers = async () => {
      try {
        const token = sessionStorage.getItem("accessToken");

        const headers = {
          Authorization: `Bearer ${token}`,
          "Content-Type": "application/json",
        };

        const [customerResponse, projectResponse] = await Promise.all([
          fetch("http://127.0.0.1:8000/api/customers/", { headers }),
          fetch("http://127.0.0.1:8000/api/projects/", { headers }),
        ]);

        if (!customerResponse.ok || !projectResponse.ok) {
          throw new Error("Failed to fetch customer or project data.");
        }

        const customerData: Customer[] = await customerResponse.json();
        const projectData: Project[] = await projectResponse.json();

        setCustomers(customerData);

        const counts: Record<number, number> = {};

        projectData.forEach((project) => {
          counts[project.customer] = (counts[project.customer] || 0) + 1;
        });

        setProjectCounts(counts);
      } catch (err) {
        setError(
          err instanceof Error ? err.message : "Something went wrong."
        );
      } finally {
        setLoading(false);
      }
    };

    fetchCustomers();
  }, []);

  const handleDelete = async (customerId: number) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this customer?"
    );

    if (!confirmDelete) return;

    try {
      const token = sessionStorage.getItem("accessToken");

      const response = await fetch(
        `http://127.0.0.1:8000/api/customers/${customerId}/`,
        {
          method: "DELETE",
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      if (!response.ok) {
        throw new Error("Failed to delete customer.");
      }

      setCustomers((previous) =>
        previous.filter((customer) => customer.id !== customerId)
      );

      alert("Customer deleted successfully!");
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Something went wrong."
      );
    }
  };

  const filteredCustomers = customers.filter((customer) =>
    customer.customer_name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="common-page">
      <div className="common-header">
        <div>
          <h2>Customer Management</h2>
          <p>Manage construction project customers</p>
        </div>

        <Link
          to="/customers/add"
          className="common-btn common-btn-primary"
        >
          + Add Customer
        </Link>
      </div>

      <div className="common-card">
        <div className="common-section-header">
          <h3>All Customers</h3>

          <input
            type="text"
            placeholder="Search customers..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>

        {loading && <p>Loading customers...</p>}

        {error && <p>{error}</p>}

        {!loading && !error && (
          <div className="common-table-wrapper">
            <table className="common-table">
              <thead>
                <tr>
                  <th>ID</th>
                  <th>Customer Name</th>
                  <th>Email</th>
                  <th>Mobile</th>
                  <th>Address</th>
                  <th>Total Projects</th>
                  <th>Status</th>
                  <th>Actions</th>
                </tr>
              </thead>

              <tbody>
                {filteredCustomers.length > 0 ? (
                  filteredCustomers.map((customer) => (
                    <tr key={customer.id}>
                      <td>{customer.id}</td>
                      <td>{customer.customer_name}</td>
                      <td>{customer.email || "-"}</td>
                      <td>{customer.mobile_number || "-"}</td>
                      <td>
                        {[customer.address, customer.city, customer.state]
                          .filter(Boolean)
                          .join(", ") || "-"}
                      </td>

                      <td>{projectCounts[customer.id] || 0}</td>

                      <td>
                        <span
                          className={`common-status ${
                            customer.status === "active"
                              ? "common-status-active"
                              : "common-status-inactive"
                          }`}
                        >
                          {customer.status}
                        </span>
                      </td>

                      <td>
                        <div className="common-actions">
                          <Link
                            to={`/customers/view/${customer.id}`}
                            className="common-btn common-btn-secondary"
                          >
                            View
                          </Link>

                          <Link
                            to={`/customers/edit/${customer.id}`}
                            className="common-btn common-btn-primary"
                          >
                            Edit
                          </Link>

                          {isAdmin && (
                            <button
                              type="button"
                              className="common-btn common-btn-danger"
                              onClick={() => handleDelete(customer.id)}
                            >
                              Delete
                            </button>
                          )}
                        </div>
                      </td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan={8}>No customers found.</td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}

export default Customers;
