<?php
require "../../auth/require_admin.php";
require "../../config/db.php";

header('Content-Type: application/json; charset=utf-8');

$res = $conn->query("SELECT id, name, level, link, video_path FROM english_lessons ORDER BY id DESC");
echo json_encode($res->fetch_all(MYSQLI_ASSOC));
