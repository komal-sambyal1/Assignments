// Array to store student objects
let students = [];

function addStudent() {
    let name = document.getElementById("name").value;
    let m1 = parseFloat(document.getElementById("marks1").value);
    let m2 = parseFloat(document.getElementById("marks2").value);
    let m3 = parseFloat(document.getElementById("marks3").value);

    if (name === "" || isNaN(m1) || isNaN(m2) || isNaN(m3)) {
        alert("Please enter all fields correctly!");
        return;
    }

    // Create student object
    let student = {
        name: name,
        marks: [m1, m2, m3],
        average: ((m1 + m2 + m3) / 3).toFixed(2)
    };

    // Add to array
    students.push(student);

    displayStudents();

    // Clear inputs
    document.getElementById("name").value = "";
    document.getElementById("marks1").value = "";
    document.getElementById("marks2").value = "";
    document.getElementById("marks3").value = "";
}

function displayStudents() {
    let list = document.getElementById("studentList");
    list.innerHTML = "";

    students.forEach((s, index) => {
        let li = document.createElement("li");
        li.innerText = `${index + 1}. ${s.name} - Avg: ${s.average}`;
        list.appendChild(li);
    });
}