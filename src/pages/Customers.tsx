

import { Link } from "react-router-dom";

function Customers() {
  const customers = [
    {
      id: 1,
      name: "Rahul Sharma",
      email: "rahul@example.com",
      mobile: "9876543210",
      address: "Indore, Madhya Pradesh",
      projects: 2,
      status: "Active",
    },
    {
      id: 2,
      name: "Priya Verma",
      email: "priya@example.com",
      mobile: "9876543211",
      address: "Bhopal, Madhya Pradesh",
      projects: 1,
      status: "Active",
    },
    {
      id: 3,
      name: "Amit Patel",
      email: "amit@example.com",
      mobile: "9876543212",
      address: "Ujjain, Madhya Pradesh",
      projects: 0,
      status: "Inactive",
    },
  ];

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
            disabled
          />
        </div>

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
              {customers.map((customer) => (
                <tr key={customer.id}>
                  <td>{customer.id}</td>
                  <td>{customer.name}</td>
                  <td>{customer.email}</td>
                  <td>{customer.mobile}</td>
                  <td>{customer.address}</td>
                  <td>{customer.projects}</td>
                  <td>
                    <span
                      className={`common-status ${
                        customer.status === "Active"
                          ? "common-status-active"
                          : "common-status-inactive"
                      }`}
                    >
                      {customer.status}
                    </span>
                  </td>
                  <td>
                    <button
                      type="button"
                      className="common-btn common-btn-secondary"
                      disabled
                    >
                      View
                    </button>{" "}
                    <button
                      type="button"
                      className="common-btn common-btn-primary"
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

export default Customers;
