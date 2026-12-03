
// Store users in browser localStorage
let users = JSON.parse(localStorage.getItem("users")) || [];

// Save users
function saveUsers() {
    localStorage.setItem("users", JSON.stringify(users));
}

// Display User Management page
function showUserManagement() {

    const content = document.getElementById("content");

    content.innerHTML = `
        <div class="module-header">
            <div>
                <h2>User Management</h2>
                <p>Manage system users and their accounts.</p>
            </div>

            <button class="add-btn" id="addUserBtn">
                + Add User
            </button>
        </div>

        <div class="table-card">

            <div class="table-toolbar">
                <input
                    type="text"
                    id="searchUser"
                    placeholder="Search users..."
                >
            </div>

            <table>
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

                <tbody id="userTableBody"></tbody>
            </table>

        </div>
        <div class="user-stats">
    <div class="user-stat-card">
        <p>Total Users</p>
        <h2 id="totalUsers">0</h2>
    </div>

    <div class="user-stat-card">
        <p>Active Users</p>
        <h2 id="activeUsers">0</h2>
    </div>

    <div class="user-stat-card">
        <p>Inactive Users</p>
        <h2 id="inactiveUsers">0</h2>
    </div>
</div>
    `;


    displayUsers();
    updateUserStats();

    // Add User button event
    document.getElementById("addUserBtn")
        .addEventListener("click", showAddUserForm);

    // Search User event
    document.getElementById("searchUser")
        .addEventListener("input", function () {

            const searchValue = this.value.toLowerCase();

            const filteredUsers = users.filter(user =>
                user.fullName.toLowerCase().includes(searchValue) ||
                user.username.toLowerCase().includes(searchValue) ||
                user.email.toLowerCase().includes(searchValue) ||
                user.mobile.includes(searchValue)
            );

            displayFilteredUsers(filteredUsers);
        });

}

// Display users in table
function displayUsers() {

    const tableBody = document.getElementById("userTableBody");

    if (!tableBody) return;

    if (users.length === 0) {
        tableBody.innerHTML = `
            <tr>
                <td colspan="9">No users found. Add your first user.</td>
            </tr>
        `;
        return;
    }

    tableBody.innerHTML = users.map((user, index) => `
        <tr>
            <td>${index + 1}</td>
            <td>${user.fullName}</td>
            <td>${user.username}</td>
            <td>${user.email}</td>
            <td>${user.mobile}</td>
            <td>${user.role}</td>
            <td>${user.site}</td>
            <td>
    <span class="user-status ${user.status.toLowerCase()}">
        ${user.status}
    </span>
</td>

<td>
    <button class="edit-btn"
        onclick="editUser(${user.id})">
        Edit
    </button>

    <button class="delete-btn"
        onclick="deleteUser(${user.id})">
        Delete
    </button>
</td>
        </tr>
    `).join("");
}


