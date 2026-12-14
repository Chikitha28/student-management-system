let students = JSON.parse(localStorage.getItem("students")) || [];

const studentList = document.getElementById("student-list");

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

function displaystudents(){

    studentList.innerHTML = "";

    students.forEach(function(student){
       const row = document.createElement("tr");

       row.innerHTML = `
          <td>${student.id}</td>
          <td>${student.Name}</td>
          <td>${student.Email}</td>
          <td>${student.course}</td>
          <td><input type="number" class="student-marks" data-id="${student.id}" value="${student.marks ?? ""}" min="0" max="100" placeholder="Enter Marks"></td>
          <td class="percentage-${student.id}">  ${student.marks !== undefined ? student.marks + "%" : "Not entered"} </td>
          <td class="grade-${student.id}">
               ${student.marks !== undefined ? getGrade(student.marks) : "Not entered"}
           </td>
            <td>
           <select class="student-attendance" data-id="${student.id}">
              <option value="">Select Attendance</option>
               <option value="Present" ${student.attendance === "Present" ? "selected" : ""}>Present</option>
               <option value="Absent" ${student.attendance === "Absent" ? "selected" : ""}>Absent</option>
            </select>
            </td>
            <td>
                <button class="delete-btn" data-id="${student.id}">Delete</button>
                <button class="edit-btn" data-id="${student.id}">Edit</button>
             </td>
       `;
       studentList.appendChild(row);
    });
}

displaystudents();

const studentName = document.getElementById("student-name");
const studentEmail = document.getElementById("student-email");
const studentCourse = document.getElementById("student-course");

const addStudentBtn = document.getElementById("add-student-btn");

addStudentBtn.addEventListener("click",function(){

     const name = studentName.value;
     const email = studentEmail.value;
     const course = studentCourse.value;


     if(name === "" || email === "" || course === ""){
      alert("please fil all the fields");
      return;
     }

     const newId = students.length > 0
    ? Math.max(...students.map(student => student.id)) + 1
    : 1;

    const newStudent = {
      id : editingStudentId !== null ? editingStudentId : newId,
      Name : name,
      Email : email,
      course : course
    };
    
    if (editingStudentId !== null) {

    students = students.map(function(student) {

        if (student.id === editingStudentId) {
            return newStudent;
        }

        return student;
    });

} 
else {

    students.push(newStudent);

}
    
    localStorage.setItem("students",JSON.stringify(students));
    displaystudents();

    editingStudentId = null;
   addStudentBtn.textContent = "Add Student";


   studentName.value = "";
   studentEmail.value = "";
   studentCourse.value = "";

});



studentList.addEventListener("click",function(event){

   if(event.target.classList.contains("delete-btn")){

      const studentId = Number(event.target.dataset.id);

      const confirmDelete = confirm("Are you sure you want to delete this student?");

      if(!confirmDelete){
         return;
      }

      students = students.filter(function(student){
         return student.id !== studentId;
      });

      localStorage.setItem("students", JSON.stringify(students));

        displaystudents();

        alert("Student deleted successfully!");
   }

});



let editingStudentId = null;


studentList.addEventListener("click",function(event){

  if (event.target.classList.contains("edit-btn")) {

    const studentId = Number(event.target.dataset.id);

    const selectedStudent = students.find(function(student) {
        return student.id === studentId;
    });

    studentName.value = selectedStudent.Name;
    studentEmail.value = selectedStudent.Email;
    studentCourse.value = selectedStudent.course;

    editingStudentId = studentId;
    addStudentBtn.textContent = "Update Student";
}
});




const searchStudent = document.getElementById("search-student");

searchStudent.addEventListener("input", function() {

    const searchValue = searchStudent.value.toLowerCase();

    const filteredStudents = students.filter(function(student) {

        return student.Name.toLowerCase().includes(searchValue) ||
               student.Email.toLowerCase().includes(searchValue) ||
               student.course.toLowerCase().includes(searchValue);

    });

    displaySearchStudents(filteredStudents);

});


function displaySearchStudents(filteredStudents) {

    studentList.innerHTML = "";

    filteredStudents.forEach(function(student) {

        const row = document.createElement("tr");

        row.innerHTML = `
            <td>${student.id}</td>
            <td>${student.Name}</td>
            <td>${student.Email}</td>
            <td>${student.course}</td>
            <td>
                <button class="delete-btn" data-id="${student.id}">Delete</button>
                <button class="edit-btn" data-id="${student.id}">Edit</button>
            </td>
        `;

        studentList.appendChild(row);

    });
}




studentList.addEventListener("input", function(event) {

    if (event.target.classList.contains("student-marks")) {

        const studentId = Number(event.target.dataset.id);

        const marks = Number(event.target.value);

        if (event.target.value === "") {
            return;
        }

        if (marks < 0 || marks > 100) {
            alert("Please enter marks between 0 and 100");
            event.target.value = "";
            return;
        }

        const student = students.find(function(student) {
            return student.id === studentId;
        });

        if (student) {

            student.marks = marks;

            localStorage.setItem("students", JSON.stringify(students));

            const percentageCell = document.querySelector(
                `.percentage-${studentId}`
            );

            const gradeCell = document.querySelector(
                `.grade-${studentId}`
            );

            percentageCell.textContent = marks + "%";

            gradeCell.textContent = getGrade(marks);
        }
    }

});



studentList.addEventListener("change", function(event) {

    if (event.target.classList.contains("student-attendance")) {

        const studentId = Number(event.target.dataset.id);

        const attendance = event.target.value;

        const selectedStudent = students.find(function(student) {
            return student.id === studentId;
        });

        if (selectedStudent) {

            selectedStudent.attendance = attendance;

            localStorage.setItem("students", JSON.stringify(students));

            alert("Attendance updated successfully!");
        }
    }

});


// logout code






