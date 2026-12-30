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
$doctor_id = require_doctor_auth($conn, $data['token'] ?? null);
$appointment_id = $data['appointment_id'] ?? 0;

if (!$appointment_id) {
    echo json_encode(["success" => false, "message" => "ID missing"]);
    exit;
}

// تأكد إن الموعد فعلاً يخص هذا الطبيب قبل ما تلغيه (منع أي طبيب تاني من إلغاء مواعيد مو إله)
$stmt = $conn->prepare("UPDATE appointments SET status = 'cancelled' WHERE appointment_id = ? AND doctor_id = ?");
$stmt->bind_param("ii", $appointment_id, $doctor_id);

if ($stmt->execute() && $stmt->affected_rows > 0) {
    echo json_encode(["success" => true]);
} else {
    echo json_encode(["success" => false, "message" => "Randevu bulunamadı veya size ait değil"]);
}
$conn->close();
?>
