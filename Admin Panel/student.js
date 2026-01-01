let students = JSON.parse(localStorage.getItem("students")) || [];
let editIndex = null;

const tableBody = document.getElementById("studentsTable");

const nameInput = document.getElementById("name");
const ageInput = document.getElementById("age");
const emailInput = document.getElementById("email");
const passwordInput = document.getElementById("password");

const saveBtn = document.getElementById("saveBtn");
const cancelBtn = document.getElementById("cancelBtn");
let addStudent =document.querySelector(".add-btn")

addStudent.onclick=()=>{
  nameInput.style.outline="auto"
}
/* =========================
   عرض الطلاب في الجدول
========================= */
function renderStudents() {
  tableBody.innerHTML = "";

  students.forEach((student, index) => {
    tableBody.innerHTML += `
      <tr>
        <td>${student.name}</td>
        <td>${student.age}</td>
        <td>${student.email}</td>
        <td>${student.password}</td>
        <td>
          <button onclick="editStudent(${index})">✏️</button>
        </td>
        <td>
          <button onclick="deleteStudent(${index})">🗑️</button>
        </td>
      </tr>
    `;
  });
}

/* =========================
   حفظ في LocalStorage
========================= */
function saveToLocalStorage() {
  localStorage.setItem("students", JSON.stringify(students));
}

/* =========================
   إضافة / تعديل طالب
========================= */
saveBtn.onclick = () => {
  const studentData = {
    name: nameInput.value,
    age: ageInput.value,
    email: emailInput.value,
    password: passwordInput.value
  };

  if (!studentData.name || !studentData.age || !studentData.email || !studentData.password) {
    alert("يرجى تعبئة جميع الحقول");
    return;
  }

  if (editIndex === null) {
    // إضافة طالب
    students.push(studentData);
  } else {
    // تعديل طالب
    students[editIndex] = studentData;
    editIndex = null;
  }

  saveToLocalStorage();
  renderStudents();
  clearInputs();
};

/* =========================
   تعديل طالب
========================= */
function editStudent(index) {
  const student = students[index];

  nameInput.value = student.name;
  ageInput.value = student.age;
  emailInput.value = student.email;
  passwordInput.value = student.password;

  editIndex = index;
}

/* =========================
   حذف طالب
========================= */
function deleteStudent(index) {
  if (confirm("هل أنت متأكد من حذف الطالب؟")) {
    students.splice(index, 1);
    saveToLocalStorage();
    renderStudents();
  }
}

/* =========================
   تفريغ الحقول
========================= */
function clearInputs() {
  nameInput.value = "";
  ageInput.value = "";
  emailInput.value = "";
  passwordInput.value = "";
}

/* =========================
   زر الإلغاء
========================= */
cancelBtn.onclick = () => {
  clearInputs();
  editIndex = null;
};

/* =========================
   تحميل البيانات عند فتح الصفحة
========================= */
renderStudents();
