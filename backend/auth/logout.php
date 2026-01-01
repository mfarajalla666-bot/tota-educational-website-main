<?php
session_start();
session_unset();
session_destroy();

header("Location: /tota-educational-website-main/loginPage.html");
exit;
