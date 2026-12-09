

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

function Users() {
  const navigate = useNavigate();
  const [users, setUsers] = useState<User[]>([]);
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

      alert("User deleted successfully!");
    } catch (error) {
      console.error("Delete error:", error);
      alert("Unable to delete user. Please try again.");
    }
  };
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // Fetch users from Django API
  useEffect(() => {
    const fetchUsers = async () => {
      const accessToken = sessionStorage.getItem("accessToken");

      if (!accessToken) {
        setError("Session expired. Please login again.");
        setLoading(false);
        return;
      }

      try {
        const response = await fetch(
          "http://127.0.0.1:8000/api/accounts/users/",
          {
            method: "GET",
            headers: {
              Authorization: `Bearer ${accessToken}`,
              "Content-Type": "application/json",
            },
          }
        );

        if (!response.ok) {
          throw new Error(`Failed to fetch users. Status: ${response.status}`);
        }

        const data: User[] = await response.json();
        setUsers(data);

      } catch (err) {
        console.error("Error fetching users:", err);
        setError("Unable to load users. Please check the backend server.");
      } finally {
        setLoading(false);
      }
    };

    fetchUsers();
  }, []);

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
                    <td>{user.role}</td>
                    <td>-</td>
                    <td>
                      <span
                        className={`common-status ${user.is_active
                          ? "common-status-active"
                          : "common-status-inactive"
                          }`}
                      >
                        {user.is_active ? "Active" : "Inactive"}
                      </span>
                    </td>
                    <td>
                      <button
                        className="common-btn common-btn-secondary"
                        onClick={() => navigate(`/users/edit/${user.id}`)}
                      >
                        Edit
                      </button>
                      {" "}
                      <button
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
