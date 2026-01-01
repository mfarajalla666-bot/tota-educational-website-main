let lessons = [];
let editId = null;

const table = document.getElementById("lessonsTable");
const nameInput = document.getElementById("lessonName");
const levelInput = document.getElementById("lessonLevel");
const linkInput = document.getElementById("lessonLink");
const videoInput = document.getElementById("lessonVideo");
const saveBtn = document.getElementById("saveBtn");
const cancelBtn = document.getElementById("cancelBtn");

const API_BASE = "/tota-educational-website-main/backend/lessons/arabic";
console.log("[ARABIC] JS LOADED. API_BASE =", API_BASE);

async function loadLessons() {
  const res = await fetch(`${API_BASE}/get.php`, { cache: "no-store" });
  const text = await res.text();
  if (text.trim() === "NOT_LOGGED_IN") {
    window.location.href = "/tota-educational-website-main/loginPage.html";
    return;
  }
  lessons = JSON.parse(text);
  renderLessons();
}

function renderLessons() {
  table.innerHTML = "";
  lessons.forEach(l => {
    table.innerHTML += `
      <tr data-id="${l.id}">
        <td>${l.name}</td>
        <td>${l.level}</td>
        <td>${l.link ? `<a href="${l.link}" target="_blank">${l.link}</a>` : "-"}</td>
        <td><button class="edit">✏️</button></td>
        <td><button class="del">🗑️</button></td>
      </tr>`;
  });
}

saveBtn.onclick = async () => {
  if (!nameInput.value || !levelInput.value) {
    alert("املأ الاسم والمستوى");
    return;
  }
  const fd = new FormData();
  fd.append("name", nameInput.value);
  fd.append("level", levelInput.value);
  fd.append("link", linkInput.value || "");
  if (videoInput.files[0]) fd.append("video", videoInput.files[0]);

  let url = `${API_BASE}/add.php`;
  if (editId) { url = `${API_BASE}/update.php`; fd.append("id", editId); }

  console.log("[ARABIC] POST URL:", url);
  const r = await fetch(url, { method: "POST", body: fd });
  const t = (await r.text()).trim();
  console.log("[ARABIC] SERVER:", t);

  if (t !== "SUCCESS") { alert(t); return; }
  editId = null;
  clearForm();
  loadLessons();
};

table.onclick = async (e) => {
  const tr = e.target.closest("tr"); if (!tr) return;
  const id = tr.dataset.id;
  if (e.target.classList.contains("edit")) {
    const l = lessons.find(x => x.id == id);
    nameInput.value = l.name; levelInput.value = l.level; linkInput.value = l.link || "";
    editId = id;
  }
  if (e.target.classList.contains("del")) {
    if (!confirm("حذف؟")) return;
    const fd = new FormData(); fd.append("id", id);
    const r = await fetch(`${API_BASE}/delete.php`, { method: "POST", body: fd });
    if ((await r.text()).trim() === "SUCCESS") loadLessons();
  }
};

function clearForm(){ nameInput.value=""; levelInput.value=""; linkInput.value=""; videoInput.value=""; }
cancelBtn.onclick = () => { clearForm(); editId=null; };

loadLessons();
