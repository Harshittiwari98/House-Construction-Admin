

import { Link } from "react-router-dom";

function Projects() {
  const projects = [
    {
      id: 1,
      name: "Residential Building",
      customer: "Rahul Sharma",
      location: "Indore",
      budget: "₹50,00,000",
      progress: "65%",
      status: "Ongoing",
    },
    {
      id: 2,
      name: "Commercial Complex",
      customer: "Amit Patel",
      location: "Bhopal",
      budget: "₹80,00,000",
      progress: "100%",
      status: "Completed",
    },
    {
      id: 3,
      name: "Office Construction",
      customer: "Priya Verma",
      location: "Ujjain",
      budget: "₹35,00,000",
      progress: "10%",
      status: "Pending",
    },
  ];

  return (
    <div className="common-page">
      <div className="common-header">
        <div>
          <h2>Project Management</h2>
          <p>Manage all construction projects</p>
        </div>

        <Link
          to="/projects/add"
          className="common-btn common-btn-primary"
        >
          + Add Project
        </Link>
      </div>

      <div className="common-card">
        <div className="common-section-header">
          <h3>All Projects</h3>
          <input
            type="text"
            placeholder="Search projects..."
            disabled
          />
        </div>

        <div className="common-table-wrapper">
          <table className="common-table">
            <thead>
              <tr>
                <th>ID</th>
                <th>Project Name</th>
                <th>Customer</th>
                <th>Location</th>
                <th>Budget</th>
                <th>Progress</th>
                <th>Status</th>
                <th>Actions</th>
              </tr>
            </thead>

            <tbody>
              {projects.map((project) => (
                <tr key={project.id}>
                  <td>{project.id}</td>
                  <td>{project.name}</td>
                  <td>{project.customer}</td>
                  <td>{project.location}</td>
                  <td>{project.budget}</td>
                  <td>{project.progress}</td>
                  <td>
                    <span
                      className={`common-status ${
                        project.status === "Completed"
                          ? "common-status-success"
                          : project.status === "Pending"
                            ? "common-status-pending"
                            : "common-status-active"
                      }`}
                    >
                      {project.status}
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

export default Projects;
