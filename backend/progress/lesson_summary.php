<?php
require "../config/db.php";
session_start();

$student_id = $_SESSION['student_id'] ?? 0;
if(!$student_id){ echo "NOT_LOGGED_IN"; exit; }

$total_ar = (int)($conn->query("SELECT COUNT(*) c FROM arabic_lessons")->fetch_assoc()['c'] ?? 0);
$total_en = (int)($conn->query("SELECT COUNT(*) c FROM english_lessons")->fetch_assoc()['c'] ?? 0);

$stmt = $conn->prepare("SELECT lesson_type, COUNT(*) done
                        FROM student_lesson_progress
                        WHERE student_id=? AND status='completed'
                        GROUP BY lesson_type");
$stmt->bind_param("i", $student_id);
$stmt->execute();
$rows = $stmt->get_result();

$done_ar = 0; $done_en = 0;
while($r = $rows->fetch_assoc()){
  if($r['lesson_type'] === 'arabic') $done_ar = (int)$r['done'];
  if($r['lesson_type'] === 'english') $done_en = (int)$r['done'];
}

$ar_percent = $total_ar ? round(($done_ar/$total_ar)*100) : 0;
$en_percent = $total_en ? round(($done_en/$total_en)*100) : 0;
$total_all = $total_ar + $total_en;
$done_all = $done_ar + $done_en;
$total_percent = $total_all ? round(($done_all/$total_all)*100) : 0;

header('Content-Type: application/json; charset=utf-8');
echo json_encode([
  "done_arabic" => $done_ar,
  "done_english" => $done_en,
  "arabic_percent" => $ar_percent,
  "english_percent" => $en_percent,
  "total_percent" => $total_percent
]);
