<?php
require "../auth/require_admin.php";
require "../config/db.php";

header('Content-Type: application/json; charset=utf-8');

$res = $conn->query("SELECT id, admin_id, action, details, created_at FROM admin_logs ORDER BY id DESC LIMIT 200");
echo json_encode($res->fetch_all(MYSQLI_ASSOC));
