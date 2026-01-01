<?php
session_start();
require "../config/db.php";

$admin = $_SESSION['admin_id'];
$action = $_POST['action'];

$stmt = $conn->prepare(
 "INSERT INTO admin_logs (admin_id, action)
  VALUES (?, ?)"
);
$stmt->bind_param("is", $admin, $action);
$stmt->execute();
