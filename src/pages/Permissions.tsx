

import { Link } from "react-router-dom";

function Permissions() {
  const permissions = [
    {
      id: 1,
      name: "View Users",
      module: "User Management",
      description: "View all registered users",
      status: "Active",
    },
    {
      id: 2,
      name: "Manage Users",
      module: "User Management",
      description: "Manage user information",
      status: "Active",
    },
    {
      id: 3,
      name: "View Projects",
      module: "Project Management",
      description: "View project details",
      status: "Active",
    },
    {
      id: 4,
      name: "Manage Payments",
      module: "Payment Management",
      description: "Manage project payments",
      status: "Inactive",
    },
  ];

  return (
    <div className="common-page">
      <div className="common-header">
        <div>
          <h2>Permission Management</h2>
          <p>Manage system permissions and access rights</p>
        </div>

        <Link
          to="/permissions/add"
          className="common-btn common-btn-primary"
        >
          + Add Permission
        </Link>
      </div>

      <div className="common-card">
        <div className="common-section-header">
          <h3>All Permissions</h3>
        </div>

        <div className="common-table-wrapper">
          <table className="common-table">
            <thead>
              <tr>
                <th>ID</th>
                <th>Permission Name</th>
                <th>Module</th>
                <th>Description</th>
                <th>Status</th>
                <th>Actions</th>
              </tr>
            </thead>

            <tbody>
              {permissions.map((permission) => (
                <tr key={permission.id}>
                  <td>{permission.id}</td>
                  <td>{permission.name}</td>
                  <td>{permission.module}</td>
                  <td>{permission.description}</td>
                  <td>
                    <span
                      className={`common-status ${
                        permission.status === "Active"
                          ? "common-status-active"
                          : "common-status-inactive"
                      }`}
                    >
                      {permission.status}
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

export default Permissions;
