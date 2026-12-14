let courses = JSON.parse(localStorage.getItem("courses"))||[];

const courseList = document.getElementById("course-list");

const courseName = document.getElementById("course-name");
const courseDuration = document.getElementById("course-duration");
const courseFee = document.getElementById("course-fee");

const addCourseBtn = document.getElementById("add-course-btn");


function displaycourses(){
   
     courseList.innerHTML = "";

     courses.forEach(function(course){
        const row = document.createElement("tr");

        row.innerHTML = `
        <td>${course.id}</td>
        <td>${course.name}</td>
        <td>${course.duration}</td>
        <td>${course.fee}</td>
        <td>
           <button class="edit-btn" data-id="${course.id}">Edit</button>
            <button class="delete-btn" data-id="${course.id}">Delete</button>
        </td>
        `;
 
              courseList.appendChild(row);
          
     });
}

displaycourses();


addCourseBtn.addEventListener("click",function(){

    const name= courseName.value.trim();
    const duration= courseDuration.value.trim();
    const  fee= courseFee.value.trim();

    if(name === "" || duration === "" || fee === ""){
        alert("please fill all the fields");
        return;
    }

    const newId = courses.length > 0
        ? Math.max(...courses.map(course => course.id)) + 1
        :1;

        const newcourse = {
            id :  editingCourseId !== null ? editingCourseId : newId,
            name : name,
            duration : duration,
            fee : fee
        };

           if (editingCourseId !== null) {

        courses = courses.map(function(course) {
            if (course.id === editingCourseId) {
                return newcourse;
            }
            return course;
        });

    } else {

        courses.push(newcourse);

    }

        localStorage.setItem("courses", JSON.stringify(courses));

        displaycourses();

        courseName.value = "";
        courseDuration.value = "";
        courseFee.value = "";


    editingCourseId = null;

    addCourseBtn.textContent = "Add Course";
});

courseList.addEventListener("click" ,function(event){

    if(event.target.classList.contains("delete-btn")){
        const courseId = Number(event.target.dataset.id);

        const confirmDelete = confirm("Are you sure you want to delete");

         if(!confirmDelete){
            return;
         }

         courses = courses.filter(function(course){
            return course.id !== courseId;
         });

         localStorage.setItem("courses", JSON.stringify(courses));

         displaycourses();
         alert("course deleted successfully")

    }
});

let editingCourseId = null;

courseList.addEventListener("click" , function(event){

    if(event.target.classList.contains("edit-btn")){
        const courseId = Number(event.target.dataset.id);

      const   selectedCourse = courses.find(function(course){
          return course.id === courseId;
      });


      courseName.value = selectedCourse.name;
      courseDuration.value = selectedCourse.duration;
       courseFee.value = selectedCourse.fee;

       editingCourseId = courseId;

          addCourseBtn.textContent = "Update Course";

    }
     
});


const searchCourse = document.getElementById("search-course");

searchCourse.addEventListener("input" ,function(){

    const searchValue = searchCourse.value.toLowerCase();

    const filteredCourses = courses.filter(function(course){

        return course.name.toLowerCase().includes(searchValue) ||
               course.duration.toLowerCase().includes(searchValue) ||
               course.fee.toLowerCase().includes(searchValue);

    });

  displaysearchcourses(filteredCourses);

});

function displaysearchcourses(filteredCourses){

    courseList.innerHTML = "";

    filteredCourses.forEach(function(course) {
        const row = document.createElement("tr");

        row.innerHTML = `
        <td>${course.id}</td>
        <td>${course.name}</td>
        <td>${course.duration}</td>
        <td>${course.fee}</td>
       
         <td>
                <button class="edit-btn" data-id="${course.id}">Edit</button>
                <button class="delete-btn" data-id="${course.id}">Delete</button>
            </td>
        `;

         courseList.appendChild(row);
    });
}