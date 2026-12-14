
// ==========================================
// 1. ADMIN LOGIN AND LOGOUT
// ==========================================

const loggedInAdmin = sessionStorage.getItem("loggedInAdmin");

if (!loggedInAdmin) {
    window.location.href = "login.html";
}

const admin = JSON.parse(loggedInAdmin);

const welcomeAdmin = document.getElementById("welcome-admin");

if (welcomeAdmin) {
    welcomeAdmin.textContent = "Welcome, " + admin.name + "!";
}

const logoutBtn = document.getElementById("logout-btn");

if (logoutBtn) {
    logoutBtn.addEventListener("click", function() {
        sessionStorage.removeItem("loggedInAdmin");
        alert("Logged out successfully!");
        window.location.href = "login.html";
    });
}


// ==========================================
// 2. STUDENT DATA
// ==========================================

let students = JSON.parse(localStorage.getItem("students")) || [
    {
        id: 1,
        Name: "chikitha",
        Email: "chikitha@gmail.com",
        course: "JavaScript"
    },
    {
        id: 2,
        Name: "Gopal",
        Email: "gopal@gmail.com",
        course: "python"
    },
    {
        id: 3,
        Name: "chintu",
        Email: "chintu@gmail.com",
        course: "Html"
    },
    {
        id: 4,
        Name: "ganesh",
        Email: "ganesh@gmail.com",
        course: "CSS"
    }
];


// ==========================================
// 3. GET GRADE
// ==========================================

function getGrade(marks) {

    if (marks >= 90) {
        return "A";
    }
    else if (marks >= 80) {
        return "B";
    }
    else if (marks >= 70) {
        return "C";
    }
    else if (marks >= 60) {
        return "D";
    }
    else {
        return "F";
    }

}


// ==========================================
// 4. EDITING STUDENT ID
// ==========================================

let editingStudentId = null;


// ==========================================
// 5. SAVE STUDENTS
// ==========================================

function saveStudents() {
    localStorage.setItem("students", JSON.stringify(students));
}


// ==========================================
// 6. HTML ELEMENTS
// ==========================================

const studentList = document.getElementById("student-list");

const studentName = document.getElementById("student-name");
const studentEmail = document.getElementById("student-email");
const studentCourse = document.getElementById("student-course");

const addStudentBtn = document.getElementById("add-student-btn");


// ==========================================
// 7. DISPLAY STUDENTS
// ==========================================

function displaystudents() {

    const totalCourses = [...new Set(
        students.map(student => student.course)
    )];

    document.getElementById("total-courses").textContent =
        totalCourses.length;

    document.getElementById("total-students").textContent =
        students.length;


    // Attendance counts

    const presentStudents = students.filter(function(student) {
        return student.attendance === "Present";
    });

    const absentStudents = students.filter(function(student) {
        return student.attendance === "Absent";
    });

    const notMarkedStudents = students.filter(function(student) {
        return !student.attendance;
    });

    document.getElementById("present-count").textContent =
        presentStudents.length;

    document.getElementById("absent-count").textContent =
        absentStudents.length;

    document.getElementById("not-marked-count").textContent =
        notMarkedStudents.length;


    // Display student table

    studentList.innerHTML = "";

    if (students.length === 0) {

        studentList.innerHTML = `
            <tr>
                <td colspan="9">
                    No students found. Please add a student.
                </td>
            </tr>
        `;

        displayCourseSummary();
        calculateAverageMarks();
        displayCourseFilter();
        

        return;
    }


    students.forEach(function(student) {

        const row = document.createElement("tr");

        row.innerHTML = `
            <td>${student.id}</td>

            <td>${student.Name}</td>

            <td>${student.Email}</td>

            <td>${student.course}</td>

            <td>
                <button class="delete-btn" data-id="${student.id}">
                    Delete
                </button>

                <button class="edit-btn" data-id="${student.id}">
                    Edit
                </button>
            </td>

            <td>
                <select class="attendance-status" data-id="${student.id}">
                    <option value="" ${!student.attendance ? "selected" : ""}>
                        Not Marked
                    </option>

                    <option value="Present" ${student.attendance === "Present" ? "selected" : ""}>
                        Present
                    </option>

                    <option value="Absent" ${student.attendance === "Absent" ? "selected" : ""}>
                        Absent
                    </option>
                </select>
            </td>

            <td>
                <input
                    type="number"
                    class="student-marks"
                    data-id="${student.id}"
                    value="${student.marks ?? ""}"
                    placeholder="Enter marks"
                    min="0"
                    max="100"
                >
            </td>

            <td class="percentage-${student.id}">
                ${student.marks !== undefined && student.marks !== ""
                    ? student.marks + "%"
                    : "Not entered"}
            </td>

            <td class="grade-${student.id}">
                ${student.marks !== undefined && student.marks !== ""
                    ? getGrade(Number(student.marks))
                    : "Not entered"}
            </td>
        `;

        studentList.appendChild(row);

    });


    displayCourseSummary();

    calculateAverageMarks();

    displayCourseFilter();

}

