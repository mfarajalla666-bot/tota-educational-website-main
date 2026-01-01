<?php
require "../../auth/require_admin.php";
require "../../config/db.php";
require "../../logs/log.php";

$id = (int)($_POST['id'] ?? 0);
if ($id <= 0) {
  http_response_code(400);
  echo "BAD_ID";
  exit;
}

// (اختياري) حذف ملف الفيديو من السيرفر
$r = $conn->prepare("SELECT video_path FROM arabic_lessons WHERE id=?");
$r->bind_param("i", $id);
$r->execute();
$row = $r->get_result()->fetch_assoc();
if ($row && !empty($row['video_path'])) {
  $abs = __DIR__ . "/../../" . $row['video_path'];
  if (file_exists($abs)) @unlink($abs);
}

$stmt = $conn->prepare("DELETE FROM arabic_lessons WHERE id=?");
$stmt->bind_param("i", $id);
$stmt->execute();

log_action($conn, (int)$_SESSION['admin_id'], "DELETE_ARABIC_LESSON", "id=$id");

echo "SUCCESS";
