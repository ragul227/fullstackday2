const form = document.getElementById("registrationForm");
const table = document.querySelector("#studentTable tbody");

form.addEventListener("submit", function(e){

    e.preventDefault();

    const name = document.getElementById("name").value;
    const email = document.getElementById("email").value;
    const department = document.getElementById("department").value;
    const course = document.getElementById("course").value;
    const semester = document.getElementById("semester").value;

    if(name=="" || email=="" || department=="" || course=="" || semester=="")
    {
        alert("Please fill all fields");
        return;
    }

    let row = table.insertRow();

    row.insertCell(0).innerHTML = name;
    row.insertCell(1).innerHTML = email;
    row.insertCell(2).innerHTML = department;
    row.insertCell(3).innerHTML = course;
    row.insertCell(4).innerHTML = semester;

    alert("Course Registered Successfully!");

    form.reset();

});