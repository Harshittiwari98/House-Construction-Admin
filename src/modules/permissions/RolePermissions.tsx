
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import Modal from "../../components/common/Modal";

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
    const navigate = useNavigate();
    const accessToken = sessionStorage.getItem("accessToken");

    const [roles, setRoles] = useState<Role[]>([]);
    const [permissions, setPermissions] = useState<Permission[]>([]);
    const [assignments, setAssignments] = useState<RolePermission[]>([]);

    const [selectedRole, setSelectedRole] = useState("");
    const [selectedPermission, setSelectedPermission] = useState("");

    const [loading, setLoading] = useState(true);
    const [saving, setSaving] = useState(false);
    const [removingId, setRemovingId] = useState<number | null>(null);

    const [modalOpen, setModalOpen] = useState(false);
    const [modalTitle, setModalTitle] = useState("");
    const [modalMessage, setModalMessage] = useState("");
    const [modalType, setModalType] = useState<"success" | "error" | "confirm">("error");

    const [selectedAssignment, setSelectedAssignment] =
        useState<RolePermission | null>(null);

    const showModal = (
        title: string,
        message: string,
        type: "success" | "error" | "confirm"
    ) => {
        setModalTitle(title);
        setModalMessage(message);
        setModalType(type);
        setModalOpen(true);
    };

    const fetchData = async () => {
        if (!accessToken) {
            navigate("/login", { replace: true });
            setLoading(false);
            return;
        }

        try {
            const headers = {
                Authorization: `Bearer ${accessToken}`,
            };

            const [
                roleResponse,
                permissionResponse,
                assignmentResponse,
            ] = await Promise.all([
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

            const roleResult = await roleResponse.json();
            const permissionResult = await permissionResponse.json();
            const assignmentResult = await assignmentResponse.json();

            const roleData = Array.isArray(roleResult)
                ? roleResult
                : roleResult.results || [];

            const permissionData = Array.isArray(permissionResult)
                ? permissionResult
                : permissionResult.results || [];

            const assignmentData = Array.isArray(assignmentResult)
                ? assignmentResult
                : assignmentResult.results || [];

            setRoles(
                roleData.filter(
                    (role: Role) => role.name.toLowerCase() !== "admin"
                )
            );

            setPermissions(permissionData);
            setAssignments(assignmentData);

            if (roleData.length > 0) {
                setSelectedRole((current) =>
                    current || String(roleData[0].id)
                );
            }
        } catch (err) {
            showModal(
                "Loading Failed",
                err instanceof Error
                    ? err.message
                    : "Unable to connect to the backend server.",
                "error"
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
            showModal(
                "Validation Error",
                "Please select a role and permission.",
                "error"
            );
            return;
        }

        if (!accessToken) {
            navigate("/login", { replace: true });
            return;
        }

        setSaving(true);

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

            showModal(
                "Success",
                "Permission assigned successfully!",
                "success"
            );
        } catch (err) {
            showModal(
                "Assignment Failed",
                err instanceof Error
                    ? err.message
                    : "Unable to assign permission.",
                "error"
            );
        } finally {
            setSaving(false);
        }
    };

    const handleRemove = (assignment: RolePermission) => {
        setSelectedAssignment(assignment);

        showModal(
            "Confirm Removal",
            `Remove "${assignment.permission_name}" from "${assignment.role_name}"?`,
            "confirm"
        );
    };

    const confirmRemove = async (assignment: RolePermission) => {
        if (!accessToken) {
            navigate("/login", { replace: true });
            return;
        }

        setRemovingId(assignment.id);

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

            showModal(
                "Success",
                "Permission removed successfully!",
                "success"
            );
        } catch (err) {
            showModal(
                "Removal Failed",
                err instanceof Error
                    ? err.message
                    : "Unable to remove permission.",
                "error"
            );
        } finally {
            setRemovingId(null);
        }
    };

    const handleModalConfirm = () => {
        const assignment = selectedAssignment;

        setSelectedAssignment(null);

        if (assignment) {
            void confirmRemove(assignment);
        }
    };

    const handleModalClose = () => {
        setModalOpen(false);
        setSelectedAssignment(null);
    };

    if (loading) {
        return (
            <div className="common-page">
                <p>Loading role permissions...</p>

                <Modal
                    isOpen={modalOpen}
                    title={modalTitle}
                    message={modalMessage}
                    type={modalType}
                    onClose={handleModalClose}
                    onConfirm={handleModalConfirm}
                />
            </div>
        );
    }

    return (
        <div className="common-page">
            <div className="common-header">
                <div>
                    <h2>Role-Permission Assignment</h2>
                    <p>Manage permissions assigned to different roles</p>
                </div>
            </div>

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
                        onChange={(e) =>
                            setSelectedPermission(e.target.value)
                        }
                    >
                        <option value="">Select Permission</option>

                        {availablePermissions.map((permission) => (
                            <option
                                key={permission.id}
                                value={permission.id}
                            >
                                {permission.name} ({permission.codename})
                            </option>
                        ))}
                    </select>
                </div>

                <button
                    type="button"
                    className="common-btn common-btn-primary"
                    onClick={handleAssign}
                    disabled={
                        saving ||
                        !selectedRole ||
                        !selectedPermission
                    }
                >
                    {saving ? "Assigning..." : "Assign Permission"}
                </button>

                {selectedRole && availablePermissions.length === 0 && (
                    <p>
                        All available permissions are already assigned to
                        this role.
                    </p>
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
                                                onClick={() =>
                                                    handleRemove(assignment)
                                                }
                                                disabled={
                                                    removingId === assignment.id
                                                }
                                            >
                                                {removingId === assignment.id
                                                    ? "Removing..."
                                                    : "Remove"}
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

            <Modal
                isOpen={modalOpen}
                title={modalTitle}
                message={modalMessage}
                type={modalType}
                onClose={handleModalClose}
                onConfirm={handleModalConfirm}
            />
        </div>
    );
}

export default RolePermissions;
