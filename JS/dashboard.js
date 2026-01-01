async function loadStudent() {
  try {
    const res = await fetch('/tota-educational-website-main/backend/student_auth/me.php');
    const data = await res.text();

    if (data.trim() === 'NOT_LOGGED_IN') {
      location.href = '/tota-educational-website-main/loginPage.html';
      return;
    }

    const student = JSON.parse(data);

    // ✅ الاسم (بدون كسر التنسيق)
    const nameEl = document.getElementById('studentName');
    if (nameEl && student.full_name) {
      nameEl.textContent = student.full_name;
    }

    // ✅ مؤقت: إلى أن نربط progress
    document.getElementById('arabicLessons').textContent = '0';
    document.getElementById('englishLessons').textContent = '0';

    document.getElementById('totalProgress').style.width = '0%';
    document.getElementById('arabicProgress').style.width = '0%';
    document.getElementById('englishProgress').style.width = '0%';

    document.getElementById('totalText').textContent = '0%';
    document.getElementById('arabicText').textContent = '0%';
    document.getElementById('englishText').textContent = '0%';

  } catch (e) {
    console.error(e);
  }
}

loadStudent();
fetch('/tota-educational-website-main/backend/progress/lesson_summary.php', {
  credentials:'include',
  cache:'no-store'
})
.then(r => r.text())
.then(t => {
  if (t.trim() === 'NOT_LOGGED_IN') {
    location.href='/tota-educational-website-main/loginPage.html';
    return;
  }
  const s = JSON.parse(t);

  document.getElementById('arabicLessons').textContent = s.done_arabic;
  document.getElementById('englishLessons').textContent = s.done_english;

  document.getElementById('arabicProgress').style.width = s.arabic_percent + '%';
  document.getElementById('englishProgress').style.width = s.english_percent + '%';
  document.getElementById('totalProgress').style.width = s.total_percent + '%';

  document.getElementById('arabicText').textContent = s.arabic_percent + '%';
  document.getElementById('englishText').textContent = s.english_percent + '%';
  document.getElementById('totalText').textContent = s.total_percent + '%';
})
.catch(console.error);

