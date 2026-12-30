<?php
header("Access-Control-Allow-Origin: *");
header("Access-Control-Allow-Methods: GET, OPTIONS");
header("Access-Control-Allow-Headers: Content-Type");
header("Content-Type: application/json; charset=UTF-8");

if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') { exit; }

include 'db.php';

$doctor_id = intval($_GET['doctor_id'] ?? 0);

if (!$doctor_id) {
    echo json_encode(['error' => 'Doctor ID required']);
    exit;
}

$query = $conn->prepare("SELECT day_of_week, start_time, end_time FROM doctor_working_hours WHERE doctor_id = ?");
$query->bind_param("i", $doctor_id);
$query->execute();
$result = $query->get_result();

// جلب كل الأوقات المحجوزة (غير الملغاة) لهذا الطبيب مسبقاً بدل ما نسأل عن كل يوم لحاله
$booked_stmt = $conn->prepare("SELECT appointment_date, appointment_time FROM appointments WHERE doctor_id = ? AND status != 'cancelled'");
$booked_stmt->bind_param("i", $doctor_id);
$booked_stmt->execute();
$booked_res = $booked_stmt->get_result();
$booked = []; // "2026-05-12|09:00:00" => true
while ($b = $booked_res->fetch_assoc()) {
    $booked[$b['appointment_date'] . '|' . date('H:i:s', strtotime($b['appointment_time']))] = true;
}

$days = [];
while ($row = $result->fetch_assoc()) {
    $day_en = $row['day_of_week'];
    // حساب التاريخ القادم لليوم المختار
    $next_date = date('Y-m-d', strtotime("next " . $day_en));
    if (date('l') === $day_en) $next_date = date('Y-m-d');

    // توليد المواعيد (كل ساعة موعد) واستثناء الأوقات المحجوزة مسبقاً
    $slots = [];
    $start = strtotime($row['start_time']);
    $end = strtotime($row['end_time']);

    for ($current = $start; $current < $end; $current += 3600) {
        $slotTime = date("H:i:s", $current);
        if (!isset($booked[$next_date . '|' . $slotTime])) {
            $slots[] = $slotTime;
        }
    }

    $days[] = [
        'day_of_week' => $day_en,
        'next_date' => $next_date,
        'available_slots' => $slots
    ];
}

echo json_encode($days);
$conn->close();
?>
