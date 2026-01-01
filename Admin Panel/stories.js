let stories = JSON.parse(localStorage.getItem("stories")) || [];
let editIndex = null;

const tableBody = document.getElementById("storiesTable");

const nameInput = document.getElementById("lessonName");
const linkInput = document.getElementById("lessonLink");
const fileInput = document.getElementById("lessonFile");

const saveBtn = document.getElementById("saveBtn");
const cancelBtn = document.getElementById("cancelBtn");

/* =========================
   عرض القصص في الجدول
========================= */
function renderStories() {
  tableBody.innerHTML = "";

  stories.forEach((story, index) => {
    tableBody.innerHTML += `
      <tr>
        <td>${story.name}</td>

        <td>
          ${
            story.link
              ? `<a href="${story.link}" target="_blank">${story.link}</a>`
              : story.video
                ? story.video
                : "-"
          }
        </td>

        <td>
          <button onclick="editStory(${index})">✏️</button>
        </td>

        <td>
          <button onclick="deleteStory(${index})">🗑️</button>
        </td>
      </tr>
    `;
  });
}

/* =========================
   حفظ (إضافة / تعديل)
========================= */
saveBtn.onclick = () => {
  if (!nameInput.value) {
    alert("يرجى إدخال اسم الدرس");
    return;
  }

  let videoName = "";
  if (fileInput.files.length > 0) {
    videoName = fileInput.files[0].name;
  }

  const storyData = {
    name: nameInput.value,
    link: linkInput.value,
    video: videoName
  };

  if (editIndex === null) {
    stories.push(storyData);
  } else {
    stories[editIndex] = storyData;
    editIndex = null;
  }

  localStorage.setItem("stories", JSON.stringify(stories));
  renderStories();
  clearForm();
};

/* =========================
   تعديل
========================= */
function editStory(index) {
  const story = stories[index];

  nameInput.value = story.name;
  linkInput.value = story.link || "";
  fileInput.value = "";

  editIndex = index;
}

/* =========================
   حذف
========================= */
function deleteStory(index) {
  if (confirm("هل أنت متأكدة من الحذف؟")) {
    stories.splice(index, 1);
    localStorage.setItem("stories", JSON.stringify(stories));
    renderStories();
  }
}

/* =========================
   تفريغ الحقول
========================= */
function clearForm() {
  nameInput.value = "";
  linkInput.value = "";
  fileInput.value = "";
}

/* =========================
   إلغاء
========================= */
cancelBtn.onclick = () => {
  clearForm();
  editIndex = null;
};

renderStories();
