
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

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
    const [activities, setActivities] = useState<Activity[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    useEffect(() => {
        const fetchActivities = async () => {
            try {
                const token = sessionStorage.getItem("accessToken");

                if (!token) {
                    setError("Please log in to view activity logs.");
                    return;
                }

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

                const data: Activity[] = await response.json();
                setActivities(data);
            } catch (err) {
                setError(
                    err instanceof Error
                        ? err.message
                        : "Something went wrong."
                );
            } finally {
                setLoading(false);
            }
        };

        fetchActivities();
    }, []);

    const formatDate = (date: string) => {
        return new Date(date).toLocaleString("en-IN", {
            day: "2-digit",
            month: "short",
            year: "numeric",
            hour: "2-digit",
            minute: "2-digit",
        });
    };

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
                            ) : error ? (
                                <tr>
                                    <td colSpan={8}>{error}</td>
                                </tr>
                            ) : activities.length === 0 ? (
                                <tr>
                                    <td colSpan={8}>No activity records found.</td>
                                </tr>
                            ) : (
                                activities.map((item) => (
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
            </div>
        </div>
    );
}

export default ActivityLogs;
