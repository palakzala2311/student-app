let students = [];

function addStudent() {
  let name = document.getElementById("name").value;

  if (name === "") return;

  students.push(name);
  document.getElementById("name").value = "";

  showStudents();
}

function showStudents() {
  let list = document.getElementById("list");
  list.innerHTML = "";

  students.forEach((s, index) => {
    list.innerHTML += `<li>${s} 
    <button onclick="deleteStudent(${index})">Delete</button>
    </li>`;
  });
}

function deleteStudent(index) {
  students.splice(index, 1);
  showStudents();
}