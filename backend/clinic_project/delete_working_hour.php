<?php
header("Access-Control-Allow-Origin: *");
header("Access-Control-Allow-Methods: GET, POST, OPTIONS");
header("Access-Control-Allow-Headers: Content-Type, Authorization");
header("Content-Type: application/json");

if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    http_response_code(200);
    exit();
}

// اتصال قاعدة البيانات
$conn = new mysqli("localhost", "root", "", "clinic_db");
if ($conn->connect_error) {
    echo json_encode(["success" => false, "message" => "DB connection failed"]);
    exit;
}

// استقبال البيانات
$doctor_id = intval($_POST['doctor_id'] ?? 0);
$day_of_week = $_POST['day_of_week'] ?? '';
$start_time = $_POST['start_time'] ?? '';

if (!$doctor_id || !$day_of_week || !$start_time) {
    echo json_encode(["success" => false, "message" => "Eksik veriler"]);
    exit;
}

// حذف ساعة العمل
$stmt = $conn->prepare("DELETE FROM doctor_working_hours WHERE doctor_id = ? AND day_of_week = ? AND start_time = ?");
$stmt->bind_param("iss", $doctor_id, $day_of_week, $start_time);

if ($stmt->execute()) {
    echo json_encode(["success" => true, "message" => "Saat başarıyla silindi"]);
} else {
    echo json_encode(["success" => false, "message" => "Silme işlemi başarısız"]);
}

$stmt->close();
$conn->close();
?>