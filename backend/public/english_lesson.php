<?php
require "../config/db.php";
header('Content-Type: application/json; charset=utf-8');

$id = (int)($_GET['id'] ?? 0);
if ($id <= 0) { echo json_encode([]); exit; }

$stmt = $conn->prepare("SELECT id, name, level, link, video_path FROM english_lessons WHERE id=?");
$stmt->bind_param("i", $id);
$stmt->execute();
$row = $stmt->get_result()->fetch_assoc();

echo json_encode($row ?: []);
