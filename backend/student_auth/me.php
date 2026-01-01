<?php
require "../config/db.php";
session_start();

$id = $_SESSION['student_id'] ?? 0;
if (!$id) { echo "NOT_LOGGED_IN"; exit; }

$stmt = $conn->prepare("SELECT id, full_name, age, email, username, created_at FROM students WHERE id=? LIMIT 1");
$stmt->bind_param("i", $id);
$stmt->execute();
$row = $stmt->get_result()->fetch_assoc();

header('Content-Type: application/json; charset=utf-8');
echo json_encode($row ?: []);
