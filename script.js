let employees = [];

const list = document.querySelector(".employees__names--list");
const info = document.querySelector(".employees__single--info");
const form = document.querySelector(".addEmployee_create");

// Load data.json
fetch("data.json")
    .then(response => response.json())
    .then(data => {
        employees = data;
        renderEmployees();
    });

// Display employee list
function renderEmployees() {
    list.innerHTML = "";

    employees.forEach(emp => {
        const div = document.createElement("div");
        div.textContent = emp.firstName + " " + emp.lastName;
        div.onclick = () => showEmployee(emp.id);
        list.appendChild(div);
    });
}

// Display single employee
function showEmployee(id) {
    const emp = employees.find(e => e.id === id);

    info.innerHTML = `
        <p><b>Name:</b> ${emp.firstName} ${emp.lastName}</p>
        <p><b>Email:</b> ${emp.email}</p>
        <p><b>Contact:</b> ${emp.contactNumber}</p>
        <p><b>Salary:</b> ${emp.salary}</p>
        <p><b>Address:</b> ${emp.address}</p>
        <p><b>Date of Birth:</b> ${emp.dob}</p>
        <button onclick="deleteEmployee($empid)">Delete</button>
    `;
}

// Delete employee
function deleteEmployee(id) {
    employees = employees.filter(emp => emp.id !== id);
    renderEmployees();
    info.innerHTML = "Employee deleted";
}

// Add employee
form.addEventListener("submit", function (e) {
    e.preventDefault();

    const newEmployee = {
        id: Date.now(),
        firstName: form.firstName.value,
        lastName: form.lastName.value,
        email: form.email.value,
        contactNumber: form.contactNumber.value,
        salary: form.salary.value,
        address: form.address.value,
        dob: form.dob.value
    };

    employees.push(newEmployee);
    renderEmployees();
    form.reset();
});
