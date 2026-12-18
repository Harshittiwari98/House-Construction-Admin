
import { useEffect, useRef, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import Modal from "../../components/common/Modal";

interface Project {
  id: number;
  project_name: string;
}

interface User {
  id: number;
  username: string;
  name: string;
  role: string;
  city: string;
  is_active: boolean;
}

interface Assignment {
  id: number;
  user: number;
  username: string;
  site: number;
  assigned_at: string;
}

type ModalType = "success" | "error";

function AddSite() {
  const navigate = useNavigate();
  const dropdownRef = useRef<HTMLDivElement>(null);

  const [projects, setProjects] = useState<Project[]>([]);
  const [users, setUsers] = useState<User[]>([]);
  const [siteCounts, setSiteCounts] = useState<Record<number, number>>({});

  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);

  const [modal, setModal] = useState({
    isOpen: false,
    title: "",
    message: "",
    type: "success" as ModalType,
  });

  const [selectedUsers, setSelectedUsers] = useState<number[]>([]);
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [userSearch, setUserSearch] = useState("");

  const [formData, setFormData] = useState({
    site_name: "",
    project: "",
    site_address: "",
    city: "",
    state: "",
    pin_code: "",
    status: "active",
  });

  const showModal = (
    title: string,
    message: string,
    type: ModalType
  ) => {
    setModal({
      isOpen: true,
      title,
      message,
      type,
    });
  };

  const closeModal = () => {
    const wasSuccess = modal.type === "success";

    setModal((previous) => ({
      ...previous,
      isOpen: false,
    }));

    if (wasSuccess) {
      navigate("/sites", { replace: true });
    }
  };

  // Fetch projects, users, and existing site assignments
  useEffect(() => {
    const fetchFormData = async () => {
      const token = sessionStorage.getItem("accessToken");

      if (!token) {
        navigate("/login", { replace: true });
        return;
      }

      try {
        const headers = {
          Authorization: `Bearer ${token}`,
        };

        const [
          projectResponse,
          userResponse,
          assignmentResponse,
        ] = await Promise.all([
          fetch("http://127.0.0.1:8000/api/projects/", { headers }),
          fetch("http://127.0.0.1:8000/api/accounts/users/", { headers }),
          fetch("http://127.0.0.1:8000/api/sites/assignments/", { headers }),
        ]);

        if (!projectResponse.ok) {
          throw new Error("Failed to fetch projects.");
        }

        if (!userResponse.ok) {
          throw new Error("Failed to fetch users.");
        }

        if (!assignmentResponse.ok) {
          throw new Error("Failed to fetch site assignments.");
        }

        const projectData: Project[] = await projectResponse.json();
        const userData: User[] = await userResponse.json();
        const assignmentData: Assignment[] =
          await assignmentResponse.json();

        setProjects(projectData);
        setUsers(userData.filter((user) => user.is_active));

        const counts: Record<number, number> = {};

        assignmentData.forEach((assignment) => {
          counts[assignment.user] =
            (counts[assignment.user] || 0) + 1;
        });

        setSiteCounts(counts);
      } catch (err) {
        console.error(err);

        showModal(
          "Loading Failed",
          err instanceof Error
            ? err.message
            : "Something went wrong.",
          "error"
        );
      } finally {
        setLoading(false);
      }
    };

    fetchFormData();
  }, [navigate]);

  // Close dropdown when clicking outside
  useEffect(() => {
    const handleOutsideClick = (event: MouseEvent) => {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target as Node)
      ) {
        setDropdownOpen(false);
      }
    };

    document.addEventListener("mousedown", handleOutsideClick);

    return () => {
      document.removeEventListener("mousedown", handleOutsideClick);
    };
  }, []);

  const handleChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement
    >
  ) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleUserSelection = (userId: number) => {
    setSelectedUsers((previousUsers) =>
      previousUsers.includes(userId)
        ? previousUsers.filter((id) => id !== userId)
        : [...previousUsers, userId]
    );
  };

  const removeSelectedUser = (userId: number) => {
    setSelectedUsers((previousUsers) =>
      previousUsers.filter((id) => id !== userId)
    );
  };

  const filteredUsers = users.filter((user) =>
    `${user.name} ${user.username} ${user.role} ${user.city || ""}`
      .toLowerCase()
      .includes(userSearch.toLowerCase())
  );

  // Create site and assign selected employees
  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    const token = sessionStorage.getItem("accessToken");

    if (!token) {
      navigate("/login", { replace: true });
      return;
    }

    setSubmitting(true);

    try {
      const response = await fetch("http://127.0.0.1:8000/api/sites/", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          ...formData,
          project: Number(formData.project),
          user_ids: selectedUsers,
        }),
      });

      const data = await response.json().catch(() => null);

      if (!response.ok) {
        const errorMessage = data
          ? typeof data === "string"
            ? data
            : JSON.stringify(data)
          : "Failed to create site.";

        throw new Error(errorMessage);
      }

      showModal(
        "Success",
        "Site created and users assigned successfully!",
        "success"
      );
    } catch (err) {
      console.error(err);

      showModal(
        "Creation Failed",
        err instanceof Error
          ? err.message
          : "Something went wrong.",
        "error"
      );
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="common-page">
      <div className="common-header">
        <div>
          <h2>Add Site</h2>
          <p>Register a new construction site</p>
        </div>
      </div>

      <div className="common-card">
        <h3>Site Information</h3>

        <form className="common-form" onSubmit={handleSubmit}>
          <div className="common-form-group">
            <label>Site Name</label>
            <input
              type="text"
              name="site_name"
              placeholder="Enter site name"
              value={formData.site_name}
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
              disabled={loading}
            >
              <option value="">
                {loading ? "Loading projects..." : "Select project"}
              </option>

              {projects.map((project) => (
                <option key={project.id} value={project.id}>
                  {project.project_name}
                </option>
              ))}
            </select>
          </div>

          <div className="common-form-group">
            <label>Site Address</label>
            <textarea
              name="site_address"
              placeholder="Enter complete site address"
              rows={3}
              value={formData.site_address}
              onChange={handleChange}
              required
            />
          </div>

          <div className="common-form-group">
            <label>City</label>
            <input
              type="text"
              name="city"
              placeholder="Enter city"
              value={formData.city}
              onChange={handleChange}
              required
            />
          </div>

          <div className="common-form-group">
            <label>State</label>
            <input
              type="text"
              name="state"
              placeholder="Enter state"
              value={formData.state}
              onChange={handleChange}
              required
            />
          </div>

          <div className="common-form-group">
            <label>PIN Code</label>
            <input
              type="text"
              name="pin_code"
              placeholder="Enter PIN code"
              value={formData.pin_code}
              onChange={handleChange}
              required
            />
          </div>

          {/* Employee Assignment Dropdown */}
          <div className="common-form-group">
            <label>Assign Users</label>

            <div
              ref={dropdownRef}
              style={{ position: "relative", width: "100%" }}
            >
              <button
                type="button"
                onClick={() => setDropdownOpen((previous) => !previous)}
                disabled={loading}
                aria-expanded={dropdownOpen}
                style={{
                  width: "100%",
                  minHeight: "48px",
                  padding: "12px",
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                  background: "#fff",
                  border: "1px solid #ced4da",
                  borderRadius: "6px",
                  cursor: "pointer",
                  color: "#333",
                  textAlign: "left",
                }}
              >
                <span>
                  {loading
                    ? "Loading users..."
                    : selectedUsers.length > 0
                      ? `${selectedUsers.length} user(s) selected`
                      : "Select users"}
                </span>

                <span>{dropdownOpen ? "▲" : "▼"}</span>
              </button>

              {dropdownOpen && (
                <div
                  style={{
                    position: "absolute",
                    top: "100%",
                    left: 0,
                    right: 0,
                    marginTop: "5px",
                    background: "#fff",
                    border: "1px solid #ced4da",
                    borderRadius: "6px",
                    boxShadow: "0 4px 12px rgba(0,0,0,0.12)",
                    zIndex: 1000,
                    padding: "10px",
                  }}
                >
                  <input
                    type="text"
                    placeholder="Search by name, username, role or city..."
                    value={userSearch}
                    onChange={(e) => setUserSearch(e.target.value)}
                    style={{
                      width: "100%",
                      padding: "9px",
                      marginBottom: "8px",
                      border: "1px solid #ced4da",
                      borderRadius: "5px",
                    }}
                  />

                  <div style={{ maxHeight: "250px", overflowY: "auto" }}>
                    {filteredUsers.length > 0 ? (
                      filteredUsers.map((user) => {
                        const assignedCount = siteCounts[user.id] || 0;

                        return (
                          <label
                            key={user.id}
                            style={{
                              display: "grid",
                              gridTemplateColumns: "20px minmax(0, 1fr) auto",
                              alignItems: "center",
                              gap: "12px",
                              width: "100%",
                              boxSizing: "border-box",
                              padding: "12px 8px",
                              cursor: "pointer",
                              fontWeight: "normal",
                              borderBottom: "1px solid #f0f0f0",
                            }}
                          >
                            <input
                              type="checkbox"
                              checked={selectedUsers.includes(user.id)}
                              onChange={() => handleUserSelection(user.id)}
                              style={{
                                width: "16px",
                                height: "16px",
                                minWidth: "16px",
                                margin: 0,
                                flexShrink: 0,
                                cursor: "pointer",
                              }}
                            />

                            <span
                              style={{
                                display: "flex",
                                flexDirection: "column",
                                gap: "5px",
                                minWidth: 0,
                              }}
                            >
                              <span
                                style={{
                                  fontWeight: 600,
                                  fontSize: "14px",
                                  color: "#1e293b",
                                  overflowWrap: "anywhere",
                                }}
                              >
                                {user.name}
                              </span>

                              <span style={{ fontSize: "12px", color: "#64748b" }}>
                                @{user.username}
                              </span>

                              <span style={{ fontSize: "12px", color: "#64748b" }}>
                                {user.city || "City not provided"} · {user.role || "No role"}
                              </span>
                            </span>

                            <span
                              style={{
                                whiteSpace: "nowrap",
                                fontSize: "12px",
                                fontWeight: 600,
                                color: "#334155",
                                background: "#e9f2ff",
                                padding: "6px 9px",
                                borderRadius: "5px",
                              }}
                            >
                              {assignedCount} {assignedCount === 1 ? "Site" : "Sites"}
                            </span>
                          </label>
                        );
                      })
                    ) : (
                      <p style={{ padding: "8px", color: "#777" }}>
                        No users found.
                      </p>
                    )}
                  </div>
                </div>
              )}
            </div>

            {/* Selected Employees */}
            {selectedUsers.length > 0 && (
              <div
                style={{
                  display: "flex",
                  flexWrap: "wrap",
                  gap: "8px",
                  marginTop: "10px",
                }}
              >
                {selectedUsers.map((userId) => {
                  const user = users.find((item) => item.id === userId);

                  if (!user) return null;

                  return (
                    <span
                      key={user.id}
                      style={{
                        display: "inline-flex",
                        alignItems: "center",
                        gap: "8px",
                        padding: "6px 10px",
                        background: "#e9f2ff",
                        borderRadius: "5px",
                        fontSize: "13px",
                      }}
                    >
                      {user.name}

                      <button
                        type="button"
                        onClick={() => removeSelectedUser(user.id)}
                        aria-label={`Remove ${user.name}`}
                        style={{
                          border: "none",
                          background: "transparent",
                          cursor: "pointer",
                          color: "#dc3545",
                          fontWeight: "bold",
                        }}
                      >
                        ×
                      </button>
                    </span>
                  );
                })}
              </div>
            )}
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

          <div className="common-form-actions">
            <Link to="/sites" className="common-btn common-btn-secondary">
              Cancel
            </Link>

            <button
              type="submit"
              className="common-btn common-btn-primary"
              disabled={submitting || loading}
            >
              {submitting ? "Creating..." : "Create Site"}
            </button>
          </div>
        </form>
      </div>

      <Modal
        isOpen={modal.isOpen}
        title={modal.title}
        message={modal.message}
        type={modal.type}
        onClose={closeModal}
      />
    </div>
  );
}

export default AddSite;
