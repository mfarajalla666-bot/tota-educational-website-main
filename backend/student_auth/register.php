<?php
require "../config/db.php";
session_start();

$full_name = trim($_POST['full_name'] ?? '');
$ageRaw    = trim($_POST['age'] ?? '');
$email     = trim($_POST['email'] ?? '');
$username  = trim($_POST['username'] ?? '');
$password  = $_POST['password'] ?? '';

if ($full_name === '' || $username === '' || $password === '') {
  echo "MISSING_FIELDS";
  exit;
}

$age = null;
if ($ageRaw !== '' && ctype_digit($ageRaw)) {
  $age = (int)$ageRaw;
}

$hash = password_hash($password, PASSWORD_DEFAULT);

$stmt = $conn->prepare("INSERT INTO students(full_name, age, email, username, password_hash) VALUES(?,?,?,?,?)");
if (!$stmt) {
  echo "PREPARE_FAILED";
  exit;
}

$stmt->bind_param("sisss", $full_name, $age, $email, $username, $hash);

if ($stmt->execute()) {
  $_SESSION['student_id'] = (int)$stmt->insert_id;
  echo "SUCCESS";
  exit;
}

// ✅ يعرض سبب الخطأ الحقيقي
$err = $conn->error;
if (strpos($err, 'Duplicate') !== false) {
  echo "USERNAME_TAKEN";
} else {
  echo "DB_ERROR: " . $err;
}
