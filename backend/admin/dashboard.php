<?php
session_start();
if (!isset($_SESSION['admin'])) {
  header("Location: login.php");
  exit;
}
?>
<!DOCTYPE html>
<html>
<head>
  <meta charset="UTF-8">
  <title>لوحة التحكم</title>
</head>
<body>

<h1>مرحبًا <?php echo $_SESSION['admin']; ?></h1>
<a href="logout.php">تسجيل خروج</a>

</body>
</html>
