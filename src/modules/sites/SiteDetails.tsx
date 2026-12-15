
import { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";

interface UserAssignment {
    id: number;
    user: number;
    username: string;
    site: number;
    assigned_at: string;
}

interface Site {
    id: number;
    site_name: string;
    project: number;
    site_address: string;
    city: string;
    state: string;
    pin_code: string;
    status: string;
    assigned_users: UserAssignment[];
}

interface Project {
    id: number;
    project_name: string;
}

interface User {
    id: number;
    username: string;
    name: string;
    email: string;
    role: string;
    is_active: boolean;
}

function SiteDetails() {
    const { id } = useParams();
    const navigate = useNavigate();

    const [site, setSite] = useState<Site | null>(null);
    const [projects, setProjects] = useState<Project[]>([]);
    const [users, setUsers] = useState<User[]>([]);

    const [selectedUser, setSelectedUser] = useState("");
    const [loading, setLoading] = useState(true);
    const [assigning, setAssigning] = useState(false);

    const [error, setError] = useState("");
    const [assignmentMessage, setAssignmentMessage] = useState("");

    const token = sessionStorage.getItem("accessToken");

    // Fetch site, projects and users
    useEffect(() => {
        const fetchData = async () => {
            try {
                setLoading(true);
                setError("");

                const headers = {
                    Authorization: `Bearer ${token}`,
                };

                const [siteResponse, projectResponse, userResponse] =
                    await Promise.all([
                        fetch(`http://127.0.0.1:8000/api/sites/${id}/`, {
                            headers,
                        }),
                        fetch("http://127.0.0.1:8000/api/projects/", {
                            headers,
                        }),
                        fetch("http://127.0.0.1:8000/api/accounts/users/", {
                            headers,
                        }),
                    ]);

                if (!siteResponse.ok) {
                    throw new Error("Unable to fetch site details.");
                }

                if (!projectResponse.ok) {
                    throw new Error("Unable to fetch projects.");
                }

                if (!userResponse.ok) {
                    throw new Error("Unable to fetch users.");
                }

                const siteData = await siteResponse.json();
                const projectData = await projectResponse.json();
                const userData = await userResponse.json();

                setSite(siteData);
                setProjects(
                    Array.isArray(projectData) ? projectData : projectData.results || []
                );
                setUsers(
                    Array.isArray(userData) ? userData : userData.results || []
                );
            } catch (err) {
                setError(
                    err instanceof Error ? err.message : "Something went wrong."
                );
            } finally {
                setLoading(false);
            }
        };

        if (id && token) {
            fetchData();
        } else {
            setError("Login session not found. Please log in again.");
            setLoading(false);
        }
    }, [id, token]);

    // Assign user to site
    const handleAssignUser = async () => {
        if (!selectedUser || !site) {
            setAssignmentMessage("Please select a user.");
            return;
        }

        try {
            setAssigning(true);
            setAssignmentMessage("");

            const response = await fetch(
                "http://127.0.0.1:8000/api/sites/assignments/",
                {
                    method: "POST",
                    headers: {
                        "Content-Type": "application/json",
                        Authorization: `Bearer ${token}`,
                    },
                    body: JSON.stringify({
                        user: Number(selectedUser),
                        site: site.id,
                    }),
                }
            );

            const data = await response.json();

            if (!response.ok) {
                throw new Error(
                    data.detail ||
                    data.non_field_errors?.[0] ||
                    "Unable to assign user."
                );
            }

            setSite((previousSite) => {
                if (!previousSite) return previousSite;

                return {
                    ...previousSite,
                    assigned_users: [
                        ...(previousSite.assigned_users || []),
                        data,
                    ],
                };
            });

            setSelectedUser("");
            setAssignmentMessage("User assigned successfully!");
        } catch (err) {
            setAssignmentMessage(
                err instanceof Error ? err.message : "Assignment failed."
            );
        } finally {
            setAssigning(false);
        }
    };

    // Remove assigned user
    const handleRemoveUser = async (assignmentId: number) => {
        const confirmed = window.confirm(
            "Are you sure you want to remove this user from the site?"
        );

        if (!confirmed) return;

        try {
            setAssignmentMessage("");

            const response = await fetch(
                `http://127.0.0.1:8000/api/sites/assignments/${assignmentId}/`,
                {
                    method: "DELETE",
                    headers: {
                        Authorization: `Bearer ${token}`,
                    },
                }
            );

            if (!response.ok) {
                throw new Error("Unable to remove assigned user.");
            }

            setSite((previousSite) => {
                if (!previousSite) return previousSite;

                return {
                    ...previousSite,
                    assigned_users: previousSite.assigned_users.filter(
                        (assignment) => assignment.id !== assignmentId
                    ),
                };
            });

            setAssignmentMessage("User removed successfully!");
        } catch (err) {
            setAssignmentMessage(
                err instanceof Error ? err.message : "Unable to remove user."
            );
        }
    };

    // Loading condition
    if (loading) {
        return <div className="common-page">Loading site details...</div>;
    }

    // Error condition
    if (error || !site) {
        return (
            <div className="common-page">
                <p>{error || "Site not found."}</p>
                <button onClick={() => navigate("/sites")}>
                    Back to Sites
                </button>
            </div>
        );
    }

    const projectName =
        projects.find((project) => project.id === site.project)?.project_name ||
        "Project not found";

    const assignedUsers = site.assigned_users || [];

    const availableUsers = users.filter(
        (user) =>
            user.is_active &&
            !assignedUsers.some((assignment) => assignment.user === user.id)
    );

    return (
        <div className="common-page">
            <div className="common-header">
                <div>
                    <h2>Site Details</h2>
                    <p>View site information and manage assigned users.</p>
                </div>

                <div>
                    <Link to="/sites">
                        <button type="button">Back to Sites</button>
                    </Link>

                    <Link to={`/sites/edit/${site.id}`}>
                        <button type="button">Edit Site</button>
                    </Link>
                </div>
            </div>

            {/* Site Information */}
            <div className="common-card">
                <h3>Site Information</h3>

                <div className="common-form">
                    <p><strong>Site ID:</strong> {site.id}</p>
                    <p><strong>Site Name:</strong> {site.site_name}</p>
                    <p><strong>Project:</strong> {projectName}</p>
                    <p><strong>City:</strong> {site.city}</p>
                    <p><strong>State:</strong> {site.state}</p>
                    <p><strong>PIN Code:</strong> {site.pin_code}</p>
                    <p><strong>Address:</strong> {site.site_address}</p>
                    <p>
                        <strong>Status:</strong>{" "}
                        {site.status}
                    </p>
                </div>
            </div>

            {/* Assign Users */}
            <div className="common-card">
                <h3>Assign Users to Site</h3>

                <div className="common-form-group">
                    <label htmlFor="selectUser">Select User</label>

                    <select
                        id="selectUser"
                        value={selectedUser}
                        onChange={(e) => setSelectedUser(e.target.value)}
                    >
                        <option value="">-- Select User --</option>

                        {availableUsers.map((user) => (
                            <option key={user.id} value={user.id}>
                                {user.name} ({user.username})
                            </option>
                        ))}
                    </select>
                </div>

                <button
                    type="button"
                    onClick={handleAssignUser}
                    disabled={assigning || !selectedUser}
                >
                    {assigning ? "Assigning..." : "Assign User"}
                </button>

                {assignmentMessage && (
                    <p>{assignmentMessage}</p>
                )}

                {availableUsers.length === 0 && (
                    <p>All active users are already assigned to this site.</p>
                )}
            </div>

            {/* Assigned Users */}
            <div className="common-card">
                <h3>Assigned Users</h3>

                <div className="common-table-wrapper">
                    <table className="common-table">
                        <thead>
                            <tr>
                                <th>Assignment ID</th>
                                <th>User ID</th>
                                <th>Username</th>
                                <th>Assigned At</th>
                                <th>Action</th>
                            </tr>
                        </thead>

                        <tbody>
                            {assignedUsers.length > 0 ? (
                                assignedUsers.map((assignment) => (
                                    <tr key={assignment.id}>
                                        <td>{assignment.id}</td>
                                        <td>{assignment.user}</td>
                                        <td>{assignment.username}</td>
                                        <td>
                                            {new Date(
                                                assignment.assigned_at
                                            ).toLocaleString()}
                                        </td>
                                        <td>
                                            <button
                                                type="button"
                                                onClick={() =>
                                                    handleRemoveUser(
                                                        assignment.id
                                                    )
                                                }
                                            >
                                                Remove
                                            </button>
                                        </td>
                                    </tr>
                                ))
                            ) : (
                                <tr>
                                    <td colSpan={5}>
                                        No users assigned to this site.
                                    </td>
                                </tr>
                            )}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
}

export default SiteDetails;
