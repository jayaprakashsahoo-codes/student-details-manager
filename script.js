const form = document.getElementById("Student");
let student = [];
let editingId = null;

const createCell = (value) => {
  const cell = document.createElement("td");
  cell.textContent = value;
  return cell;
};
const imageCell = (image) => {
  const cell = document.createElement("td");
  const img = document.createElement("img");
  if (image) {
    img.src = image;
  } else {
    img.alt = "No image";
  }
  img.alt = "profile Image";
  img.height = 60;
  img.width = 60;
  cell.appendChild(img);
  return cell;
};

const editForm = (id) => {
  const studentToEdit = student.find((stu) => stu.id === id);

  if (!studentToEdit) return;

  document.getElementById("name").value = studentToEdit.name;
  document.getElementById("mail").value = studentToEdit.email;
  document.getElementById("password").value = studentToEdit.password;
  document.getElementById("age").value = studentToEdit.age;
  document.getElementById("phone-num").value = studentToEdit.phone;
  document.getElementById("dob").value = studentToEdit.dob;
  document.getElementById("isAdmissionDone").checked =
    studentToEdit.isAdmissionDone;

  const genderRadio = document.querySelector(
    `input[name="gender"][value="${studentToEdit.gender}"]`,
  );

  if (genderRadio) {
    genderRadio.checked = true;
  }

  editingId = id;
};

const addNewStudents = (newStudent) => {
  const table = document.getElementById("studentTableBody");
  const row = document.createElement("tr");
  row.dataset.id = newStudent.id;

  const actionCell = document.createElement("td");

  // edit btn
  const editbtn = document.createElement("button");
  editbtn.className = "edit";
  editbtn.textContent = "Edit";
  // dlt btn
  const deletebtn = document.createElement("button");
  deletebtn.className = "delete";
  deletebtn.textContent = "delete";

  actionCell.append(editbtn, deletebtn);

  deletebtn.addEventListener("click", () => {
    student = student.filter(
      (otherStudent) => otherStudent.id !== newStudent.id,
    );
    localStorage.setItem("student", JSON.stringify(student));
    row.remove();
    console.log("dlt", newStudent);
  });
  editbtn.addEventListener("click", () => {
    editForm(newStudent.id);
    console.log("edit", newStudent);
  });

  row.append(
    imageCell(newStudent.image),
    createCell(newStudent.name),
    createCell(newStudent.email),
    createCell(newStudent.password),
    createCell(newStudent.age),
    createCell(newStudent.phone),
    createCell(newStudent.gender),
    createCell(newStudent.dob),
    createCell(newStudent.isAdmissionDone ? "Yes" : "No"),
    actionCell,
  );

  table.appendChild(row);
};

const showExistedTable = () => {
  const savedData = JSON.parse(localStorage.getItem("student")) || [];
  student = savedData;
  student.forEach((stuObj) => {
    addNewStudents(stuObj);
  });
};
showExistedTable();

form.addEventListener("submit", (e) => {
  e.preventDefault();

  const imageFile = document.getElementById("img").files[0];
  const saveStudent=(image)=>{

    const name = document.getElementById("name").value;
    const email = document.getElementById("mail").value;
    const dob = document.getElementById("dob").value;
    const password = document.getElementById("password").value;
    const age = document.getElementById("age").value;
    const number = document.getElementById("phone-num").value;
    const selectedGender = document.querySelector(
      'input[name="gender"]:checked',
    );
    const gender = selectedGender ? selectedGender.value : "Not selected";
    const isAdmissionDone = document.getElementById("isAdmissionDone").checked;

    if (editingId !== null) {
      const studentIndex = student.findIndex((stu) => stu.id === editingId);
      if (studentIndex === -1) {
    console.log("Student not found");
    return;
  }

  const oldImage = student[studentIndex].image;

  const finalImage = image || oldImage || null;
      student[studentIndex] = {
        id: editingId,
        image: finalImage,
        name: name,
        email: email,
        phone: number,
        dob: dob,
        password: password,
        age: age,
        gender: gender,
        isAdmissionDone: isAdmissionDone,
      };
      const row = document.querySelector(`tr[data-id="${editingId}"]`);
      // Update image
      const oldImageCell = row.children[0];
       const newImageCell = imageCell(
        image || oldImage || null
      );

      row.replaceChild(newImageCell, oldImageCell);

      row.children[1].textContent = name;
      row.children[2].textContent = email;
      row.children[3].textContent = password;
      row.children[4].textContent = age;
      row.children[5].textContent = number;
      row.children[6].textContent = gender;
      row.children[7].textContent = dob;
      row.children[8].textContent = isAdmissionDone ? "Yes" : "No";

      editingId = null;
    } else {
      const newStudent = {
        id: Date.now(),
        image: image,
        name: name,
        email: email,
        phone: number,
        dob: dob,
        password: password,
        age: age,
        gender: gender,
        isAdmissionDone: isAdmissionDone,
      };

      student.push(newStudent);

      addNewStudents(newStudent);
    }

    localStorage.setItem("student", JSON.stringify(student));

    form.reset();
  };

   // If user selected an image
  if (imageFile) {
    const reader = new FileReader();

    reader.onload = () => {
      saveStudent(reader.result);
    };

    reader.readAsDataURL(imageFile);
  } else {
    // No image selected
    saveStudent(null);
  }
});

const displayStudents = (studentsToDisplay) => {
  const table = document.getElementById("studentTableBody");

  // Remove only student rows
  table.querySelectorAll("tr[data-id]").forEach((row) => row.remove());

  studentsToDisplay.forEach((stuObj) => {
    addNewStudents(stuObj);
  });
};
const filterStudents = () => {
  const genderFilterVal = document.getElementById("genderFilter").value;
  const ageFilterVal = document.getElementById("ageFilter").value;
  const admissionFilterVal = document.getElementById("admissionFilter").value;

  const filteredStudents = student.filter((stud) => {
    const genderMatch =
      genderFilterVal === "all" || stud.gender === genderFilterVal;
    const ageMatch =
      ageFilterVal === "all" ||
      (ageFilterVal === "adult" && Number(stud.age) >= 18) ||
      (ageFilterVal === "teen" && Number(stud.age) < 18);
    const admissionMatch =
      admissionFilterVal === "all" ||
      (admissionFilterVal === "admissionDone" &&
        stud.isAdmissionDone === true) ||
      (admissionFilterVal === "admissionNoteDone" &&
        stud.isAdmissionDone === false);
    return genderMatch && ageMatch && admissionMatch;
  });
  displayStudents(filteredStudents);
  console.log("filter");
};

const filterbtn = document.getElementById("filterbtn");
filterbtn.addEventListener("click", () => filterStudents());

// const imagePreview =
//   document.getElementById("imagePreview");

// imageInput.addEventListener(
//   "change",
//   () => {

//     const file =
//       imageInput.files[0];

//     if (!file) return;

//     const reader =
//       new FileReader();

//     reader.onload = () => {

//       imagePreview.src =
//         reader.result;

//     };

//     reader.readAsDataURL(file);

//   }
// );
