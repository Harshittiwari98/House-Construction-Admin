
import { Link } from "react-router-dom";

function Users() {
  const users = [
    {
      id: 1,
      name: "Rahul Sharma",
      username: "rahul",
      email: "rahul@example.com",
      mobile: "9876543210",
      role: "Admin",
      site: "Project Site A",
      status: "Active",
    },
    {
      id: 2,
      name: "Priya Verma",
      username: "priya",
      email: "priya@example.com",
      mobile: "9876543211",
      role: "Manager",
      site: "Project Site B",
      status: "Active",
    },
    {
      id: 3,
      name: "Amit Patel",
      username: "amit",
      email: "amit@example.com",
      mobile: "9876543212",
      role: "Employee",
      site: "Project Site C",
      status: "Inactive",
    },
  ];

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
          <h3>All Users</h3>
          <input type="text" placeholder="Search users..." disabled />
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
              {users.map((user) => (
                <tr key={user.id}>
                  <td>{user.id}</td>
                  <td>{user.name}</td>
                  <td>{user.username}</td>
                  <td>{user.email}</td>
                  <td>{user.mobile}</td>
                  <td>{user.role}</td>
                  <td>{user.site}</td>
                  <td>
                    <span
                      className={`common-status ${
                        user.status === "Active"
                          ? "common-status-active"
                          : "common-status-inactive"
                      }`}
                    >
                      {user.status}
                    </span>
                  </td>
                  <td>
                    <button className="common-btn common-btn-secondary" disabled>
                      Edit
                    </button>
                    {" "}
                    <button className="common-btn common-btn-primary" disabled>
                      Delete
                    </button>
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

export default Users;
