
import { useEffect, useState } from "react";

interface Role {
    id: number;
    name: string;
}

interface Permission {
    id: number;
    name: string;
    codename: string;
}

interface RolePermission {
    id: number;
    role: number;
    role_name: string;
    permission: number;
    permission_name: string;
}

function RolePermissions() {
    const [roles, setRoles] = useState<Role[]>([]);
    const [permissions, setPermissions] = useState<Permission[]>([]);
    const [assignments, setAssignments] = useState<RolePermission[]>([]);

    const [selectedRole, setSelectedRole] = useState("");
    const [selectedPermission, setSelectedPermission] = useState("");

    const [loading, setLoading] = useState(true);
    const [saving, setSaving] = useState(false);
    const [error, setError] = useState("");

    const accessToken = sessionStorage.getItem("accessToken");

    const fetchData = async () => {
        if (!accessToken) {
            setError("Session expired. Please login again.");
            setLoading(false);
            return;
        }

        try {
            const headers = {
                Authorization: `Bearer ${accessToken}`,
            };

            const [roleResponse, permissionResponse, assignmentResponse] =
                await Promise.all([
                    fetch("http://127.0.0.1:8000/api/roles/", { headers }),
                    fetch("http://127.0.0.1:8000/api/permissions/", { headers }),
                    fetch("http://127.0.0.1:8000/api/permissions/assignments/", {
                        headers,
                    }),
                ]);

            if (
                !roleResponse.ok ||
                !permissionResponse.ok ||
                !assignmentResponse.ok
            ) {
                throw new Error("Unable to fetch role-permission data.");
            }

            const roleData = await roleResponse.json();
            const permissionData = await permissionResponse.json();
            const assignmentData = await assignmentResponse.json();

            setRoles(
                roleData.filter(
                    (role: Role) => role.name.toLowerCase() !== "admin"
                )
            );
            setPermissions(permissionData);
            setAssignments(assignmentData);

            if (roleData.length > 0) {
                setSelectedRole((current) => current || String(roleData[0].id));
            }
        } catch (err) {
            console.error(err);
            setError(
                err instanceof Error
                    ? err.message
                    : "Unable to connect to the backend server."
            );
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchData();
    }, []);

    const assignedPermissions = assignments.filter(
        (item) => item.role === Number(selectedRole)
    );

    const availablePermissions = permissions.filter(
        (permission) =>
            !assignedPermissions.some(
                (item) => item.permission === permission.id
            )
    );

    const handleAssign = async () => {
        if (!selectedRole || !selectedPermission) {
            setError("Please select a role and permission.");
            return;
        }

        if (!accessToken) {
            setError("Session expired. Please login again.");
            return;
        }

        setSaving(true);
        setError("");

        try {
            const response = await fetch(
                "http://127.0.0.1:8000/api/permissions/assignments/",
                {
                    method: "POST",
                    headers: {
                        "Content-Type": "application/json",
                        Authorization: `Bearer ${accessToken}`,
                    },
                    body: JSON.stringify({
                        role: Number(selectedRole),
                        permission: Number(selectedPermission),
                    }),
                }
            );

            const data = await response.json();

            if (!response.ok) {
                throw new Error(
                    data.non_field_errors?.[0] ||
                    data.detail ||
                    "Unable to assign permission."
                );
            }

            setAssignments((previous) => [...previous, data]);
            setSelectedPermission("");
            alert("Permission assigned successfully!");
        } catch (err) {
            console.error(err);
            setError(
                err instanceof Error
                    ? err.message
                    : "Unable to assign permission."
            );
        } finally {
            setSaving(false);
        }
    };

    const handleRemove = async (assignment: RolePermission) => {
        const confirmed = window.confirm(
            `Remove "${assignment.permission_name}" from "${assignment.role_name}"?`
        );

        if (!confirmed) return;

        if (!accessToken) {
            setError("Session expired. Please login again.");
            return;
        }

        setError("");

        try {
            const response = await fetch(
                `http://127.0.0.1:8000/api/permissions/assignments/${assignment.id}/`,
                {
                    method: "DELETE",
                    headers: {
                        Authorization: `Bearer ${accessToken}`,
                    },
                }
            );

            if (!response.ok) {
                throw new Error("Unable to remove permission.");
            }

            setAssignments((previous) =>
                previous.filter((item) => item.id !== assignment.id)
            );

            alert("Permission removed successfully!");
        } catch (err) {
            console.error(err);
            setError(
                err instanceof Error
                    ? err.message
                    : "Unable to remove permission."
            );
        }
    };

    if (loading) {
        return <div className="common-page"><p>Loading role permissions...</p></div>;
    }

    return (
        <div className="common-page">
            <div className="common-header">
                <div>
                    <h2>Role-Permission Assignment</h2>
                    <p>Manage permissions assigned to different roles</p>
                </div>
            </div>

            {error && <p>{error}</p>}

            <div className="common-card">
                <div className="common-section-header">
                    <h3>Assign Permission</h3>
                </div>

                <div className="common-form-group">
                    <label>Select Role</label>
                    <select
                        value={selectedRole}
                        onChange={(e) => setSelectedRole(e.target.value)}
                    >
                        <option value="">Select Role</option>
                        {roles.map((role) => (
                            <option key={role.id} value={role.id}>
                                {role.name}
                            </option>
                        ))}
                    </select>
                </div>

                <div className="common-form-group">
                    <label>Select Permission</label>
                    <select
                        value={selectedPermission}
                        onChange={(e) => setSelectedPermission(e.target.value)}
                    >
                        <option value="">Select Permission</option>
                        {availablePermissions.map((permission) => (
                            <option key={permission.id} value={permission.id}>
                                {permission.name} ({permission.codename})
                            </option>
                        ))}
                    </select>
                </div>

                <button
                    type="button"
                    className="common-btn common-btn-primary"
                    onClick={handleAssign}
                    disabled={saving || !selectedRole || !selectedPermission}
                >
                    {saving ? "Assigning..." : "Assign Permission"}
                </button>

                {selectedRole && availablePermissions.length === 0 && (
                    <p>All available permissions are already assigned to this role.</p>
                )}
            </div>

            <div className="common-card">
                <div className="common-section-header">
                    <h3>Assigned Permissions</h3>
                </div>

                <div className="common-table-wrapper">
                    <table className="common-table">
                        <thead>
                            <tr>
                                <th>ID</th>
                                <th>Permission Name</th>
                                <th>Role</th>
                                <th>Actions</th>
                            </tr>
                        </thead>

                        <tbody>
                            {assignedPermissions.length > 0 ? (
                                assignedPermissions.map((assignment) => (
                                    <tr key={assignment.id}>
                                        <td>{assignment.id}</td>
                                        <td>{assignment.permission_name}</td>
                                        <td>{assignment.role_name}</td>
                                        <td>
                                            <button
                                                type="button"
                                                className="common-btn common-btn-primary"
                                                onClick={() => handleRemove(assignment)}
                                            >
                                                Remove
                                            </button>
                                        </td>
                                    </tr>
                                ))
                            ) : (
                                <tr>
                                    <td colSpan={4}>
                                        No permissions assigned to this role.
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

export default RolePermissions;
