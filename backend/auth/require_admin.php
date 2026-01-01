<?php
session_start();
if (!isset($_SESSION['admin_id'])) {
  http_response_code(401);
  echo "NOT_LOGGED_IN";
  exit;
}
