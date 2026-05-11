<?php
header("Access-Control-Allow-Origin: *");
header("Content-Type: application/json; charset=UTF-8");
include "db.php"; 

// اختيار specialization وعرضه كـ specialty للتوافق مع الفرونت آند
$query = $conn->query("SELECT doctor_id, full_name, specialization as specialty FROM doctors");

$doctors = [];
while ($row = $query->fetch_assoc()) {
    $doctors[] = $row;
}

echo json_encode($doctors);
$conn->close();
?>