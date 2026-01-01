<?php
require "../config/db.php";
session_start();

$username = trim($_POST['username'] ?? '');
$password = $_POST['password'] ?? '';

$stmt = $conn->prepare("SELECT id, password_hash FROM students WHERE username=? LIMIT 1");
$stmt->bind_param("s", $username);
$stmt->execute();
$row = $stmt->get_result()->fetch_assoc();

if ($row && password_verify($password, $row['password_hash'])) {
  $_SESSION['student_id'] = (int)$row['id'];
  echo "SUCCESS";
} else {
  echo "FAILED";
}
