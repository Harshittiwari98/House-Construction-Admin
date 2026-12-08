
import { Link } from "react-router-dom";

function Roles() {
  const roles = [
    {
      id: 1,
      name: "Super Admin",
      description: "Complete system access",
      users: 2,
      status: "Active",
    },
    {
      id: 2,
      name: "Project Manager",
      description: "Manage projects and sites",
      users: 5,
      status: "Active",
    },
    {
      id: 3,
      name: "Employee",
      description: "Basic system access",
      users: 15,
      status: "Active",
    },
    {
      id: 4,
      name: "Accountant",
      description: "Manage payments and reports",
      users: 3,
      status: "Inactive",
    },
  ];

  return (
    <div className="common-page">
      <div className="common-header">
        <div>
          <h2>Role Management</h2>
          <p>Manage system roles and responsibilities</p>
        </div>

        <Link to="/roles/add" className="common-btn common-btn-primary">
          + Add Role
        </Link>
      </div>

      <div className="common-card">
        <div className="common-section-header">
          <h3>All Roles</h3>
        </div>

        <div className="common-table-wrapper">
          <table className="common-table">
            <thead>
              <tr>
                <th>ID</th>
                <th>Role Name</th>
                <th>Description</th>
                <th>Total Users</th>
                <th>Status</th>
                <th>Actions</th>
              </tr>
            </thead>

            <tbody>
              {roles.map((role) => (
                <tr key={role.id}>
                  <td>{role.id}</td>
                  <td>{role.name}</td>
                  <td>{role.description}</td>
                  <td>{role.users}</td>
                  <td>
                    <span
                      className={`common-status ${
                        role.status === "Active"
                          ? "common-status-active"
                          : "common-status-inactive"
                      }`}
                    >
                      {role.status}
                    </span>
                  </td>
                  <td>
                    <button
                      type="button"
                      className="common-btn common-btn-secondary"
                      disabled
                    >
                      Edit
                    </button>{" "}
                    <button
                      type="button"
                      className="common-btn common-btn-primary"
                      disabled
                    >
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

export default Roles;
