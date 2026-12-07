
function Dashboard() {
  return (
    <div className="dashboard-page">

      {/* Topbar */}
      <header className="topbar">
        <div>
          <h2>Dashboard</h2>
          <p>Welcome to BuildMaster Construction Management</p>
        </div>

        <div className="profile">
          <div className="avatar">A</div>
          <div>
            <strong>Admin</strong>
            <small>Administrator</small>
          </div>
        </div>
      </header>

      {/* Dashboard Content */}
     <section className="content">

  {/* Statistics */}
  <div className="stats">

    <div className="stat-card">
      <p>Total Projects</p>
      <h2>24</h2>
      <small>Active construction projects</small>
    </div>

    <div className="stat-card">
      <p>Total Users</p>
      <h2>156</h2>
      <small>Registered system users</small>
    </div>

    <div className="stat-card">
      <p>Total Workers</p>
      <h2>320</h2>
      <small>Across all construction sites</small>
    </div>

    <div className="stat-card">
      <p>Total Vendors</p>
      <h2>48</h2>
      <small>Registered vendors</small>
    </div>

  </div>

  {/* Welcome Section */}
<div className="welcome-card">

  <h2>Construction Management Overview</h2>

  <p>
    Manage your construction sites, projects, users,
    vendors, workers, materials and payments from
    one centralized dashboard.
  </p>

</div>
{/* Recent Projects */}
<div className="table-card">

  <h3>Recent Projects</h3>

  <table>
    <thead>
      <tr>
        <th>Project Name</th>
        <th>Site</th>
        <th>Status</th>
        <th>Progress</th>
      </tr>
    </thead>

    <tbody>
      <tr>
        <td>Residential Building</td>
        <td>Indore</td>
        <td>
          <span className="status ongoing">Ongoing</span>
        </td>
        <td>65%</td>
      </tr>

      <tr>
        <td>Commercial Complex</td>
        <td>Bhopal</td>
        <td>
          <span className="status completed">Completed</span>
        </td>
        <td>100%</td>
      </tr>

      <tr>
        <td>Office Construction</td>
        <td>Ujjain</td>
        <td>
          <span className="status pending">Pending</span>
        </td>
        <td>10%</td>
      </tr>
    </tbody>
  </table>

</div>

</section>

    </div>
  );
}

export default Dashboard;
