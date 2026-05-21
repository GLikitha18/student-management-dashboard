const studentName =
document.getElementById("student-name");

const studentCourse =
document.getElementById("student-course");

const studentId =
document.getElementById("student-id");

const addBtn =
document.getElementById("add-btn");

const studentList =
document.getElementById("student-list");

const searchInput =
document.getElementById("search-input");

let students = JSON.parse(
localStorage.getItem("students")) || [];

displayStudents();

addBtn.addEventListener("click", () => {

    const name = studentName.value.trim();

    const course = studentCourse.value.trim();

    const id = studentId.value.trim();

    if(
        name === "" ||
        course === "" ||
        id === ""
    ){

        alert("Please fill all fields");

        return;
    }

    const student = {

        name,
        course,
        id
    };

    students.push(student);

    saveToLocalStorage();

    displayStudents();

    clearInputs();
});

function displayStudents(filteredStudents = students){

    studentList.innerHTML = "";

    filteredStudents.forEach((student, index) => {

        const row = document.createElement("tr");

        row.innerHTML = `

            <td>${student.name}</td>

            <td>${student.course}</td>

            <td>${student.id}</td>

            <td>

                <button
                class="edit-btn"
                onclick="editStudent(${index})">

                Edit

                </button>

                <button
                class="delete-btn"
                onclick="deleteStudent(${index})">

                Delete

                </button>

            </td>

        `;

        studentList.appendChild(row);
    });
}

function deleteStudent(index){

    students.splice(index, 1);

    saveToLocalStorage();

    displayStudents();
}

function editStudent(index){

    studentName.value = students[index].name;

    studentCourse.value = students[index].course;

    studentId.value = students[index].id;

    students.splice(index, 1);

    saveToLocalStorage();

    displayStudents();
}

function clearInputs(){

    studentName.value = "";

    studentCourse.value = "";

    studentId.value = "";
}

function saveToLocalStorage(){

    localStorage.setItem(
        "students",
        JSON.stringify(students)
    );
}

searchInput.addEventListener("keyup", () => {

    const searchValue =
    searchInput.value.toLowerCase();

    const filteredStudents =
    students.filter(student =>

        student.name
        .toLowerCase()
        .includes(searchValue)
    );

    displayStudents(filteredStudents);
});