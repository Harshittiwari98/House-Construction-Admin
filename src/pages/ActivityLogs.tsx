

import { Link } from "react-router-dom";

const activities = [
    {
        id: 1,
        user: "Admin",
        activity: "Created a new project",
        module: "Project Management",
        date: "07 Dec 2026, 10:30 AM",
        ip: "192.168.1.10",
        status: "Success",
    },
    {
        id: 2,
        user: "Rahul Sharma",
        activity: "Updated customer details",
        module: "Customer Management",
        date: "07 Dec 2026, 11:15 AM",
        ip: "192.168.1.11",
        status: "Success",
    },
    {
        id: 3,
        user: "Priya Verma",
        activity: "Viewed payment records",
        module: "Payment Management",
        date: "07 Dec 2026, 12:00 PM",
        ip: "192.168.1.12",
        status: "Success",
    },
    {
        id: 4,
        user: "Admin",
        activity: "Updated user permissions",
        module: "Permission Management",
        date: "07 Dec 2026, 01:20 PM",
        ip: "192.168.1.10",
        status: "Success",
    },
];

function ActivityLogs() {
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
                            {activities.map((item) => (
                                <tr key={item.id}>
                                    <td>{item.id}</td>
                                    <td>{item.user}</td>
                                    <td>{item.activity}</td>
                                    <td>{item.module}</td>
                                    <td>{item.date}</td>
                                    <td>{item.ip}</td>
                                    <td>
                                        <span className="common-status common-status-success">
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
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
}

export default ActivityLogs;
