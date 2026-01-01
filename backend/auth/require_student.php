<?php
session_start();
if (!isset($_SESSION['student_id'])) {
  echo "NOT_LOGGED_IN";
  exit;
}
