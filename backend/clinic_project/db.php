<?php
// db.php
header("Access-Control-Allow-Origin: *");
header("Access-Control-Allow-Headers: *");
header("Access-Control-Allow-Methods: *");

require_once __DIR__ . '/config.php';

// إنشاء الاتصال باستخدام mysqli للحفاظ على توافق باقي الملفات
$conn = new mysqli(DB_HOST, DB_USERNAME, DB_PASSWORD, DB_DATABASE);

// التحقق من الاتصال وإرجاع استجابة JSON للفرونت إند في حال الخطأ
if ($conn->connect_error) {
    die(json_encode(["success" => false, "message" => "Connection failed"]));
}

// دعم اللغة العربية والرموز بشكل سليم
$conn->set_charset("utf8mb4");

// توحيد توقيت MySQL مع PHP، وإلا بتنحسب صلاحية التوكنات غلط (NOW() مقابل date())
$conn->query("SET time_zone = '" . date('P') . "'");
?>
