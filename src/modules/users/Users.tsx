
import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";

interface User {
  id: number;
  name: string;
  username: string;
  email: string;
  phone_number: string | null;
  role: string;
  is_active: boolean;
  created_at: string;
  updated_at: string;
}

interface Assignment {
  id: number;
  user: number;
  username: string;
  site: number;
  assigned_at: string;
}

function Users() {
  const navigate = useNavigate();

  const [users, setUsers] = useState<User[]>([]);
  const [siteCounts, setSiteCounts] = useState<Record<number, number>>({});
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // Fetch users and site assignments
  useEffect(() => {
    const fetchUsers = async () => {
      const accessToken = sessionStorage.getItem("accessToken");

      if (!accessToken) {
        setError("Session expired. Please login again.");
        setLoading(false);
        navigate("/login");
        return;
      }

      try {
        const headers = {
          Authorization: `Bearer ${accessToken}`,
          "Content-Type": "application/json",
        };

        const [userResponse, assignmentResponse] = await Promise.all([
          fetch("http://127.0.0.1:8000/api/accounts/users/", {
            method: "GET",
            headers,
          }),
          fetch("http://127.0.0.1:8000/api/sites/assignments/", {
            method: "GET",
            headers,
          }),
        ]);

        if (!userResponse.ok || !assignmentResponse.ok) {
          throw new Error("Failed to fetch users or site assignments.");
        }

        const userData: User[] = await userResponse.json();
        const assignments: Assignment[] = await assignmentResponse.json();

        // Count assigned sites for each employee
        const counts: Record<number, number> = {};

        assignments.forEach((assignment) => {
          counts[assignment.user] = (counts[assignment.user] || 0) + 1;
        });

        setUsers(userData);
        setSiteCounts(counts);
      } catch (err) {
        console.error("Error fetching users:", err);
        setError("Unable to load users. Please check the backend server.");
      } finally {
        setLoading(false);
      }
    };

    fetchUsers();
  }, [navigate]);

  // Delete user
  const handleDelete = async (userId: number) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this user?"
    );

    if (!confirmDelete) {
      return;
    }

    const accessToken = sessionStorage.getItem("accessToken");

    if (!accessToken) {
      alert("Session expired. Please login again.");
      navigate("/login");
      return;
    }

    try {
      const response = await fetch(
        `http://127.0.0.1:8000/api/accounts/users/${userId}/`,
        {
          method: "DELETE",
          headers: {
            Authorization: `Bearer ${accessToken}`,
          },
        }
      );

      if (!response.ok) {
        throw new Error("Unable to delete user.");
      }

      setUsers((previousUsers) =>
        previousUsers.filter((user) => user.id !== userId)
      );

      setSiteCounts((previousCounts) => {
        const updatedCounts = { ...previousCounts };
        delete updatedCounts[userId];
        return updatedCounts;
      });

      alert("User deleted successfully!");
    } catch (err) {
      console.error("Delete error:", err);
      alert("Unable to delete user. Please try again.");
    }
  };

  // Search and filter users
  const filteredUsers = users.filter((user) => {
    const searchText = search.toLowerCase();

    return (
      (user.name || "").toLowerCase().includes(searchText) ||
      (user.username || "").toLowerCase().includes(searchText) ||
      (user.email || "").toLowerCase().includes(searchText) ||
      (user.phone_number || "").includes(searchText) ||
      (user.role || "").toLowerCase().includes(searchText)
    );
  });

  return (
    <div className="common-page">
      <div className="common-header">
        <div>
          <h2>User Management</h2>
          <p>Manage system users and their access</p>
        </div>

        <Link to="/users/add" className="common-btn common-btn-primary">
          + Add User
        </Link>
      </div>

      <div className="common-card">
        <div className="common-section-header">
          <h3>All Users ({users.length})</h3>

          <input
            type="text"
            placeholder="Search users..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>

        <div className="common-table-wrapper">
          <table className="common-table">
            <thead>
              <tr>
                <th>ID</th>
                <th>Full Name</th>
                <th>Username</th>
                <th>Email</th>
                <th>Mobile</th>
                <th>Role</th>
                <th>Site</th>
                <th>Status</th>
                <th>Actions</th>
              </tr>
            </thead>

            <tbody>
              {loading ? (
                <tr>
                  <td colSpan={9}>Loading users...</td>
                </tr>
              ) : error ? (
                <tr>
                  <td colSpan={9}>{error}</td>
                </tr>
              ) : filteredUsers.length === 0 ? (
                <tr>
                  <td colSpan={9}>No users found.</td>
                </tr>
              ) : (
                filteredUsers.map((user) => (
                  <tr key={user.id}>
                    <td>{user.id}</td>
                    <td>{user.name || "-"}</td>
                    <td>{user.username}</td>
                    <td>{user.email}</td>
                    <td>{user.phone_number || "-"}</td>
                    <td>{user.role || "-"}</td>

                    {/* Numeric assigned site count */}
                    <td>{siteCounts[user.id] || 0}</td>

                    <td>
                      <span
                        className={`common-status ${
                          user.is_active
                            ? "common-status-active"
                            : "common-status-inactive"
                        }`}
                      >
                        {user.is_active ? "Active" : "Inactive"}
                      </span>
                    </td>

                    <td className="common-table-actions">
                      <button
                        type="button"
                        className="common-btn common-btn-primary"
                        onClick={() => navigate(`/users/view/${user.id}`)}
                      >
                        View
                      </button>

                      <button
                        type="button"
                        className="common-btn common-btn-secondary"
                        onClick={() => navigate(`/users/edit/${user.id}`)}
                      >
                        Edit
                      </button>

                      <button
                        type="button"
                        className="common-btn common-btn-primary"
                        onClick={() => handleDelete(user.id)}
                      >
                        Delete
                      </button>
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

export default Users;
