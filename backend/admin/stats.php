<?php
require "../auth/require_admin.php";
require "../config/db.php";

header('Content-Type: application/json; charset=utf-8');

// إذا لسه ما عندك جداول (students/games/stories) نخليها 0 بدل ما يكسر
function safe_count(mysqli $conn, string $table): int {
  $q = $conn->query("SHOW TABLES LIKE '{$conn->real_escape_string($table)}'");
  if ($q && $q->num_rows === 1) {
    $r = $conn->query("SELECT COUNT(*) AS c FROM `$table`");
    return (int)($r->fetch_assoc()['c'] ?? 0);
  }
  return 0;
}

echo json_encode([
  "students"       => safe_count($conn, "students"),
  "arabicLessons"  => safe_count($conn, "lessons_arabic"),
  "englishLessons" => safe_count($conn, "lessons_english"),
  "stories"        => safe_count($conn, "stories"),
  "arabicGames"    => safe_count($conn, "games_arabic"),
  "englishGames"   => safe_count($conn, "games_english"),
]);