function displayCourseFilter() {

    const courseFilter = document.getElementById("course-filter");

    const courses = [...new Set(
        students.map(function(student) {
            return student.course;
        })
    )];

    courseFilter.innerHTML = `<option value="">All Courses</option>`;

    courses.forEach(function(course) {

        courseFilter.innerHTML += `
            <option value="${course}">${course}</option>
        `;

    });

}
function applyFilters() {

    const searchValue = searchStudent.value.toLowerCase();

    const selectedCourse = courseFilter.value;

    const filteredStudents = students.filter(function(student) {

        const matchesSearch =
            student.Name.toLowerCase().includes(searchValue) ||
            student.Email.toLowerCase().includes(searchValue) ||
            student.course.toLowerCase().includes(searchValue);

        const matchesCourse =
            selectedCourse === "" ||
            student.course === selectedCourse;

        return matchesSearch && matchesCourse;

    });

    displaySearchStudents(filteredStudents);

}

const courseFilter = document.getElementById("course-filter");

courseFilter.addEventListener("change", function() {
    applyFilters();
});

displaystudents();
// ==========================================
// 8. COURSE SUMMARY
// ==========================================

function displayCourseSummary() {

    const courseSummary = document.getElementById("course-summary");

    const courses = [...new Set(
        students.map(function(student) {
            return student.course;
        })
    )];

    courseSummary.innerHTML = "";

    courses.forEach(function(course) {

        const count = students.filter(function(student) {
            return student.course === course;
        }).length;

        courseSummary.innerHTML += `
            <p>${course}: ${count} Students</p>
        `;

    });

}


// ==========================================
// 9. CALCULATE AVERAGE MARKS
// ==========================================

function calculateAverageMarks() {

    const studentsWithMarks = students.filter(function(student) {
        return student.marks !== undefined && student.marks !== "";
    });

    const totalMarks = studentsWithMarks.reduce(function(total, student) {
        return total + Number(student.marks);
    }, 0);

    const average = studentsWithMarks.length > 0
        ? totalMarks / studentsWithMarks.length
        : 0;

    document.getElementById("average-marks").textContent =
        average.toFixed(2);

}


// ==========================================
// 10. MARKS INPUT EVENT
// ==========================================

studentList.addEventListener("input", function(event) {

    if (event.target.classList.contains("student-marks")) {

        const studentId = Number(event.target.dataset.id);
        const marksValue = event.target.value;

        if (marksValue === "") {
            return;
        }

        const marks = Number(marksValue);

        if (!Number.isFinite(marks) || marks < 0 || marks > 100) {

            alert("Marks must be between 0 and 100");

            event.target.value = "";

            return;
        }

        const student = students.find(function(s) {
            return s.id === studentId;
        });

        if (student) {

            student.marks = marks;

            saveStudents();

            document.querySelector(
                `.percentage-${studentId}`
            ).textContent = marks + "%";

            document.querySelector(
                `.grade-${studentId}`
            ).textContent = getGrade(marks);

            calculateAverageMarks();

        }

    }

});


// ==========================================
// 11. ATTENDANCE CHANGE EVENT
// ==========================================

studentList.addEventListener("change", function(event) {

    if (event.target.classList.contains("attendance-status")) {

        const studentId = Number(event.target.dataset.id);
        const selectedStatus = event.target.value;

        const student = students.find(function(s) {
            return s.id === studentId;
        });

        if (student) {

            student.attendance = selectedStatus;

            saveStudents();

            displaystudents();

        }

    }

});


// ==========================================
// 12. ADD OR UPDATE STUDENT
// ==========================================

addStudentBtn.addEventListener("click", function() {

    const name = studentName.value.trim();
    const email = studentEmail.value.trim();
    const course = studentCourse.value.trim();

    if (name === "" || email === "" || course === "") {

        alert("Please fill all fields");

        return;
    }

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailPattern.test(email)) {

        alert("Please enter a valid email address");

        return;
    }

    const emailExists = students.some(function(student) {
    return student.Email.toLowerCase() ===
           studentEmail.value.trim().toLowerCase() &&
           student.id !== editingStudentId;
    });

    if (emailExists) {
          alert("This email is already registered!");
          return;
     }
    if (editingStudentId !== null) {

        const student = students.find(function(s) {
            return s.id === editingStudentId;
        });

        if (!student) return;

        student.Name = name;
        student.Email = email;
        student.course = course;

        editingStudentId = null;

        addStudentBtn.textContent = "Add Student";

        alert("Student updated successfully!");

    }
    else {

        const newStudent = {

            id: students.length > 0
                ? Math.max(...students.map(s => s.id)) + 1
                : 1,

            Name: name,
            Email: email,
            course: course
        };

        students.push(newStudent);

        alert("Student added successfully!");

    }


    saveStudents();

    displaystudents();

    studentName.value = "";
    studentEmail.value = "";
    studentCourse.value = "";

});


