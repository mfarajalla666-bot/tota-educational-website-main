let lessons = [];
let editId = null;

const table = document.getElementById("lessonsTable");

const nameInput = document.getElementById("lessonName");
const levelInput = document.getElementById("lessonLevel");
const linkInput = document.getElementById("lessonLink");
const videoInput = document.getElementById("lessonVideo");

const saveBtn = document.getElementById("saveBtn");
const cancelBtn = document.getElementById("cancelBtn");
const addNewLesson = document.querySelector("#addNewLesson");

addNewLesson.onclick = () => {
  nameInput.style.outline = "auto";
};

// ✅ تأكيد واضح أننا على الإنجليزية
const API_BASE = "/tota-educational-website-main/backend/lessons/english";
console.log("[ENGLISH] JS LOADED. API_BASE =", API_BASE);

// 🔎 Debug صغير يظهر في الصفحة (احذفه لاحقًا إن أردت)
(function showDebugBadge() {
  const badge = document.createElement("div");
  badge.textContent = "ENGLISH PANEL ✅";
  badge.style.cssText =
    "position:fixed;bottom:10px;left:10px;background:#000;color:#fff;padding:6px 10px;font-size:12px;opacity:.7;z-index:99999;border-radius:6px;";
  document.body.appendChild(badge);
})();

async function loadLessons() {
  try {
    const res = await fetch(`${API_BASE}/get.php`, { cache: "no-store" });
    const text = await res.text();

    // لو السيرفر رجع NOT_LOGGED_IN أو HTML خطأ بدل JSON
    if (text.trim() === "NOT_LOGGED_IN") {
      window.location.href = "/tota-educational-website-main/loginPage.html";
      return;
    }

    let data;
    try {
      data = JSON.parse(text);
    } catch {
      console.error("GET returned non-JSON:", text);
      alert("خطأ: السيرفر لم يرجع JSON. افتح Console.");
      return;
    }

    lessons = Array.isArray(data) ? data : [];
    renderLessons();
  } catch (e) {
    console.error(e);
    alert("تعذر جلب الدروس من السيرفر");
  }
}

function renderLessons() {
  table.innerHTML = "";

  lessons.forEach((lesson) => {
    const videoCell = lesson.link
      ? `<a href="${escapeHtml(lesson.link)}" target="_blank">${escapeHtml(lesson.link)}</a>`
      : lesson.video_path
        ? `<a href="/tota-educational-website-main/backend/${escapeHtml(lesson.video_path)}" target="_blank">🎥 فيديو مرفوع</a>`
        : "-";

    table.innerHTML += `
      <tr data-id="${lesson.id}">
        <td>${escapeHtml(lesson.name)}</td>
        <td>${escapeHtml(lesson.level)}</td>
        <td>${videoCell}</td>
        <td><button class="edit-btn">✏️</button></td>
        <td><button class="delete-btn">🗑️</button></td>
      </tr>
    `;
  });
}

function escapeHtml(str) {
  if (str == null) return "";
  return String(str)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#039;");
}

function logFormData(fd) {
  console.log("---- SENDING FORM DATA ----");
  for (const [k, v] of fd.entries()) {
    if (v instanceof File) {
      console.log(k, `[File] name=${v.name} size=${v.size}`);
    } else {
      console.log(k, v);
    }
  }
  console.log("---------------------------");
}

saveBtn.onclick = async () => {
  const name = nameInput.value.trim();
  const level = levelInput.value.trim();
  const link = linkInput.value.trim();

  if (!name || !level) {
    alert("يرجى تعبئة اسم الدرس والمستوى");
    return;
  }

  const fd = new FormData();
  fd.append("name", name);
  fd.append("level", level);
  fd.append("link", link);

  if (videoInput.files && videoInput.files.length > 0) {
    fd.append("video", videoInput.files[0]);
  }

  try {
    let url = `${API_BASE}/add.php`;

    if (editId !== null) {
      url = `${API_BASE}/update.php`;
      fd.append("id", String(editId));
    }

    console.log("[ENGLISH] POST URL:", url);
    logFormData(fd);

    const res = await fetch(url, { method: "POST", body: fd });
    const text = (await res.text());
    console.log("[ENGLISH] SERVER RESPONSE:", text);

    const reply = text.trim();

    if (reply === "NOT_LOGGED_IN") {
      window.location.href = "/tota-educational-website-main/loginPage.html";
      return;
    }

    if (reply !== "SUCCESS") {
      alert("السيرفر رجّع: " + reply + "\nافتح Console للتفاصيل.");
      return;
    }

    clearForm();
    editId = null;
    await loadLessons();
  } catch (e) {
    console.error(e);
    alert("تعذر حفظ الدرس");
  }
};

table.addEventListener("click", async (e) => {
  const tr = e.target.closest("tr");
  if (!tr) return;

  const id = Number(tr.getAttribute("data-id"));
  if (!id) return;

  if (e.target.classList.contains("edit-btn")) {
    const lesson = lessons.find((x) => Number(x.id) === id);
    if (!lesson) return;

    nameInput.value = lesson.name || "";
    levelInput.value = lesson.level || "";
    linkInput.value = lesson.link || "";
    videoInput.value = "";
    editId = id;
    return;
  }

  if (e.target.classList.contains("delete-btn")) {
    if (!confirm("هل تريد حذف الدرس؟")) return;

    const fd = new FormData();
    fd.append("id", String(id));

    try {
      const url = `${API_BASE}/delete.php`;
      console.log("[ENGLISH] DELETE URL:", url);
      logFormData(fd);

      const res = await fetch(url, { method: "POST", body: fd });
      const text = await res.text();
      console.log("[ENGLISH] DELETE RESPONSE:", text);

      const reply = text.trim();

      if (reply === "NOT_LOGGED_IN") {
        window.location.href = "/tota-educational-website-main/loginPage.html";
        return;
      }

      if (reply !== "SUCCESS") {
        alert("السيرفر رجّع: " + reply + "\nافتح Console للتفاصيل.");
        return;
      }

      await loadLessons();
    } catch (e) {
      console.error(e);
      alert("تعذر حذف الدرس");
    }
  }
});

function clearForm() {
  nameInput.value = "";
  levelInput.value = "";
  linkInput.value = "";
  videoInput.value = "";
}

cancelBtn.onclick = () => {
  clearForm();
  editId = null;
};

loadLessons();
