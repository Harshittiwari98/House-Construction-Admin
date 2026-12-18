import { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import Modal from "../../components/common/Modal";

interface Project {
    id: number;
    project_name: string;
    customer: number;
}

interface Customer {
    id: number;
    customer_name: string;
    status: string;
}

interface Payment {
    transaction_id: string;
    project: number;
    customer: number;
    amount: string;
    payment_date: string;
    payment_method: string;
    reference_number: string;
    status: string;
    description: string;
}

function EditPayment() {
    const { id } = useParams();
    const navigate = useNavigate();
    const token = sessionStorage.getItem("accessToken");

    const [projects, setProjects] = useState<Project[]>([]);
    const [customers, setCustomers] = useState<Customer[]>([]);
    const [loading, setLoading] = useState(true);
    const [saving, setSaving] = useState(false);

    const [formData, setFormData] = useState({
        transaction_id: "",
        project: "",
        customer: "",
        amount: "",
        payment_date: "",
        payment_method: "",
        reference_number: "",
        status: "paid",
        description: "",
    });

    const [modalOpen, setModalOpen] = useState(false);
    const [modalTitle, setModalTitle] = useState("");
    const [modalMessage, setModalMessage] = useState("");
    const [modalType, setModalType] = useState<"success" | "error">("error");

    const showModal = (
        title: string,
        message: string,
        type: "success" | "error"
    ) => {
        setModalTitle(title);
        setModalMessage(message);
        setModalType(type);
        setModalOpen(true);
    };

    useEffect(() => {
        const fetchData = async () => {
            try {
                if (!token) {
                    navigate("/login", { replace: true });
                    return;
                }

                const headers = {
                    Authorization: `Bearer ${token}`,
                };

                const [paymentResponse, projectResponse, customerResponse] =
                    await Promise.all([
                        fetch(`http://127.0.0.1:8000/api/payments/${id}/`, {
                            headers,
                        }),
                        fetch("http://127.0.0.1:8000/api/projects/", {
                            headers,
                        }),
                        fetch("http://127.0.0.1:8000/api/customers/", {
                            headers,
                        }),
                    ]);

                if (
                    paymentResponse.status === 401 ||
                    projectResponse.status === 401 ||
                    customerResponse.status === 401
                ) {
                    sessionStorage.clear();
                    navigate("/login", { replace: true });
                    return;
                }

                if (
                    !paymentResponse.ok ||
                    !projectResponse.ok ||
                    !customerResponse.ok
                ) {
                    throw new Error("Failed to load payment information.");
                }

                const payment: Payment = await paymentResponse.json();
                const projectData = await projectResponse.json();
                const customerData = await customerResponse.json();

                setProjects(
                    Array.isArray(projectData)
                        ? projectData
                        : projectData.results || []
                );

                setCustomers(
                    Array.isArray(customerData)
                        ? customerData
                        : customerData.results || []
                );

                setFormData({
                    transaction_id: payment.transaction_id,
                    project: String(payment.project),
                    customer: String(payment.customer),
                    amount: payment.amount,
                    payment_date: payment.payment_date,
                    payment_method: payment.payment_method,
                    reference_number: payment.reference_number || "",
                    status: payment.status,
                    description: payment.description || "",
                });
            } catch (err) {
                showModal(
                    "Error",
                    err instanceof Error
                        ? err.message
                        : "Something went wrong.",
                    "error"
                );
            } finally {
                setLoading(false);
            }
        };

        fetchData();
    }, [id, token, navigate]);

    const selectedProject = projects.find(
        (project) => project.id === Number(formData.project)
    );

    const selectedCustomer = customers.find(
        (customer) => customer.id === Number(formData.customer)
    );

    const handleChange = (
        e: React.ChangeEvent<
            HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement
        >
    ) => {
        const { name, value } = e.target;

        setFormData((prev) => ({
            ...prev,
            [name]: value,
            ...(name === "project"
                ? {
                    customer:
                        projects.find(
                            (project) => project.id === Number(value)
                        )?.customer.toString() || "",
                }
                : {}),
        }));
    };

    const handleSubmit = async (
        e: React.FormEvent<HTMLFormElement>
    ) => {
        e.preventDefault();

        if (!selectedProject || !selectedCustomer) {
            showModal(
                "Validation Error",
                "Please select a valid project and customer.",
                "error"
            );
            return;
        }

        if (Number(formData.amount) <= 0) {
            showModal(
                "Validation Error",
                "Payment amount must be greater than zero.",
                "error"
            );
            return;
        }

        setSaving(true);

        try {
            if (!token) {
                navigate("/login", { replace: true });
                return;
            }

            const response = await fetch(
                `http://127.0.0.1:8000/api/payments/${id}/`,
                {
                    method: "PUT",
                    headers: {
                        "Content-Type": "application/json",
                        Authorization: `Bearer ${token}`,
                    },
                    body: JSON.stringify({
                        ...formData,
                        project: Number(formData.project),
                        customer: Number(formData.customer),
                        amount: Number(formData.amount).toFixed(2),
                    }),
                }
            );

            if (response.status === 401) {
                sessionStorage.clear();
                navigate("/login", { replace: true });
                return;
            }

            const data = await response.json();

            if (!response.ok) {
                const errorMessage =
                    typeof data === "object" && data !== null
                        ? Object.entries(data)
                            .map(([key, value]) =>
                                `${key}: ${
                                    Array.isArray(value)
                                        ? value.join(", ")
                                        : String(value)
                                }`
                            )
                            .join("\n")
                        : "Failed to update payment.";

                throw new Error(errorMessage);
            }

            showModal(
                "Success",
                "Payment updated successfully!",
                "success"
            );
        } catch (err) {
            showModal(
                "Error",
                err instanceof Error
                    ? err.message
                    : "Something went wrong.",
                "error"
            );
        } finally {
            setSaving(false);
        }
    };

    if (loading) {
        return (
            <div className="common-page">
                <p>Loading payment information...</p>

                <Modal
                    isOpen={modalOpen}
                    title={modalTitle}
                    message={modalMessage}
                    type={modalType}
                    onClose={() => setModalOpen(false)}
                />
            </div>
        );
    }

    return (
        <div className="common-page">
            <div className="common-header">
                <div>
                    <h1>Edit Payment</h1>
                    <p>Update the payment information below.</p>
                </div>

                <div className="admin-profile">Admin</div>
            </div>

            <div className="common-card">
                <div className="common-section-header">
                    <h3>Payment Information</h3>
                </div>

                <form className="common-form" onSubmit={handleSubmit}>
                    <div className="common-form-group">
                        <label>Transaction ID</label>
                        <input
                            type="text"
                            name="transaction_id"
                            value={formData.transaction_id}
                            onChange={handleChange}
                            required
                        />
                    </div>

                    <div className="common-form-group">
                        <label>Project</label>
                        <select
                            name="project"
                            value={formData.project}
                            onChange={handleChange}
                            required
                        >
                            <option value="">Select Project</option>
                            {projects.map((project) => (
                                <option key={project.id} value={project.id}>
                                    {project.project_name}
                                </option>
                            ))}
                        </select>
                    </div>

                    <div className="common-form-group">
                        <label>Customer</label>
                        <select
                            name="customer"
                            value={formData.customer}
                            disabled
                            required
                        >
                            {selectedCustomer && (
                                <option value={selectedCustomer.id}>
                                    {selectedCustomer.customer_name}
                                </option>
                            )}
                        </select>
                    </div>

                    <div className="common-form-group">
                        <label>Amount (₹)</label>
                        <input
                            type="number"
                            name="amount"
                            value={formData.amount}
                            onChange={handleChange}
                            min="0.01"
                            step="0.01"
                            required
                        />
                    </div>

                    <div className="common-form-group">
                        <label>Payment Date</label>
                        <input
                            type="date"
                            name="payment_date"
                            value={formData.payment_date}
                            onChange={handleChange}
                            required
                        />
                    </div>

                    <div className="common-form-group">
                        <label>Payment Method</label>
                        <select
                            name="payment_method"
                            value={formData.payment_method}
                            onChange={handleChange}
                            required
                        >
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
                            name="reference_number"
                            value={formData.reference_number}
                            onChange={handleChange}
                        />
                    </div>

                    <div className="common-form-group">
                        <label>Status</label>
                        <select
                            name="status"
                            value={formData.status}
                            onChange={handleChange}
                        >
                            <option value="paid">Paid</option>
                            <option value="pending">Pending</option>
                            <option value="failed">Failed</option>
                        </select>
                    </div>

                    <div className="common-form-group common-full-width">
                        <label>Description</label>
                        <textarea
                            name="description"
                            value={formData.description}
                            onChange={handleChange}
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
                            type="submit"
                            className="common-btn common-btn-primary"
                            disabled={saving}
                        >
                            {saving ? "Updating..." : "Update Payment"}
                        </button>
                    </div>
                </form>
            </div>

            <Modal
                isOpen={modalOpen}
                title={modalTitle}
                message={modalMessage}
                type={modalType}
                onClose={() => {
                    setModalOpen(false);

                    if (modalType === "success") {
                        navigate("/payments");
                    }
                }}
            />
        </div>
    );
}

export default EditPayment;