// ==========================================
// 13. EDIT AND DELETE BUTTON EVENTS
// ==========================================

studentList.addEventListener("click", function(event) {

    const button = event.target;

    const id = Number(button.dataset.id);

    if (button.classList.contains("delete-btn")) {

        deleteStudent(id);

    }

    if (button.classList.contains("edit-btn")) {

        editStudent(id);

    }

});


// ==========================================
// 14. DELETE STUDENT
// ==========================================

function deleteStudent(id) {

    const confirmDelete = confirm("Are you sure you want to delete this student?");

    if (!confirmDelete) {
        return;
    }

    students = students.filter(function(student) {
        return student.id !== id;
    });

    if (editingStudentId === id) {

        editingStudentId = null;

        studentName.value = "";
        studentEmail.value = "";
        studentCourse.value = "";

        addStudentBtn.textContent = "Add Student";

    }

    saveStudents();

    displaystudents();

    alert("Student deleted successfully!");

}


// ==========================================
// 15. EDIT STUDENT
// ==========================================

function editStudent(id) {

    const student = students.find(function(student) {
        return student.id === id;
    });

    if (!student) return;

    studentName.value = student.Name;
    studentEmail.value = student.Email;
    studentCourse.value = student.course;

    editingStudentId = id;

    addStudentBtn.textContent = "Update Student";

}


// ==========================================
// 16. SEARCH STUDENTS
// ==========================================

const searchStudent = document.getElementById("search-student");

searchStudent.addEventListener("input", function() {
    applyFilters();
});

const clearSearch = document.getElementById("clear-search");

clearSearch.addEventListener("click", function() {

    searchStudent.value = "";

    applyFilters();

});


const clearFilters = document.getElementById("clear-filters");

clearFilters.addEventListener("click", function() {

    searchStudent.value = "";

    courseFilter.value = "";

    applyFilters();

});

// ==========================================
// 17. DISPLAY SEARCH RESULTS
// ==========================================

function displaySearchStudents(filteredStudents) {

    studentList.innerHTML = "";

    if (filteredStudents.length === 0) {

        studentList.innerHTML = `
            <tr>
                <td colspan="9">No students found.</td>
            </tr>
        `;

        return;
    }

    filteredStudents.forEach(function(student) {

        const row = document.createElement("tr");

        row.innerHTML = `
            <td>${student.id}</td>

            <td>${student.Name}</td>

            <td>${student.Email}</td>

            <td>${student.course}</td>

            <td>
                <button class="delete-btn" data-id="${student.id}">
                    Delete
                </button>

                <button class="edit-btn" data-id="${student.id}">
                    Edit
                </button>
            </td>

            <td>${student.attendance || "Not Marked"}</td>

            <td>${student.marks ?? "Not entered"}</td>

            <td>
                ${student.marks !== undefined && student.marks !== ""
                    ? student.marks + "%"
                    : "Not entered"}
            </td>

            <td>
                ${student.marks !== undefined && student.marks !== ""
                    ? getGrade(Number(student.marks))
                    : "Not entered"}
            </td>
        `;

        studentList.appendChild(row);

    });

}


// ==========================================
// 18. INITIAL DISPLAY
// ==========================================

displaystudents();





const exportStudents = document.getElementById("export-students");

exportStudents.addEventListener("click", function() {

    if (students.length === 0) {
        alert("No students available to export!");
        return;
    }

    const headers = ["ID", "Name", "Email", "Course", "Attendance", "Marks"];

    const rows = students.map(function(student) {
        return [
            student.id,
            student.Name,
            student.Email,
            student.course,
            student.attendance || "Not Marked",
            student.marks ?? "Not Entered"
        ];
    });

    const csvContent = [headers, ...rows]
        .map(row => row.join(","))
        .join("\n");

    const blob = new Blob([csvContent], {
        type: "text/csv"
    });

    const url = URL.createObjectURL(blob);

    const link = document.createElement("a");
    link.href = url;
    link.download = "students.csv";
    link.click();

    URL.revokeObjectURL(url);

});
