<?php
require "../config/db.php";
session_start();

$student_id = $_SESSION['student_id'] ?? 0;
if (!$student_id) { echo "NOT_LOGGED_IN"; exit; }

$type = $_POST['lesson_type'] ?? '';
$lesson_id = (int)($_POST['lesson_id'] ?? 0);

if (!in_array($type, ['arabic','english'], true) || $lesson_id <= 0) {
  echo "BAD_INPUT";
  exit;
}

$stmt = $conn->prepare("
  INSERT INTO student_lesson_progress (student_id, lesson_type, lesson_id, status)
  VALUES (?, ?, ?, 'started')
  ON DUPLICATE KEY UPDATE status = IF(status='completed','completed','started')
");
$stmt->bind_param("isi", $student_id, $type, $lesson_id);

echo $stmt->execute() ? "SUCCESS" : ("DB_ERROR: ".$conn->error);
