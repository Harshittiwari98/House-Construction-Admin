
import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import Modal from "../../components/common/Modal";

interface Activity {
    id: number;
    user: string | null;
    action: string;
    module: string;
    description: string;
    ip_address: string | null;
    status: string;
    created_at: string;
}

function ActivityLogs() {
    const navigate = useNavigate();
    const token = sessionStorage.getItem("accessToken");

    const [activities, setActivities] = useState<Activity[]>([]);
    const [loading, setLoading] = useState(true);

    const [modalOpen, setModalOpen] = useState(false);
    const [modalMessage, setModalMessage] = useState("");

    // Pagination
    const [currentPage, setCurrentPage] = useState(1);
    const activitiesPerPage = 10;

    useEffect(() => {
        if (!token) {
            navigate("/login", { replace: true });
            return;
        }

        const fetchActivities = async () => {
            try {
                const response = await fetch(
                    "http://127.0.0.1:8000/api/activity-logs/",
                    {
                        method: "GET",
                        headers: {
                            Authorization: `Bearer ${token}`,
                            "Content-Type": "application/json",
                        },
                    }
                );

                if (!response.ok) {
                    throw new Error("Failed to fetch activity logs.");
                }

                const data = await response.json();

                setActivities(
                    Array.isArray(data) ? data : data.results || []
                );
            } catch (err) {
                setModalMessage(
                    err instanceof Error
                        ? err.message
                        : "Something went wrong."
                );
                setModalOpen(true);
            } finally {
                setLoading(false);
            }
        };

        fetchActivities();
    }, [token, navigate]);

    const formatDate = (date: string) => {
        return new Date(date).toLocaleString("en-IN", {
            day: "2-digit",
            month: "short",
            year: "numeric",
            hour: "2-digit",
            minute: "2-digit",
        });
    };

    // Pagination calculations
    const totalPages = Math.ceil(
        activities.length / activitiesPerPage
    );

    const indexOfLastActivity = currentPage * activitiesPerPage;
    const indexOfFirstActivity = indexOfLastActivity - activitiesPerPage;

    const currentActivities = activities.slice(
        indexOfFirstActivity,
        indexOfLastActivity
    );

    return (
        <div className="common-page">
            <div className="common-header">
                <div>
                    <h1>Activity Logs</h1>
                    <p>Track system activities and user actions</p>
                </div>

                <div className="admin-profile">Admin</div>
            </div>

            <div className="common-section-header">
                <div>
                    <h2>Activity Logs</h2>
                    <p>View recent system activities</p>
                </div>
            </div>

            <div className="common-card">
                <div className="common-section-header">
                    <h3>Recent Activities</h3>
                </div>

                <div className="common-table-wrapper">
                    <table className="common-table">
                        <thead>
                            <tr>
                                <th>ID</th>
                                <th>User</th>
                                <th>Activity</th>
                                <th>Module</th>
                                <th>Date & Time</th>
                                <th>IP Address</th>
                                <th>Status</th>
                                <th>Actions</th>
                            </tr>
                        </thead>

                        <tbody>
                            {loading ? (
                                <tr>
                                    <td colSpan={8}>Loading activities...</td>
                                </tr>
                            ) : activities.length === 0 ? (
                                <tr>
                                    <td colSpan={8}>No activity records found.</td>
                                </tr>
                            ) : (
                                currentActivities.map((item) => (
                                    <tr key={item.id}>
                                        <td>{item.id}</td>
                                        <td>{item.user || "Unknown"}</td>
                                        <td>{item.description}</td>
                                        <td>{item.module}</td>
                                        <td>{formatDate(item.created_at)}</td>
                                        <td>{item.ip_address || "N/A"}</td>
                                        <td>
                                            <span
                                                className={`common-status ${
                                                    item.status.toLowerCase() === "success"
                                                        ? "common-status-success"
                                                        : ""
                                                }`}
                                            >
                                                {item.status}
                                            </span>
                                        </td>
                                        <td>
                                            <Link
                                                to="/activity-logs/details"
                                                className="common-btn common-btn-primary"
                                            >
                                                View Details
                                            </Link>
                                        </td>
                                    </tr>
                                ))
                            )}
                        </tbody>
                    </table>
                </div>

                {!loading && activities.length > 0 && (
                    <div className="pagination-container">
                        <div className="pagination-info">
                            Showing {indexOfFirstActivity + 1} to{" "}
                            {Math.min(indexOfLastActivity, activities.length)} of{" "}
                            {activities.length} activities
                        </div>

                        <div className="pagination-buttons">
                            <button
                                className="pagination-btn"
                                onClick={() =>
                                    setCurrentPage((prev) => prev - 1)
                                }
                                disabled={currentPage === 1}
                            >
                                Previous
                            </button>

                            {Array.from(
                                { length: totalPages },
                                (_, index) => index + 1
                            ).map((page) => (
                                <button
                                    key={page}
                                    className={`pagination-btn ${
                                        currentPage === page
                                            ? "pagination-active"
                                            : ""
                                    }`}
                                    onClick={() => setCurrentPage(page)}
                                >
                                    {page}
                                </button>
                            ))}

                            <button
                                className="pagination-btn"
                                onClick={() =>
                                    setCurrentPage((prev) => prev + 1)
                                }
                                disabled={currentPage === totalPages}
                            >
                                Next
                            </button>
                        </div>
                    </div>
                )}
            </div>

            <Modal
                isOpen={modalOpen}
                title="Activity Logs Error"
                message={modalMessage}
                type="error"
                onClose={() => setModalOpen(false)}
            />
        </div>
    );
}

export default ActivityLogs;