function showAddUserForm() {

    const content = document.getElementById("content");

    content.innerHTML = `
        <div class="module-header">
            <div>
                <h2>Add New User</h2>
                <p>Enter the details to register a new user.</p>
            </div>
        </div>

        <div class="table-card user-form-card">

            <form id="userForm">

                <div class="form-group">
                    <label>Full Name</label>
                    <input type="text" name="fullName"
                        placeholder="Enter full name" required>
                </div>

                <div class="form-group">
                    <label>Username</label>
                    <input type="text" name="username"
                        placeholder="Enter username" required>
                </div>

                <div class="form-group">
                    <label>Email</label>
                    <input type="email" name="email"
                        placeholder="Enter email address" required>
                </div>

                <div class="form-group">
                    <label>Mobile Number</label>
                    <input type="tel" name="mobile"
                        pattern="[0-9]{10}"
                        maxlength="10"
                        placeholder="Enter 10-digit mobile number"
                        required>
                </div>

                <div class="form-group">
                    <label>Password</label>
                    <input type="password" name="password"
                        placeholder="Enter password"
                        minlength="8" required>
                </div>

                <div class="form-group">
                    <label>Role</label>
                    <select name="role" required>
                        <option value="">Select Role</option>
                        <option value="Admin">Admin</option>
                        <option value="Manager">Manager</option>
                        <option value="Employee">Employee</option>
                    </select>
                </div>

                <div class="form-group">
                    <label>Site</label>
                    <select name="site" required>
                        <option value="">Select Site</option>
                        <option value="Project Site A">Project Site A</option>
                        <option value="Project Site B">Project Site B</option>
                        <option value="Project Site C">Project Site C</option>
                    </select>
                </div>

                <div class="form-group">
                    <label>Status</label>
                    <select name="status" required>
                        <option value="Active">Active</option>
                        <option value="Inactive">Inactive</option>
                    </select>
                </div>

                <div class="form-actions">
                    <button type="submit" class="add-btn">
                        Save User
                    </button>

                    <button type="button" id="cancelUserBtn"
                        class="cancel-btn">
                        Cancel
                    </button>
                </div>

            </form>
        </div>
    `;

    // Handle form submission
    document.getElementById("userForm")
        .addEventListener("submit", function (event) {

            event.preventDefault();

            const formData = new FormData(this);

            const newUser = {
                id: Date.now(),
                fullName: formData.get("fullName").trim(),
                username: formData.get("username").trim(),
                email: formData.get("email").trim(),
                mobile: formData.get("mobile").trim(),
                role: formData.get("role"),
                site: formData.get("site"),
                status: formData.get("status")
            };

            // Validate Full Name
            if (!newUser.fullName) {
                alert("Please enter Full Name");
                return;
            }

            // Validate Username
            if (!newUser.username) {
                alert("Please enter Username");
                return;
            }

            // Validate Email
            const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

            if (!emailPattern.test(newUser.email)) {
                alert("Please enter a valid Email Address");
                return;
            }

            // Validate Mobile Number
            const mobilePattern = /^[0-9]{10}$/;

            if (!mobilePattern.test(newUser.mobile)) {
                alert("Mobile number must contain exactly 10 digits");
                return;
            }

            // Validate Role, Site and Status
            if (!newUser.role || !newUser.site || !newUser.status) {
                alert("Please select Role, Site and Status");
                return;
            }

            // Check duplicate username and email
            const duplicate = users.some(user =>
                user.username.toLowerCase() ===
                newUser.username.toLowerCase() ||
                user.email.toLowerCase() ===
                newUser.email.toLowerCase()
            );

            if (duplicate) {
                alert("Username or email already exists!");
                return;
            }

            users.push(newUser);

            saveUsers();

            alert("User added successfully!");

            showUserManagement();
        });

    // Cancel button
    document.getElementById("cancelUserBtn")
        .addEventListener("click", showUserManagement);
}


