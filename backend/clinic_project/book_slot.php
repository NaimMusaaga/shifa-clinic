<?php
session_start();
include 'db.php';

// التأكد إن المستخدم مسجل دخول كمريض
if(!isset($_SESSION['patient_id'])){
    echo "Giriş yapmalısınız!";
    exit();
}

if($_SERVER['REQUEST_METHOD'] === 'POST'){
    $doctor_id = intval($_POST['doctor_id']);
    $day = $_POST['day'];
    $time = $_POST['time'];

    // تحويل اليوم + الوقت إلى تاريخ ووقت مناسب للحجز (مثال: اليوم الحالي)
    // هنا ممكن نضيف منطق أكثر حسب التقويم، بس ببساطة رح نحط التاريخ كاليوم الحالي
    $appointment_date = date('Y-m-d'); // ممكن تعدل حسب منطق التطبيق
    $appointment_time = $time;

    $patient_id = $_SESSION['patient_id'];

    // التأكد أن نفس الموعد غير محجوز مسبقًا
    $stmt_check = $conn->prepare("SELECT * FROM appointments WHERE doctor_id=? AND appointment_date=? AND appointment_time=?");
    $stmt_check->bind_param("iss", $doctor_id, $appointment_date, $appointment_time);
    $stmt_check->execute();
    $result = $stmt_check->get_result();

    if($result->num_rows > 0){
        echo "Bu randevu zaten alınmış!";
        exit();
    }

    // إضافة الموعد
    $stmt_insert = $conn->prepare("INSERT INTO appointments (doctor_id, patient_id, appointment_date, appointment_time) VALUES (?, ?, ?, ?)");
    $stmt_insert->bind_param("iiss", $doctor_id, $patient_id, $appointment_date, $appointment_time);

    if($stmt_insert->execute()){
        echo "Randevu başarıyla alındı!";
    } else {
        echo "Randevu alınamadı: " . $stmt_insert->error;
    }
}
?>
