let students = JSON.parse(localStorage.getItem("students")) || [] ;

const marksList = document.getElementById("marks-list");




// Passing marks
const PASS_MARK = 35;

// Get grade
function getGrade(marks) {

    if (marks >= 90) {
        return "A";
    } else if (marks >= 80) {
        return "B";
    } else if (marks >= 70) {
        return "C";
    } else if (marks >= 60) {
        return "D";
    } else {
        return "F";
    }
}

// Display students
function displayStudents(filteredStudents = students) {

    marksList.innerHTML = "";

    filteredStudents.forEach(function(student) {

        const marks = student.marks;

        const percentage = marks !== undefined ? marks : "Not entered";

        const grade = marks !== undefined ? getGrade(marks) : "Not entered";

        const result = marks === undefined
            ? "Not entered"
            : marks >= PASS_MARK ? "Pass" : "Fail";

        const row = document.createElement("tr");

        row.innerHTML = `
            <td>${student.id}</td>
            <td>${student.Name}</td>
            <td>${student.course}</td>

            <td>
                <input
                    type="number"
                    class="marks-input"
                    data-id="${student.id}"
                    value="${marks ?? ""}"
                    min="0"
                    max="100"
                    placeholder="Enter marks"
                >
            </td>

            <td class="percentage-${student.id}">
                ${percentage === "Not entered" ? percentage : percentage + "%"}
            </td>

            <td class="grade-${student.id}">
                ${grade}
            </td>

            <td class="result-${student.id}">
                ${result}
            </td>
        `;

        marksList.appendChild(row);

    });

}

// Initial display
displayStudents();


// Save marks when entered
marksList.addEventListener("input", function(event) {

    if (event.target.classList.contains("marks-input")) {

        const studentId = Number(event.target.dataset.id);

        const marksValue = event.target.value;

        if (marksValue === "") {
            return;
        }

        const marks = Number(marksValue);

        if (marks < 0 || marks > 100) {
            alert("Enter marks between 0 and 100");
            event.target.value = "";
            return;
        }

        const student = students.find(function(student) {
            return student.id === studentId;
        });

        if (student) {

            student.marks = marks;

            localStorage.setItem(
                "students",
                JSON.stringify(students)
            );

            document.querySelector(
                `.percentage-${studentId}`
            ).textContent = marks + "%";

            document.querySelector(
                `.grade-${studentId}`
            ).textContent = getGrade(marks);

            document.querySelector(
                `.result-${studentId}`
            ).textContent = marks >= PASS_MARK ? "Pass" : "Fail";

        }

    }

});








 // Search and filter
const searchStudent = document.getElementById("search-student");

const filterResult = document.getElementById("filter-result");

function applyFilters() {

    const searchValue = searchStudent.value.toLowerCase();

    const selectedResult = filterResult.value;

    const filteredStudents = students.filter(function(student) {

        const nameMatches = student.Name.toLowerCase().includes(searchValue);

        const result = student.marks === undefined
            ? "Not entered"
            : student.marks >= PASS_MARK ? "Pass" : "Fail";

        const resultMatches = selectedResult === "" || result === selectedResult;

        return nameMatches && resultMatches;

    });

    displayStudents(filteredStudents);

}

searchStudent.addEventListener("input", applyFilters);

filterResult.addEventListener("change", applyFilters);

