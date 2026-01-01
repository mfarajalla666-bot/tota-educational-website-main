<?php
require "../../auth/require_admin.php";
require "../../config/db.php";
require "../../logs/log.php";

$id    = (int)($_POST['id'] ?? 0);
$name  = trim($_POST['name'] ?? '');
$level = trim($_POST['level'] ?? '');
$link  = trim($_POST['link'] ?? '');

if ($id <= 0 || $name === '' || $level === '') {
  http_response_code(400);
  echo "MISSING_FIELDS";
  exit;
}

$stmt = $conn->prepare("UPDATE english_lessons SET name=?, level=?, link=? WHERE id=?");
$stmt->bind_param("sssi", $name, $level, $link, $id);
$stmt->execute();

log_action($conn, (int)$_SESSION['admin_id'], "UPDATE_ENGLISH_LESSON", "id=$id name=$name");

echo "SUCCESS";
