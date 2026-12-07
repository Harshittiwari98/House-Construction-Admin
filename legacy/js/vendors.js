
// Get existing vendors from localStorage
let vendors = JSON.parse(localStorage.getItem("vendors")) || [];

// Add Vendor Form
const vendorForm = document.getElementById("vendorForm");

if (vendorForm) {
    vendorForm.addEventListener("submit", function (event) {
        event.preventDefault();

        const vendor = {
            id: "VEN-" + String(vendors.length + 1).padStart(3, "0"),
            name: document.getElementById("vendorName").value,
            category: document.getElementById("vendorCategory").value,
            contactPerson: document.getElementById("contactPerson").value,
            mobile: document.getElementById("vendorMobile").value,
            email: document.getElementById("vendorEmail").value,
            gst: document.getElementById("vendorGST").value,
            city: document.getElementById("vendorCity").value,
            state: document.getElementById("vendorState").value,
            pin: document.getElementById("vendorPin").value,
            address: document.getElementById("vendorAddress").value,
            site: document.getElementById("vendorSite").value,
            status: document.getElementById("vendorStatus").value,
            description: document.getElementById("vendorDescription").value
        };

        
    
// Display Vendors on Vendor List Page

const vendorTableBody = document.querySelector(".vendor-table-card tbody");

function displayVendors() {
    if (!vendorTableBody) return;

    vendorTableBody.innerHTML = "";

    const savedVendors = JSON.parse(localStorage.getItem("vendors")) || [];

    savedVendors.forEach(function (vendor) {
        const row = document.createElement("tr");

        row.innerHTML = `
            <td>${vendor.id}</td>
            <td>${vendor.name}</td>
            <td>${vendor.category}</td>
            <td>${vendor.mobile}</td>
            <td>${vendor.city}</td>
            <td>
                <span class="vendor-status ${vendor.status.toLowerCase()}">
                    ${vendor.status}
                </span>
            </td>
            <td>
                <a href="vendor-details.html?id=${encodeURIComponent(vendor.id)}">
                    View
                </a>
            </td>
        `;

        vendorTableBody.appendChild(row);
    });
}

displayVendors();



// Display Vendor Details

const detailPage = document.getElementById("detailVendorName");

if (detailPage) {

    const params = new URLSearchParams(window.location.search);
    const vendorId = params.get("id");

    const savedVendors = JSON.parse(localStorage.getItem("vendors")) || [];

    const vendor = savedVendors.find(function (item) {
        return item.id === vendorId;
    });

    if (vendor) {

        document.getElementById("detailVendorName").textContent = vendor.name;
        document.getElementById("detailName").textContent = vendor.name;
        document.getElementById("detailId").textContent = vendor.id;

        document.getElementById("detailCategory").textContent = vendor.category;
        document.getElementById("detailContactPerson").textContent = vendor.contactPerson;
        document.getElementById("detailMobile").textContent = vendor.mobile;
        document.getElementById("detailEmail").textContent = vendor.email || "-";
        document.getElementById("detailGST").textContent = vendor.gst || "-";

        document.getElementById("detailCity").textContent = vendor.city;
        document.getElementById("detailState").textContent = vendor.state;
        document.getElementById("detailPin").textContent = vendor.pin || "-";
        document.getElementById("detailAddress").textContent = vendor.address;

        document.getElementById("detailSite").textContent = vendor.site || "-";
        document.getElementById("detailDescription").textContent =
            vendor.description || "-";

        const statusElement = document.getElementById("detailStatus");

        statusElement.textContent = vendor.status;
        statusElement.className =
            "vendor-status " + vendor.status.toLowerCase();

    } else {

        detailPage.textContent = "Vendor Not Found";

    }
}

    