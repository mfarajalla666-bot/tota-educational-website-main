<?php
require "../../auth/require_admin.php";
require "../../config/db.php";
require "../../logs/log.php";

$name  = trim($_POST['name'] ?? '');
$level = trim($_POST['level'] ?? '');
$link  = trim($_POST['link'] ?? '');

if ($name === '' || $level === '') {
  http_response_code(400);
  echo "MISSING_FIELDS";
  exit;
}

$video_path = null;

if (!empty($_FILES['video']) && $_FILES['video']['error'] === UPLOAD_ERR_OK) {
  $tmp = $_FILES['video']['tmp_name'];
  $orig = $_FILES['video']['name'];

  $ext = strtolower(pathinfo($orig, PATHINFO_EXTENSION));
  $allowed = ['mp4','webm','mov','mkv'];
  if (!in_array($ext, $allowed, true)) {
    http_response_code(400);
    echo "BAD_VIDEO_TYPE";
    exit;
  }

  $newName = uniqid('arb_', true) . "." . $ext;
  $destRel = "uploads/arabic/" . $newName;
  $destAbs = __DIR__ . "/../../" . $destRel;

  if (!move_uploaded_file($tmp, $destAbs)) {
    http_response_code(500);
    echo "UPLOAD_FAILED";
    exit;
  }

  $video_path = $destRel;
}

/* ✅ أهم سطر: arabic_lessons فقط */
$stmt = $conn->prepare("INSERT INTO arabic_lessons (name, level, link, video_path) VALUES (?, ?, ?, ?)");
$stmt->bind_param("ssss", $name, $level, $link, $video_path);
$stmt->execute();

log_action($conn, (int)$_SESSION['admin_id'], "ADD_ARABIC_LESSON", "name=$name level=$level");

echo "SUCCESS";
