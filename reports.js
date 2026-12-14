let students = JSON.parse(localStorage.getItem("students")) || [];

let attendanceData = JSON.parse(localStorage.getItem("attendance")) || {};

const reportsList = document.getElementById("reports-list");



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


function displayReports(filteredStudents = students) {
    reportsList.innerHTML = "";

    filteredStudents.forEach(function(student) {

        const marks = student.marks;

        const grade = marks !== undefined
            ? getGrade(marks)
            : "Not entered";

        const result = marks === undefined
            ? "Not entered"
            : marks >= 35 ? "Pass" : "Fail";

        const attendance = getAttendance(student.id);

        const row = document.createElement("tr");

        row.innerHTML = `
            <td>${student.id}</td>
            <td>${student.Name}</td>
            <td>${student.course}</td>
            <td>${marks !== undefined ? marks : "Not entered"}</td>
            <td>${grade}</td>
            <td>${result}</td>
            <td>${attendance.present} Present / ${attendance.absent} Absent</td>
            <td>${attendance.percentage}%</td>
        `;

        reportsList.appendChild(row);
    });
}

displayReports();



function getAttendance(studentId) {
    const dates = Object.keys(attendanceData);

    let present = 0;
    let absent = 0;

    dates.forEach(function(date) {
        const status = attendanceData[date][studentId];

        if (status === "Present") {
            present++;
        } else if (status === "Absent") {
            absent++;
        }
    });

    const total = present + absent;

    const percentage = total > 0
        ? ((present / total) * 100).toFixed(2)
        : 0;

    return {
        present: present,
        absent: absent,
        percentage: percentage
    };
}




const searchReport = document.getElementById("search-report");

searchReport.addEventListener("input", function() {

    const searchValue = searchReport.value.toLowerCase();

    const filteredStudents = students.filter(function(student) {

        return student.Name.toLowerCase().includes(searchValue);

    });

    displayReports(filteredStudents);

});




const downloadReport = document.getElementById("download-report");

downloadReport.addEventListener("click", function() {

    let csv = "Student ID,Student Name,Course,Marks,Grade,Result,Attendance,Attendance Percentage\n";

    students.forEach(function(student) {

        const marks = student.marks;
        const grade = marks !== undefined ? getGrade(marks) : "Not entered";

        const result = marks === undefined
            ? "Not entered"
            : marks >= 35 ? "Pass" : "Fail";

        const attendance = getAttendance(student.id);

        const attendanceText = attendance.present + " Present / " + attendance.absent + " Absent";

        csv += `${student.id},${student.Name},${student.course},${marks ?? "Not entered"},${grade},${result},${attendanceText},${attendance.percentage}%\n`;

    });

    const blob = new Blob([csv], { type: "text/csv" });

    const url = URL.createObjectURL(blob);

    const link = document.createElement("a");

    link.href = url;
    link.download = "student-reports.csv";

    link.click();

    URL.revokeObjectURL(url);

});