<?php
header("Access-Control-Allow-Origin: *");
header("Access-Control-Allow-Headers: *");
header("Access-Control-Allow-Methods: POST");
header("Content-Type: application/json");

include "db.php";

$patient_id = $_POST['patient_id'] ?? "";
$doctor_id = $_POST['doctor_id'] ?? "";
$slot = $_POST['appointment_slot'] ?? "";

if (!$patient_id || !$doctor_id || !$slot) {
    echo json_encode(["success" => false, "message" => "Missing fields"]);
    exit;
}

list($appointment_date, $appointment_time) = explode('|', $slot);

// التحقق من أن الموعد غير محجوز
$check = $conn->prepare("SELECT * FROM appointments WHERE doctor_id=? AND appointment_date=? AND appointment_time=?");
$check->bind_param("iss", $doctor_id, $appointment_date, $appointment_time);
$check->execute();
$res = $check->get_result();

if ($res->num_rows > 0) {
    echo json_encode(["success" => false, "message" => "هذا الموعد محجوز مسبقاً"]);
    exit;
}

$stmt = $conn->prepare("
    INSERT INTO appointments (doctor_id, patient_id, appointment_date, appointment_time, status, created_at)
    VALUES (?, ?, ?, ?, 'pending', NOW())
");
$stmt->bind_param("iiss", $doctor_id, $patient_id, $appointment_date, $appointment_time);

if ($stmt->execute()) {
    echo json_encode(["success" => true, "message" => "تم الحجز بنجاح"]);
} else {
    echo json_encode(["success" => false, "message" => "خطأ في الحجز"]);
}

?>
