<?php
session_start();
header('Content-Type: application/json; charset=utf-8');
header('Cache-Control: no-store, no-cache, must-revalidate, max-age=0');

echo json_encode([
  "logged_in" => isset($_SESSION['student_id']),
  "student_id" => $_SESSION['student_id'] ?? null
]);
