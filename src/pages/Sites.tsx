

import { Link } from "react-router-dom";

function Sites() {
  const sites = [
    {
      id: 1,
      name: "Residential Building Site",
      location: "Indore",
      project: "Residential Building",
      manager: "Rahul Sharma",
      workers: 25,
      status: "Active",
    },
    {
      id: 2,
      name: "Commercial Complex Site",
      location: "Bhopal",
      project: "Commercial Complex",
      manager: "Amit Patel",
      workers: 40,
      status: "Active",
    },
    {
      id: 3,
      name: "Office Construction Site",
      location: "Ujjain",
      project: "Office Construction",
      manager: "Priya Verma",
      workers: 15,
      status: "Inactive",
    },
  ];

  return (
    <div className="common-page">
      <div className="common-header">
        <div>
          <h2>Site Management</h2>
          <p>Manage all construction sites</p>
        </div>

        <Link to="/sites/add" className="common-btn common-btn-primary">
          + Add Site
        </Link>
      </div>

      <div className="common-card">
        <div className="common-section-header">
          <h3>All Sites</h3>
          <input
            type="text"
            placeholder="Search sites..."
            disabled
          />
        </div>

        <div className="common-table-wrapper">
          <table className="common-table">
            <thead>
              <tr>
                <th>ID</th>
                <th>Site Name</th>
                <th>Location</th>
                <th>Project</th>
                <th>Site Manager</th>
                <th>Total Workers</th>
                <th>Status</th>
                <th>Actions</th>
              </tr>
            </thead>

            <tbody>
              {sites.map((site) => (
                <tr key={site.id}>
                  <td>{site.id}</td>
                  <td>{site.name}</td>
                  <td>{site.location}</td>
                  <td>{site.project}</td>
                  <td>{site.manager}</td>
                  <td>{site.workers}</td>
                  <td>
                    <span
                      className={`common-status ${
                        site.status === "Active"
                          ? "common-status-active"
                          : "common-status-inactive"
                      }`}
                    >
                      {site.status}
                    </span>
                  </td>
                  <td>
                    <button
                      type="button"
                      className="common-btn common-btn-secondary"
                      disabled
                    >
                      View
                    </button>{" "}
                    <button
                      type="button"
                      className="common-btn common-btn-primary"
                      disabled
                    >
                      Edit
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

export default Sites;
