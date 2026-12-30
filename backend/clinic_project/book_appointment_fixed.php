<?php
header("Access-Control-Allow-Origin: *");
header("Access-Control-Allow-Headers: Content-Type, Authorization");
header("Access-Control-Allow-Methods: POST, OPTIONS");
header("Content-Type: application/json; charset=UTF-8");

if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    http_response_code(200);
    exit();
}

include "db.php";
include "auth.php";

$data = json_decode(file_get_contents("php://input"), true);

// patient_id بيتحدد من التوكن، مش من الطلب — حتى ما يقدر حدا يحجز باسم مريض تاني
$p_id = require_patient_auth($conn, $data['token'] ?? null);

$d_id = $data['doctor_id'] ?? "";
$slot = $data['appointment_slot'] ?? ""; // "2026-05-12|09:00:00"

if (!$d_id || !$slot) {
    echo json_encode(["success" => false, "message" => "Eksik bilgi!"]);
    exit;
}

list($date, $time) = explode("|", $slot);

// تحقق إن الموعد غير محجوز مسبقاً (يمنع الحجز المزدوج)
$check = $conn->prepare("SELECT appointment_id FROM appointments WHERE doctor_id = ? AND appointment_date = ? AND appointment_time = ? AND status != 'cancelled'");
$check->bind_param("iss", $d_id, $date, $time);
$check->execute();
if ($check->get_result()->num_rows > 0) {
    echo json_encode(["success" => false, "message" => "Bu randevu zaten alınmış!"]);
    exit;
}

$stmt = $conn->prepare("INSERT INTO appointments (doctor_id, patient_id, appointment_date, appointment_time, status) VALUES (?, ?, ?, ?, 'pending')");
$stmt->bind_param("iiss", $d_id, $p_id, $date, $time);

if ($stmt->execute()) {
    echo json_encode(["success" => true]);
} else {
    echo json_encode(["success" => false, "message" => "Veritabanı hatası"]);
}
$conn->close();
?>
