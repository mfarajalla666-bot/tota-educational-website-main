<?php
session_start();
require "../config/db.php";

$username = trim($_POST['username'] ?? '');
$passwordRaw = trim($_POST['password'] ?? '');

$stmt = $conn->prepare(
    "SELECT id FROM admin WHERE username=? AND password=SHA2(?,256)"
);
$stmt->bind_param("ss", $username, $passwordRaw);
$stmt->execute();

$res = $stmt->get_result();

if ($res && $res->num_rows === 1) {
    $_SESSION['admin_id'] = $res->fetch_assoc()['id'];
    echo "SUCCESS";
} else {
    echo "FAILED";
}
