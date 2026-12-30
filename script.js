
let students = JSON.parse(localStorage.getItem("students")) || [];

const studentForm = document.getElementById("studentForm");
const studentList = document.getElementById("studentList");
const searchInput = document.getElementById("search");
const totalStudents = document.getElementById("totalStudents");

const nameInput = document.getElementById("name");
const rollInput = document.getElementById("roll");
const emailInput = document.getElementById("email");
const courseInput = document.getElementById("course");
const yearInput = document.getElementById("year");
const editIdInput = document.getElementById("editId");

const submitBtn = document.getElementById("submitBtn");
const cancelBtn = document.getElementById("cancelBtn");
const formTitle = document.getElementById("formTitle");

// Save students in Local Storage
function saveStudents() {
    localStorage.setItem("students", JSON.stringify(students));
}

// Display student records
function displayStudents(searchText = "") {
    studentList.innerHTML = "";

    const filteredStudents = students.filter(student =>
        student.name.toLowerCase().includes(searchText.toLowerCase()) ||
        student.roll.toLowerCase().includes(searchText.toLowerCase())
    );

    totalStudents.textContent = students.length;

    if (filteredStudents.length === 0) {
        studentList.innerHTML = `
            <tr>
                <td colspan="6">No students found</td>
            </tr>
        `;
        return;
    }

    filteredStudents.forEach(student => {
        const row = document.createElement("tr");

        const values = [
            student.name,
            student.roll,
            student.email,
            student.course,
            student.year
        ];

        values.forEach(value => {
            const cell = document.createElement("td");
            cell.textContent = value;
            row.appendChild(cell);
        });

        const actionCell = document.createElement("td");

        const editButton = document.createElement("button");
        editButton.textContent = "Edit";
        editButton.className = "edit-btn";
        editButton.addEventListener("click", () => editStudent(student.id));

        const deleteButton = document.createElement("button");
        deleteButton.textContent = "Delete";
        deleteButton.className = "delete-btn";
        deleteButton.addEventListener("click", () => deleteStudent(student.id));

        actionCell.append(editButton, deleteButton);
        row.appendChild(actionCell);

        studentList.appendChild(row);
    });
}

// Add or update student
studentForm.addEventListener("submit", function(event) {
    event.preventDefault();

    const student = {
        id: editIdInput.value || String(Date.now()),
        name: nameInput.value.trim(),
        roll: rollInput.value.trim(),
        email: emailInput.value.trim(),
        course: courseInput.value.trim(),
        year: yearInput.value
    };

    if (Object.values(student).some(value => !value)) {
        alert("Please fill in all fields.");
        return;
    }

    // Check duplicate roll number
    const duplicate = students.some(existing =>
        existing.roll.toLowerCase() === student.roll.toLowerCase() &&
        existing.id !== student.id
    );

    if (duplicate) {
        alert("This roll number already exists!");
        return;
    }

    if (editIdInput.value) {
        students = students.map(existing =>
            existing.id === student.id ? student : existing
        );

        alert("Student updated successfully!");
    } else {
        students.push(student);
        alert("Student added successfully!");
    }

    saveStudents();
    displayStudents(searchInput.value);
    resetForm();
});

// Edit student
function editStudent(id) {
    const student = students.find(student => student.id === id);

    if (!student) return;

    nameInput.value = student.name;
    rollInput.value = student.roll;
    emailInput.value = student.email;
    courseInput.value = student.course;
    yearInput.value = student.year;
    editIdInput.value = student.id;

    formTitle.textContent = "Edit Student";
    submitBtn.textContent = "Update Student";
    cancelBtn.hidden = false;

    window.scrollTo({ top: 0, behavior: "smooth" });
}

// Delete student
function deleteStudent(id) {
    const confirmDelete = confirm(
        "Are you sure you want to delete this student?"
    );

    if (!confirmDelete) return;

    students = students.filter(student => student.id !== id);

    saveStudents();
    displayStudents(searchInput.value);

    if (editIdInput.value === id) {
        resetForm();
    }
}

// Reset form
function resetForm() {
    studentForm.reset();
    editIdInput.value = "";
    formTitle.textContent = "Add New Student";
    submitBtn.textContent = "Add Student";
    cancelBtn.hidden = true;
}

// Cancel edit
cancelBtn.addEventListener("click", resetForm);

// Search students
searchInput.addEventListener("input", function() {
    displayStudents(this.value);
});

// Initial display
displayStudents();
