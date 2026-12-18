
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import Modal from "../../components/common/Modal";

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

type ModalType = "success" | "error" | "confirm";

interface ModalState {
  isOpen: boolean;
  title: string;
  message: string;
  type: ModalType;
  onConfirm?: () => void;
}

function Customers() {
  const [customers, setCustomers] = useState<Customer[]>([]);
  const [projectCounts, setProjectCounts] = useState<Record<number, number>>({});
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [search, setSearch] = useState("");

  // Pagination states
  const [currentPage, setCurrentPage] = useState(1);
  const customersPerPage = 10;

  // Modal state
  const [modal, setModal] = useState<ModalState>({
    isOpen: false,
    title: "",
    message: "",
    type: "success",
  });

  const showModal = (
    title: string,
    message: string,
    type: ModalType,
    onConfirm?: () => void
  ) => {
    setModal({
      isOpen: true,
      title,
      message,
      type,
      onConfirm,
    });
  };

  const closeModal = () => {
    setModal((previous) => ({
      ...previous,
      isOpen: false,
      onConfirm: undefined,
    }));
  };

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
        const message =
          err instanceof Error ? err.message : "Something went wrong.";

        setError(message);
        showModal("Error", message, "error");
      } finally {
        setLoading(false);
      }
    };

    fetchCustomers();
  }, []);

  // Delete customer after confirmation
  const deleteCustomer = async (customerId: number) => {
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

      showModal(
        "Success",
        "Customer deleted successfully!",
        "success"
      );
    } catch (err) {
      const message =
        err instanceof Error ? err.message : "Something went wrong.";

      showModal("Error", message, "error");
    }
  };

  // Open delete confirmation modal
  const handleDelete = (customerId: number) => {
    showModal(
      "Confirm Delete",
      "Are you sure you want to delete this customer?",
      "confirm",
      () => {
        void deleteCustomer(customerId);
      }
    );
  };

  const filteredCustomers = customers.filter((customer) =>
    customer.customer_name.toLowerCase().includes(search.toLowerCase())
  );

  // Reset pagination when searching
  useEffect(() => {
    setCurrentPage(1);
  }, [search]);

  // Calculate pagination
  const totalPages = Math.max(
    1,
    Math.ceil(filteredCustomers.length / customersPerPage)
  );

  useEffect(() => {
    if (currentPage > totalPages) {
      setCurrentPage(totalPages);
    }
  }, [currentPage, totalPages]);

  const startIndex = (currentPage - 1) * customersPerPage;
  const endIndex = startIndex + customersPerPage;

  const currentCustomers = filteredCustomers.slice(startIndex, endIndex);

  const pageNumbers = Array.from(
    { length: totalPages },
    (_, index) => index + 1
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
          <>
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
                  {currentCustomers.length > 0 ? (
                    currentCustomers.map((customer) => (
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

            {/* Pagination */}
            <div className="pagination-container">
              <div className="pagination-info">
                Showing{" "}
                {filteredCustomers.length === 0 ? 0 : startIndex + 1} to{" "}
                {Math.min(endIndex, filteredCustomers.length)} of{" "}
                {filteredCustomers.length} customers
              </div>

              <div className="pagination-buttons">
                <button
                  className="pagination-btn"
                  onClick={() => setCurrentPage(currentPage - 1)}
                  disabled={currentPage === 1}
                >
                  Previous
                </button>

                {pageNumbers.map((page) => (
                  <button
                    key={page}
                    className={`pagination-btn ${
                      currentPage === page ? "pagination-active" : ""
                    }`}
                    onClick={() => setCurrentPage(page)}
                  >
                    {page}
                  </button>
                ))}

                <button
                  className="pagination-btn"
                  onClick={() => setCurrentPage(currentPage + 1)}
                  disabled={currentPage === totalPages}
                >
                  Next
                </button>
              </div>
            </div>
          </>
        )}
      </div>

      {/* Reusable Modal */}
      <Modal
        isOpen={modal.isOpen}
        title={modal.title}
        message={modal.message}
        type={modal.type}
        onClose={closeModal}
        onConfirm={modal.onConfirm}
      />
    </div>
  );
}

export default Customers;
