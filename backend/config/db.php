<?php
$conn = new mysqli("localhost", "root", "", "tota_db");
if ($conn->connect_error) {
    die("Database Error");
}
