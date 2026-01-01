<?php
require "../auth/require_student.php";
require "../config/db.php";

header('Content-Type: application/json; charset=utf-8');
$student_id = (int)$_SESSION['student_id'];

$q1 = $conn->prepare("SELECT COUNT(*) c FROM student_progress WHERE student_id=? AND status='opened'");
$q1->bind_param("i", $student_id);
$q1->execute();
$opened = $q1->get_result()->fetch_assoc()['c'] ?? 0;

$q2 = $conn->prepare("SELECT COUNT(*) c FROM student_progress WHERE student_id=? AND status='finished'");
$q2->bind_param("i", $student_id);
$q2->execute();
$finished = $q2->get_result()->fetch_assoc()['c'] ?? 0;

echo json_encode([
  "opened" => (int)$opened,
  "finished" => (int)$finished
]);
