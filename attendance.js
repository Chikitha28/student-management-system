
let students = JSON.parse(localStorage.getItem("students")) || [];

let attendanceData = JSON.parse(localStorage.getItem("attendance")) || {};

const attendanceDate = document.getElementById("attendance-date");

attendanceDate.value = new Date().toISOString().split("T")[0];

const attendanceList = document.getElementById("attendance-list");

// Display students
function displayStudents(filteredStudents = students) {

    attendanceList.innerHTML = "";

    const selectedDate = attendanceDate.value;

    filteredStudents.forEach(function(student) {

        const row = document.createElement("tr");

        row.innerHTML = `
            <td>${student.id}</td>
            <td>${student.Name}</td>
            <td>${student.course}</td>

            <td class="status">
                ${attendanceData[selectedDate]?.[student.id] || "Not Marked"}
            </td>

            <td>
                <button class="attendance-btn"
                    data-id="${student.id}"
                    data-status="Present">
                    Present
                </button>

                <button class="attendance-btn"
                    data-id="${student.id}"
                    data-status="Absent">
                    Absent
                </button>
            </td>
        `;

        attendanceList.appendChild(row);

    });
}

// Initial display
displayStudents();

// Search students
const searchStudent = document.getElementById("search-student");

searchStudent.addEventListener("input", function() {

    const searchValue = searchStudent.value.toLowerCase();

    const filteredStudents = students.filter(function(student) {

        return student.Name.toLowerCase().includes(searchValue) ||
               student.course.toLowerCase().includes(searchValue);

    });

    displayStudents(filteredStudents);

});

// Mark Present or Absent
attendanceList.addEventListener("click", function(event) {

    if (event.target.classList.contains("attendance-btn")) {

        const studentId = Number(event.target.dataset.id);

        const status = event.target.dataset.status;

        const selectedDate = attendanceDate.value;

        if (!attendanceData[selectedDate]) {
            attendanceData[selectedDate] = {};
        }

        attendanceData[selectedDate][studentId] = status;

        localStorage.setItem(
            "attendance",
            JSON.stringify(attendanceData)
        );

        const studentRow = event.target.closest("tr");

        studentRow.querySelector(".status").textContent = status;

    }

});

// Change attendance date
attendanceDate.addEventListener("change", function() {

    const searchValue = searchStudent.value.toLowerCase();

    const filteredStudents = students.filter(function(student) {

        return student.Name.toLowerCase().includes(searchValue) ||
               student.course.toLowerCase().includes(searchValue);

    });

    displayStudents(filteredStudents);

});
