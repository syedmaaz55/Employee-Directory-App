// ==============================
// Default Employees
// ==============================

const defaultEmployees = [
    {
        id: 1,
        name: "Ahmed Khan",
        designation: "Frontend Developer",
        department: "IT",
        email: "ahmed@bizsoft.com",
        phone: "0300-1234567",
        photo: "https://randomuser.me/api/portraits/men/32.jpg"
    },
    {
        id: 2,
        name: "Sara Ali",
        designation: "HR Manager",
        department: "HR",
        email: "sara@bizsoft.com",
        phone: "0311-7654321",
        photo: "https://randomuser.me/api/portraits/women/44.jpg"
    },
    {
        id: 3,
        name: "Bilal Tariq",
        designation: "Financial Analyst",
        department: "Finance",
        email: "bilal@bizsoft.com",
        phone: "0322-1122334",
        photo: "https://randomuser.me/api/portraits/men/46.jpg"
    },
    {
        id: 4,
        name: "Sana Javed",
        designation: "Sales Executive",
        department: "Sales",
        email: "sana@bizsoft.com",
        phone: "0333-9988776",
        photo: "https://randomuser.me/api/portraits/women/68.jpg"
    },
    {
        id: 5,
        name: "Usman Raza",
        designation: "Backend Engineer",
        department: "IT",
        email: "usman@bizsoft.com",
        phone: "0344-5544332",
        photo: "https://randomuser.me/api/portraits/men/60.jpg"
    },
    {
        id: 6,
        name: "Zara Sheikh",
        designation: "Recruiter",
        department: "HR",
        email: "zara@bizsoft.com",
        phone: "0301-2233445",
        photo: "https://randomuser.me/api/portraits/women/33.jpg"
    },
    {
        id: 7,
        name: "Omer Farooq",
        designation: "Accountant",
        department: "Finance",
        email: "omer@bizsoft.com",
        phone: "0312-6677889",
        photo: "https://randomuser.me/api/portraits/men/22.jpg"
    },
    {
        id: 8,
        name: "Nida Yasir",
        designation: "Sales Manager",
        department: "Sales",
        email: "nida@bizsoft.com",
        phone: "0321-9900112",
        photo: "https://randomuser.me/api/portraits/women/24.jpg"
    }
];

// ==============================
// Local Storage
// ==============================

let employees =
    JSON.parse(localStorage.getItem("employees")) ||
    defaultEmployees;

// ==============================
// DOM Elements
// ==============================

const employeeContainer = document.getElementById("employeeContainer");
const searchInput = document.getElementById("searchInput");
const departmentFilter = document.getElementById("departmentFilter");
const employeeForm = document.getElementById("employeeForm");
const photoInput = document.getElementById("photo");
const imagePreview = document.getElementById("imagePreview");

// ==============================
// Save Local Storage
// ==============================

function saveToLocalStorage() {

    localStorage.setItem(
        "employees",
        JSON.stringify(employees)
    );

}

// ==============================
// Render Employees
// ==============================

function renderEmployees(data) {

    employeeContainer.innerHTML = "";

    if (data.length === 0) {

        employeeContainer.innerHTML = `
        <div class="col-12">

            <div class="empty-state">

                <i class="bi bi-people"></i>

                <h3>No Employee Found</h3>

                <p>Try another search.</p>

            </div>

        </div>
        `;

        return;

    }

    data.forEach(employee => {

        employeeContainer.innerHTML += `

<div class="col-lg-3 col-md-6 mb-4">

<div class="employee-card">

<div class="card-cover"></div>

<div class="card-body">

<img
src="${employee.photo}"
class="employee-avatar">

<h4 class="employee-name">

${employee.name}

</h4>

<p class="designation">

${employee.designation}

</p>

<span class="department">

${employee.department}

</span>

<div class="info">

<i class="bi bi-envelope-fill"></i>

${employee.email}

</div>

<div class="info">

<i class="bi bi-telephone-fill"></i>

${employee.phone}

</div>

<button
class="btn btn-danger delete-btn"
onclick="deleteEmployee(${employee.id})">

<i class="bi bi-trash"></i>

Delete

</button>

</div>

</div>

</div>

`;

    });

}

