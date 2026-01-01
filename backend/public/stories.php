<?php
header('Content-Type: application/json; charset=utf-8');
header('Cache-Control: no-store');

$baseDir = realpath(__DIR__ . "/../../stories"); // مجلد القصص
if (!$baseDir || !is_dir($baseDir)) {
  echo json_encode([]);
  exit;
}

// نعرض PDF فقط (ويمكن توسعة لاحقاً)
$files = glob($baseDir . "/*.pdf");
$items = [];

foreach ($files as $path) {
  $file = basename($path);
  $name = pathinfo($file, PATHINFO_FILENAME);

  // غلاف اختياري بنفس الاسم: story1.jpg/png
  $coverJpg = $baseDir . "/" . $name . ".jpg";
  $coverPng = $baseDir . "/" . $name . ".png";

  $cover = "";
  if (file_exists($coverJpg)) $cover = "stories/" . $name . ".jpg";
  else if (file_exists($coverPng)) $cover = "stories/" . $name . ".png";
  else $cover = "Images/lesson2.jpg"; // صورة افتراضية من مشروعك

  $items[] = [
    "title" => $name,
    "pdf" => "stories/" . $file,
    "cover" => $cover
  ];
}

echo json_encode($items, JSON_UNESCAPED_UNICODE);
