// // بيانات وهمية (لاحقًا تأتي من قاعدة بيانات)
// const dashboardData = {
//     students: 120,
//     lessons: 48,
//     totalHours: 860,
//     progressArabic: 65,
//     progressEnglish: 52
// };

// // تعبئة البطاقات
// document.getElementById("studentsCount").innerText = dashboardData.students;
// document.getElementById("lessonsCount").innerText = dashboardData.lessons;
// document.getElementById("hoursCount").innerText = dashboardData.totalHours;

// let avgProgress = (dashboardData.progressArabic + dashboardData.progressEnglish) / 2;
// document.getElementById("progressAvg").innerText = avgProgress + "%";

// // رسم تقدم اللغات
// new Chart(document.getElementById("languageChart"), {
//     type: "bar",
//     data: {
//         labels: ["العربية", "الإنجليزية"],
//         datasets: [{
//             label: "نسبة التقدم",
//             data: [dashboardData.progressArabic, dashboardData.progressEnglish],
//             backgroundColor: ["#8e24aa", "#3949ab"]
//         }]
//     }
// });

// // رسم ساعات التعلم
// new Chart(document.getElementById("hoursChart"), {
//     type: "line",
//     data: {
//         labels: ["السبت", "الأحد", "الاثنين", "الثلاثاء", "الأربعاء"],
//         datasets: [{
//             label: "ساعات التعلم",
//             data: [120, 150, 180, 200, 210],
//             borderColor: "#6a1b9a",
//             fill: false
//         }]
//     }
// });
document.getElementById("studentsCount").innerText = 0;
document.getElementById("arabicLessons").innerText = 0;
document.getElementById("englishLessons").innerText = 0;
document.getElementById("stories").innerText = 0;
document.getElementById("arabicGames").innerText = 0;
document.getElementById("englishGames").innerText = 0;
