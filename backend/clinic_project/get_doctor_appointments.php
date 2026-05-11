<?php
header("Access-Control-Allow-Origin: *");
header("Content-Type: application/json; charset=UTF-8");
include "db.php"; 

$doctor_id = $_GET['doctor_id'] ?? 0;

if (!$doctor_id) {
    echo json_encode(["success" => false, "message" => "Doctor ID missing"]);
    exit;
}

// جلب المواعيد مع اسم المريض باستخدام JOIN
$sql = "SELECT a.appointment_id, a.appointment_date, a.appointment_time, a.status, p.full_name AS patient_name 
        FROM appointments a 
        JOIN patients p ON a.patient_id = p.patient_id 
        WHERE a.doctor_id = ? 
        ORDER BY a.appointment_date DESC, a.appointment_time DESC";

$stmt = $conn->prepare($sql);
$stmt->bind_param("i", $doctor_id);
$stmt->execute();
$result = $stmt->get_result();

$appointments = [];
while ($row = $result->fetch_assoc()) {
    $appointments[] = $row;
}

echo json_encode($appointments);
$conn->close();
?>