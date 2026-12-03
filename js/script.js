// Check whether the user is logged in
if (
    window.location.pathname.endsWith("/index.html") &&
    sessionStorage.getItem("isLoggedIn") !== "true"
) {
    window.location.href = "login.html";
}


const menuItems = document.querySelectorAll(".menu-item");

const pageTitle = document.getElementById("page-title");
const content = document.getElementById("content");

// Save original dashboard HTML
const dashboardHTML = content.innerHTML;

// Module information
const modules = {
    "User Management": {
        description: "Manage system users and their accounts.",
        columns: ["ID", "Name", "Email", "Role", "Status"]
    },
    "Role Management": {
        description: "Create and manage user roles.",
        columns: ["ID", "Role Name", "Description", "Status"]
    },
    "Permission Management": {
        description: "Control permissions for different roles.",
        columns: ["ID", "Permission", "Description", "Status"]
    },
    "Site Management": {
        description: "Manage construction sites.",
        columns: ["ID", "Site Name", "Location", "Manager", "Status"]
    },
    "Module Management": {
        description: "Manage available system modules.",
        columns: ["ID", "Module Name", "Description", "Status"]
    },
    "Vendor Management": {
        description: "Manage construction material vendors.",
        columns: ["ID", "Vendor Name", "Contact", "Email", "Status"]
    },
    "Worker Management": {
        description: "Manage construction workers.",
        columns: ["ID", "Worker Name", "Contact", "Site", "Status"]
    },
    "Customer Management": {
        description: "Manage customer information.",
        columns: ["ID", "Customer Name", "Contact", "Email", "Status"]
    },
    "Project Management": {
        description: "Manage construction projects.",
        columns: ["ID", "Project Name", "Site", "Budget", "Status"]
    },
    "Material Management": {
        description: "Manage construction materials.",
        columns: ["ID", "Material Name", "Category", "Unit", "Status"]
    },
    "Inventory Management": {
        description: "Track available construction inventory.",
        columns: ["ID", "Material", "Quantity", "Site", "Status"]
    },
    "Payment Management": {
        description: "Manage project and vendor payments.",
        columns: ["ID", "Payment Type", "Amount", "Date", "Status"]
    },
    "Reports & Analytics": {
        description: "View construction business reports.",
        columns: ["Report", "Description", "Action"]
    },
    "Activity Logs": {
        description: "Track activities performed by system users.",
        columns: ["ID", "User", "Activity", "Date", "Action"]
    }
};

// Sidebar click event
menuItems.forEach(item => {

    item.addEventListener("click", function(event) {

        if (this.getAttribute("href") !== "#") {
    return;
}

event.preventDefault();

        // Remove previous active class
        menuItems.forEach(link => {
            link.classList.remove("active");
        });

        // Add active class
        this.classList.add("active");

        // Get selected page
        const selectedPage = this.dataset.page;

        pageTitle.textContent = selectedPage;

        // Dashboard page
        if (selectedPage === "Dashboard") {
            content.innerHTML = dashboardHTML;
            return;
        }

        // User Management page
       if (selectedPage === "User Management") {
    showUserManagement();
    return;
}
// Role Management page
if (selectedPage === "Role Management") {
    showRoleManagement();
    return;
}


        // Get module information
        const module = modules[selectedPage];

        if (!module) return;

        // Create table headers
        const tableHeaders = module.columns
            .map(column => `<th>${column}</th>`)
            .join("");

        // Display module page
        content.innerHTML = `
            <div class="module-header">
                <div>
                    <h2>${selectedPage}</h2>
                    <p>${module.description}</p>
                </div>

                <button class="add-btn" id="addBtn">
                    + Add New
                </button>
            </div>

            <div class="table-card">
                <div class="table-toolbar">
                    <input
                        type="text"
                        id="searchInput"
                        placeholder="Search ${selectedPage}..."
                    >
                </div>

                <table>
                    <thead>
                        <tr>${tableHeaders}</tr>
                    </thead>

                    <tbody id="tableBody">
                        <tr>
                            <td colspan="${module.columns.length}">
                                No records found. Add your first record.
                            </td>
                        </tr>
                    </tbody>
                </table>
            </div>
        `;

        // Add button interaction
        document.getElementById("addBtn")
            .addEventListener("click", function() {
                alert("Next step: We will build the Add New form for " + selectedPage);
            });

    });

});



// Open User Management or Role Management from another page
window.addEventListener("DOMContentLoaded", function () {

    const params = new URLSearchParams(window.location.search);
    const requestedPage = params.get("page");

    if (requestedPage === "User Management") {
        pageTitle.textContent = "User Management";
        menuItems.forEach(item => item.classList.remove("active"));

        const userMenu = document.querySelector(
            '[data-page="User Management"]'
        );

        if (userMenu) userMenu.classList.add("active");

        showUserManagement();
    }

    else if (requestedPage === "Role Management") {
        pageTitle.textContent = "Role Management";
        menuItems.forEach(item => item.classList.remove("active"));

        const roleMenu = document.querySelector(
            '[data-page="Role Management"]'
        );

        if (roleMenu) roleMenu.classList.add("active");

        showRoleManagement();
    }

});