// ==============================
// Search + Filter
// ==============================

function filterEmployees() {

    const search =
        searchInput.value.toLowerCase();

    const department =
        departmentFilter.value;

    const filtered = employees.filter(emp => {

        const matchSearch =

            emp.name.toLowerCase().includes(search) ||

            emp.designation.toLowerCase().includes(search);

        const matchDepartment =

            department === "All" ||

            department === "" ||

            emp.department === department;

        return matchSearch && matchDepartment;

    });

    renderEmployees(filtered);

}

searchInput.addEventListener("input", filterEmployees);

departmentFilter.addEventListener("change", filterEmployees);

// ==============================
// Image Preview
// ==============================

photoInput.addEventListener("change", function () {

    const file = this.files[0];

    if (!file) return;

    const reader = new FileReader();

    reader.onload = function (e) {

        imagePreview.src = e.target.result;

        imagePreview.style.display = "block";

    }

    reader.readAsDataURL(file);

});

// ==============================
// Add Employee
// ==============================

employeeForm.addEventListener("submit", function (e) {

    e.preventDefault();

    const file = photoInput.files[0];

    if (file) {

        const reader = new FileReader();

        reader.onload = function (e) {

            saveEmployee(e.target.result);

        };

        reader.readAsDataURL(file);

    } else {

        saveEmployee("https://randomuser.me/api/portraits/men/32.jpg");

    }

});

// ==============================
// Save Employee
// ==============================

function saveEmployee(photo) {

    const employee = {

        id: Date.now(),

        name: document.getElementById("name").value.trim(),

        designation: document.getElementById("designation").value.trim(),

        department: document.getElementById("department").value,

        email: document.getElementById("email").value.trim(),

        phone: document.getElementById("phone").value.trim(),

        photo: photo

    };

    employees.unshift(employee);

    saveToLocalStorage();

    filterEmployees();

    const modal = bootstrap.Modal.getInstance(
        document.getElementById("employeeModal")
    );

    modal.hide();

    employeeForm.reset();

    imagePreview.src = "";
    imagePreview.style.display = "none";

    Swal.fire({
        title: "Employee Added!",
        text: "Employee has been added successfully.",
        icon: "success",
        background: "#000",
        color: "#ffffff",
        confirmButtonColor: "#FFC107"
    });

}

// ==============================
// Delete Employee
// ==============================

function deleteEmployee(id) {

    Swal.fire({
        title: "Delete Employee?",
        text: "Are you sure you want to delete this employee?",
        icon: "warning",
        background: "#000",
        color: "#fff",
        iconColor: "#FFC107",
        showCancelButton: true,
        confirmButtonColor: "#FFC107",
        cancelButtonColor: "#444",
        confirmButtonText: "Yes, Delete",
        cancelButtonText: "Cancel"
    }).then((result) => {

        if (result.isConfirmed) {

            employees = employees.filter(emp => emp.id !== id);

            saveToLocalStorage();

            filterEmployees();
            Swal.fire({
                title: "Deleted!",
                text: "Employee has been removed successfully.",
                icon: "success",
                background: "#000",
                color: "#ffffff",
                iconColor: "#FFC107",
                confirmButtonColor: "#FFC107",
                timer: 1800,
                showConfirmButton: false
            });

        }

    });

}

// ==============================
// First Load
// ==============================

filterEmployees();

// Reset form when modal is closed
document
    .getElementById("employeeModal")
    .addEventListener("hidden.bs.modal", () => {

        employeeForm.reset();

        imagePreview.src = "";

        imagePreview.style.display = "none";

    });