function editUser(userId) {

    // Find the selected user
    const user = users.find(user => user.id === userId);

    if (!user) {
        alert("User not found!");
        return;
    }

    const content = document.getElementById("content");

    // Display edit form
    content.innerHTML = `
        <div class="module-header">
            <div>
                <h2>Edit User</h2>
                <p>Update user information.</p>
            </div>
        </div>

        <div class="table-card user-form-card">

            <form id="editUserForm">

                <div class="form-group">
                    <label>Full Name</label>
                    <input type="text" name="fullName"
                        value="${user.fullName}" required>
                </div>

                <div class="form-group">
                    <label>Username</label>
                    <input type="text" name="username"
                        value="${user.username}" required>
                </div>

                <div class="form-group">
                    <label>Email</label>
                    <input type="email" name="email"
                        value="${user.email}" required>
                </div>

                <div class="form-group">
                    <label>Mobile</label>
                    <input type="tel" name="mobile"
                        value="${user.mobile}"
                        pattern="[0-9]{10}" maxlength="10" required>
                </div>

                <div class="form-group">
                    <label>Role</label>
                    <select name="role" required>
                        <option value="Admin" ${user.role === "Admin" ? "selected" : ""}>Admin</option>
                        <option value="Manager" ${user.role === "Manager" ? "selected" : ""}>Manager</option>
                        <option value="Employee" ${user.role === "Employee" ? "selected" : ""}>Employee</option>
                    </select>
                </div>

                <div class="form-group">
                    <label>Site</label>
                    <select name="site" required>
                        <option value="Project Site A" ${user.site === "Project Site A" ? "selected" : ""}>Project Site A</option>
                        <option value="Project Site B" ${user.site === "Project Site B" ? "selected" : ""}>Project Site B</option>
                        <option value="Project Site C" ${user.site === "Project Site C" ? "selected" : ""}>Project Site C</option>
                    </select>
                </div>

                <div class="form-group">
                    <label>Status</label>
                    <select name="status">
                        <option value="Active" ${user.status === "Active" ? "selected" : ""}>Active</option>
                        <option value="Inactive" ${user.status === "Inactive" ? "selected" : ""}>Inactive</option>
                    </select>
                </div>

                <div class="form-actions">
                    <button type="submit" class="add-btn">
                        Update User
                    </button>

                    <button type="button" id="cancelEditBtn" class="cancel-btn">
                        Cancel
                    </button>
                </div>

            </form>
        </div>
    `;

    // Update user details
    document.getElementById("editUserForm")
        .addEventListener("submit", function (event) {

            event.preventDefault();

            const formData = new FormData(this);

            const updatedUser = {
                ...user,
                fullName: formData.get("fullName").trim(),
                username: formData.get("username").trim(),
                email: formData.get("email").trim(),
                mobile: formData.get("mobile").trim(),
                role: formData.get("role"),
                site: formData.get("site"),
                status: formData.get("status")
            };

            // Check duplicate username or email
            const duplicate = users.some(existingUser =>
                existingUser.id !== userId &&
                (
                    existingUser.username.toLowerCase() === updatedUser.username.toLowerCase() ||
                    existingUser.email.toLowerCase() === updatedUser.email.toLowerCase()
                )
            );

            if (duplicate) {
                alert("Username or email already exists!");
                return;
            }

            users = users.map(existingUser =>
                existingUser.id === userId ? updatedUser : existingUser
            );

            saveUsers();

            alert("User updated successfully!");

            showUserManagement();
        });

    // Cancel editing
    document.getElementById("cancelEditBtn")
        .addEventListener("click", showUserManagement);
}



function deleteUser(userId) {

    // Find user
    const user = users.find(user => user.id === userId);

    if (!user) {
        alert("User not found!");
        return;
    }

    // Ask for confirmation
    const confirmDelete = confirm(
        `Are you sure you want to delete ${user.fullName}?`
    );

    if (!confirmDelete) {
        return;
    }

    // Remove user
    users = users.filter(user => user.id !== userId);

    // Save updated users
    saveUsers();

    // Refresh table
    showUserManagement();

    alert("User deleted successfully!");
}


function displayFilteredUsers(filteredUsers) {

    const tableBody = document.getElementById("userTableBody");

    if (!tableBody) return;

    if (filteredUsers.length === 0) {
        tableBody.innerHTML = `
            <tr>
                <td colspan="9">No matching users found.</td>
            </tr>
        `;
        return;
    }

    tableBody.innerHTML = filteredUsers.map((user, index) => `
        <tr>
            <td>${index + 1}</td>
            <td>${user.fullName}</td>
            <td>${user.username}</td>
            <td>${user.email}</td>
            <td>${user.mobile}</td>
            <td>${user.role}</td>
            <td>${user.site}</td>
           <td>
    <span class="user-status ${user.status.toLowerCase()}">
        ${user.status}
    </span>
</td>

<td>
    <button class="edit-btn"
        onclick="editUser(${user.id})">
        Edit
    </button>

    <button class="delete-btn"
        onclick="deleteUser(${user.id})">
        Delete
    </button>
</td>
        </tr>
    `).join("");
}

function updateUserStats() {

    document.getElementById("totalUsers").textContent =
        users.length;

    document.getElementById("activeUsers").textContent =
        users.filter(user => user.status === "Active").length;

    document.getElementById("inactiveUsers").textContent =
        users.filter(user => user.status === "Inactive").length;
}