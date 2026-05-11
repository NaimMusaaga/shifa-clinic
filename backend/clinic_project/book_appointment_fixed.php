<?php
header("Access-Control-Allow-Origin: *");
header("Access-Control-Allow-Headers: Content-Type");
header("Access-Control-Allow-Methods: POST");
header("Content-Type: application/json; charset=UTF-8");

include "db.php";

$data = json_decode(file_get_contents("php://input"), true);
$p_id = $data['patient_id'] ?? "";
$d_id = $data['doctor_id'] ?? "";
$slot = $data['appointment_slot'] ?? ""; // "2026-05-12|09:00:00"

if (!$p_id || !$d_id || !$slot) {
    echo json_encode(["success" => false, "message" => "Eksik bilgi!"]);
    exit;
}

list($date, $time) = explode("|", $slot);

$stmt = $conn->prepare("INSERT INTO appointments (doctor_id, patient_id, appointment_date, appointment_time, status) VALUES (?, ?, ?, ?, 'pending')");
$stmt->bind_param("iiss", $d_id, $p_id, $date, $time);

if ($stmt->execute()) {
    echo json_encode(["success" => true]);
} else {
    echo json_encode(["success" => false, "message" => "Veritabanı hatası"]);
}
$conn->close();
?>