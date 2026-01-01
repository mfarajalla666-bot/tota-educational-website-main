<?php
session_start();
if (!isset($_SESSION['admin_id'])) {
    echo "NOT_LOGGED_IN";
    exit;
}
echo "OK";
