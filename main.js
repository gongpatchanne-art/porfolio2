// scroll button
function scrollToProjects() {
  document.getElementById("projects").scrollIntoView();
}

// GPA calculator
let courses = [];

function addCourse() {

  let course = document.getElementById("course").value;
  let marks = document.getElementById("marks").value;

  if(course === "" || marks === "") {
    alert("Enter course and marks");
    return;
  }

  courses.push(Number(marks));

  let li = document.createElement("li");
  li.textContent = course + " - " + marks;
  document.getElementById("course-list").appendChild(li);

}

function calculateGPA() {

  let total = 0;

  courses.forEach(mark => {

    if(mark >= 80) total += 4;
    else if(mark >= 70) total += 3;
    else if(mark >= 60) total += 2;
    else if(mark >= 50) total += 1;
    else total += 0;

  });

  let gpa = total / courses.length;

  document.getElementById("result").innerText =
    "GPA: " + gpa.toFixed(2);
}

// form validation
function validateForm() {

  let name = document.getElementById("name").value;
  let email = document.getElementById("email").value;

  if(name === "" || email === "") {

    alert("Fill all fields");
    return false;

  }

  alert("Message sent!");
  return true;
}

// dynamic year
document.getElementById("year").innerText =
new Date().getFullYear();