<?php
require "../auth/require_student.php";
require "../config/db.php";

$student_id = (int)$_SESSION['student_id'];
$lang = $_POST['lang'] ?? '';
$lesson_id = (int)($_POST['lesson_id'] ?? 0);
$status = $_POST['status'] ?? 'opened';

if (!in_array($lang, ['ar','en'], true) || $lesson_id <= 0) {
  echo "BAD_REQUEST"; exit;
}
if (!in_array($status, ['opened','finished'], true)) $status = 'opened';

$stmt = $conn->prepare("
  INSERT INTO student_progress(student_id, lang, lesson_id, status)
  VALUES(?,?,?,?)
  ON DUPLICATE KEY UPDATE status=VALUES(status)
");
$stmt->bind_param("isis", $student_id, $lang, $lesson_id, $status);
$stmt->execute();

echo "SUCCESS";
