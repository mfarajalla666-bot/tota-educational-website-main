<?php
function log_action(mysqli $conn, int $admin_id, string $action, string $details=''): void {
  $stmt = $conn->prepare("INSERT INTO admin_logs (admin_id, action, details) VALUES (?, ?, ?)");
  $stmt->bind_param("iss", $admin_id, $action, $details);
  $stmt->execute();
}
