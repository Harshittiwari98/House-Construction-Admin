// Store roles in localStorage
let roles = JSON.parse(localStorage.getItem("roles")) || [
    {
        id: 1,
        name: "Super Admin",
        description: "Full system access",
        status: "Active"
    },
    {
        id: 2,
        name: "Admin",
        description: "Manage assigned operations",
        status: "Active"
    },
    {
        id: 3,
        name: "Site Manager",
        description: "Manage construction sites",
        status: "Active"
    },
    {
        id: 4,
        name: "Accountant",
        description: "Manage payments and expenses",
        status: "Active"
    },
    {
        id: 5,
        name: "Employee",
        description: "Access permitted features",
        status: "Active"
    }
];

// Save roles
function saveRoles() {
    localStorage.setItem("roles", JSON.stringify(roles));
}




function showRoleManagement() {

    const totalRoles = roles.length;

    const activeRoles = roles.filter(
        role => role.status === "Active"
    ).length;

    const inactiveRoles = roles.filter(
        role => role.status === "Inactive"
    ).length;

    document.getElementById("content").innerHTML = `

        <div class="role-header">
            <div>
                <h2>Role Management</h2>
                <p>Manage system roles and responsibilities</p>
            </div>

            <button id="addRoleBtn">+ Add New Role</button>
        </div>

        <div class="role-stats">

            <div class="role-stat-card">
                <p>Total Roles</p>
                <h2>${totalRoles}</h2>
            </div>

            <div class="role-stat-card">
                <p>Active Roles</p>
                <h2>${activeRoles}</h2>
            </div>

            <div class="role-stat-card">
                <p>Inactive Roles</p>
                <h2>${inactiveRoles}</h2>
            </div>

        </div>

        <div class="role-table-card">

            <h3>All Roles</h3>

            <table>
                <thead>
                    <tr>
                        <th>ID</th>
                        <th>Role Name</th>
                        <th>Description</th>
                        <th>Status</th>
                        <th>Actions</th>
                    </tr>
                </thead>

                <tbody>

                    ${roles.map(role => `
                        <tr>
                            <td>${role.id}</td>
                            <td>${role.name}</td>
                            <td>${role.description}</td>
                            <td>${role.status}</td>
                            <td>-</td>
                        </tr>
                    `).join("")}

                </tbody>
            </table>

        </div>
    `;
    document.getElementById("addRoleBtn")
    .addEventListener("click", showAddRoleForm);
}

function showAddRoleForm() {

    document.getElementById("content").innerHTML = `

        <div class="role-header">
            <div>
                <h2>Add New Role</h2>
                <p>Create a new system role</p>
            </div>
        </div>

        <div class="role-table-card">

            <form id="roleForm">

                <div class="form-group">
                    <label>Role Name</label>
                    <input
                        type="text"
                        name="name"
                        placeholder="Enter role name"
                        required
                    >
                </div>

                <div class="form-group">
                    <label>Description</label>
                    <textarea
                        name="description"
                        placeholder="Enter role description"
                        required
                    ></textarea>
                </div>

                <div class="form-group">
                    <label>Status</label>
                    <select name="status" required>
                        <option value="">Select Status</option>
                        <option value="Active">Active</option>
                        <option value="Inactive">Inactive</option>
                    </select>
                </div>

                <div class="form-actions">
                    <button type="submit" id="saveRoleBtn">
                        Save Role
                    </button>

                    <button type="button"
                        id="cancelRoleBtn">
                        Cancel
                    </button>
                </div>

            </form>

        </div>
    `;

    // Save Role Event
    document.getElementById("roleForm")
        .addEventListener("submit", function(event) {

            event.preventDefault();

            const formData = new FormData(this);

            const newRole = {
                id: roles.length > 0
    ? Math.max(...roles.map(role => Number(role.id))) + 1
    : 1,
                name: formData.get("name").trim(),
                description: formData.get("description").trim(),
                status: formData.get("status")
            };

            // Check duplicate role
            const duplicateRole = roles.some(
                role => role.name.toLowerCase() ===
                newRole.name.toLowerCase()
            );

            if (duplicateRole) {
                alert("This role already exists!");
                return;
            }

            roles.push(newRole);

            saveRoles();

            alert("Role added successfully!");

            showRoleManagement();
        });

    // Cancel Event
    document.getElementById("cancelRoleBtn")
        .addEventListener("click", showRoleManagement);
}
