<?php
header("Access-Control-Allow-Origin: *");
header("Access-Control-Allow-Headers: *");
header("Access-Control-Allow-Methods: POST");
header("Content-Type: application/json");

// اتصال قاعدة البيانات
$conn = new mysqli("localhost", "root", "", "clinic_db");
if ($conn->connect_error) {
    echo json_encode(["success" => false, "message" => "DB connection failed"]);
    exit;
}

// استقبال البيانات
$doctor_id = $_POST['doctor_id'] ?? "";
$day = $_POST['day_of_week'] ?? "";
$start_time = $_POST['start_time'] ?? "";

// التحقق من المدخلات
if (!$doctor_id || !$day || !$start_time) {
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
