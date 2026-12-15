
import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";

interface Site {
    id: number;
    site_name: string;
    status: string;
}

function AddWorker() {
    const navigate = useNavigate();

    const [sites, setSites] = useState<Site[]>([]);
    const [loadingSites, setLoadingSites] = useState(true);
    const [submitting, setSubmitting] = useState(false);
    const [error, setError] = useState("");

    const [formData, setFormData] = useState({
        worker_name: "",
        mobile_number: "",
        email: "",
        designation: "",
        site: "",
        monthly_salary: "",
        joining_date: "",
        address: "",
        status: "active",
    });

    // Fetch active sites
    useEffect(() => {
        const fetchSites = async () => {
            try {
                const token = sessionStorage.getItem("accessToken");

                const response = await fetch(
                    "http://127.0.0.1:8000/api/sites/",
                    {
                        headers: {
                            Authorization: `Bearer ${token}`,
                            "Content-Type": "application/json",
                        },
                    }
                );

                if (!response.ok) {
                    throw new Error("Failed to fetch site data.");
                }

                const data: Site[] = await response.json();

                setSites(
                    data.filter((site) => site.status === "active")
                );
            } catch (err) {
                setError(
                    err instanceof Error
                        ? err.message
                        : "Something went wrong."
                );
            } finally {
                setLoadingSites(false);
            }
        };

        fetchSites();
    }, []);

    // Handle form input changes
    const handleChange = (
        e: React.ChangeEvent<
            HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement
        >
    ) => {
        const { name, value } = e.target;

        setFormData((previous) => ({
            ...previous,
            [name]: value,
        }));
    };

    // Submit worker data
    const handleSubmit = async (
        e: React.FormEvent<HTMLFormElement>
    ) => {
        e.preventDefault();

        setError("");

        if (!formData.site) {
            setError("Please select an assigned site.");
            return;
        }

        if (Number(formData.monthly_salary) <= 0) {
            setError("Monthly salary must be greater than zero.");
            return;
        }

        try {
            setSubmitting(true);

            const token = sessionStorage.getItem("accessToken");

            const response = await fetch(
                "http://127.0.0.1:8000/api/workers/",
                {
                    method: "POST",
                    headers: {
                        Authorization: `Bearer ${token}`,
                        "Content-Type": "application/json",
                    },
                    body: JSON.stringify({
                        ...formData,
                        site: Number(formData.site),
                        email: formData.email || null,
                        monthly_salary: formData.monthly_salary,
                    }),
                }
            );

            const data = await response.json();

            if (!response.ok) {
                const message =
                    typeof data === "object" && data !== null
                        ? Object.entries(data)
                            .map(([field, errors]) =>
                                `${field}: ${Array.isArray(errors)
                                    ? errors.join(", ")
                                    : String(errors)}`
                            )
                            .join("\n")
                        : "Failed to create worker.";

                throw new Error(message);
            }

            alert("Worker created successfully!");

            navigate("/workers");
        } catch (err) {
            setError(
                err instanceof Error
                    ? err.message
                    : "Something went wrong."
            );
        } finally {
            setSubmitting(false);
        }
    };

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

                <form className="common-form" onSubmit={handleSubmit}>

                    <div className="common-form-group">
                        <label>Worker Name</label>
                        <input
                            type="text"
                            name="worker_name"
                            placeholder="Enter worker name"
                            value={formData.worker_name}
                            onChange={handleChange}
                            required
                        />
                    </div>

                    <div className="common-form-group">
                        <label>Mobile Number</label>
                        <input
                            type="tel"
                            name="mobile_number"
                            placeholder="Enter mobile number"
                            value={formData.mobile_number}
                            onChange={handleChange}
                            required
                        />
                    </div>

                    <div className="common-form-group">
                        <label>Email Address</label>
                        <input
                            type="email"
                            name="email"
                            placeholder="Enter email address"
                            value={formData.email}
                            onChange={handleChange}
                        />
                    </div>

                    <div className="common-form-group">
                        <label>Designation</label>
                        <select
                            name="designation"
                            value={formData.designation}
                            onChange={handleChange}
                            required
                        >
                            <option value="" disabled>
                                Select designation
                            </option>
                            <option value="Mason">Mason</option>
                            <option value="Carpenter">Carpenter</option>
                            <option value="Electrician">Electrician</option>
                            <option value="Plumber">Plumber</option>
                            <option value="Painter">Painter</option>
                            <option value="Helper">Helper</option>
                            <option value="Supervisor">Supervisor</option>
                        </select>
                    </div>

                    <div className="common-form-group">
                        <label>Assigned Site</label>
                        <select
                            name="site"
                            value={formData.site}
                            onChange={handleChange}
                            required
                            disabled={loadingSites || sites.length === 0}
                        >
                            <option value="" disabled>
                                {loadingSites
                                    ? "Loading sites..."
                                    : sites.length === 0
                                        ? "No active sites available"
                                        : "Select site"}
                            </option>

                            {sites.map((site) => (
                                <option
                                    key={site.id}
                                    value={site.id}
                                >
                                    {site.site_name}
                                </option>
                            ))}
                        </select>
                    </div>

                    <div className="common-form-group">
                        <label>Monthly Salary (₹)</label>
                        <input
                            type="number"
                            name="monthly_salary"
                            placeholder="Enter monthly salary"
                            min="0.01"
                            step="0.01"
                            value={formData.monthly_salary}
                            onChange={handleChange}
                            required
                        />
                    </div>

                    <div className="common-form-group">
                        <label>Joining Date</label>
                        <input
                            type="date"
                            name="joining_date"
                            value={formData.joining_date}
                            onChange={handleChange}
                            required
                        />
                    </div>

                    <div className="common-form-group">
                        <label>Address</label>
                        <textarea
                            name="address"
                            placeholder="Enter worker address"
                            rows={3}
                            value={formData.address}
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
                            <option value="active">Active</option>
                            <option value="inactive">Inactive</option>
                        </select>
                    </div>

                    {error && (
                        <div className="common-full-width">
                            <p style={{ color: "red", whiteSpace: "pre-line" }}>
                                {error}
                            </p>
                        </div>
                    )}

                    <div className="common-form-actions common-full-width">
                        <Link
                            to="/workers"
                            className="common-btn common-btn-secondary"
                        >
                            Cancel
                        </Link>

                        <button
                            type="submit"
                            className="common-btn common-btn-primary"
                            disabled={submitting || loadingSites || sites.length === 0}
                        >
                            {submitting ? "Creating..." : "Create Worker"}
                        </button>
                    </div>

                </form>
            </div>
        </div>
    );
}

export default AddWorker;
