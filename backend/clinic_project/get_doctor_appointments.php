<?php
header("Access-Control-Allow-Origin: *");
header("Access-Control-Allow-Methods: GET, OPTIONS");
header("Access-Control-Allow-Headers: Content-Type, Authorization");
header("Content-Type: application/json; charset=UTF-8");

if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    http_response_code(200);
    exit();
}

include "db.php";
include "auth.php";

// doctor_id ما بينجي من الطلب — بيتحدد من التوكن نفسه حتى ما يقدر طبيب يشوف مواعيد طبيب تاني
$doctor_id = require_doctor_auth($conn, $_GET['token'] ?? null);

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
