<?php
header("Access-Control-Allow-Origin: *");
header("Access-Control-Allow-Headers: Content-Type, Authorization");
header("Access-Control-Allow-Methods: POST, OPTIONS");
header("Content-Type: application/json");

if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    http_response_code(200);
    exit();
}

include "db.php";
include "auth.php";

$doctor_id = require_doctor_auth($conn, $_POST['token'] ?? null);

// استقبال البيانات
$day = $_POST['day_of_week'] ?? "";
$start_time = $_POST['start_time'] ?? "";

// التحقق من المدخلات
if (!$day || !$start_time) {
    echo json_encode(["success" => false, "message" => "Missing fields"]);
    exit;
}

// حساب نهاية الموعد (مدة 1 ساعة)
$end_time = date("H:i:s", strtotime($start_time . " +1 hour"));

// تسجيل الموعد
$stmt = $conn->prepare("INSERT INTO doctor_working_hours (doctor_id, day_of_week, start_time, end_time) VALUES (?, ?, ?, ?)");
$stmt->bind_param("isss", $doctor_id, $day, $start_time, $end_time);

if ($stmt->execute()) {
    echo json_encode(["success" => true, "message" => "Working hour added"]);
} else {
    echo json_encode(["success" => false, "message" => "Insert error"]);
}
?>
