<?php
session_start();
include 'db.php';

if (!isset($_SESSION['patient_id'])) {
    header("Location: login_patient.php");
    exit();
}

$message = "";

// عند الضغط على زر الحجز
if ($_SERVER["REQUEST_METHOD"] === "POST" && isset($_POST['book'])) {
    if (!isset($_POST['doctor_id'])) {
        $message = "<span style='color:red;'>الرجاء اختيار طبيب</span>";
    } else {
        $doctor_id = $_POST['doctor_id'];
        $patient_id = $_SESSION['patient_id'];

        if (!isset($_POST['appointment_slot'])) {
            $message = "<span style='color:red;'>الرجاء اختيار موعد</span>";
        } else {
            list($appointment_date, $appointment_time) = explode('|', $_POST['appointment_slot']);

            // التحقق إن الموعد مو محجوز مسبقاً
            $check = $conn->prepare("SELECT * FROM appointments WHERE doctor_id=? AND appointment_date=? AND appointment_time=?");
            $check->bind_param("iss", $doctor_id, $appointment_date, $appointment_time);
            $check->execute();
            $result = $check->get_result();

            if ($result->num_rows > 0) {
                $message = "<span style='color:red;'>هذا الموعد محجوز مسبقاً</span>";
            } else {
                // إدخال الموعد الجديد
                $stmt = $conn->prepare("INSERT INTO appointments (doctor_id, patient_id, appointment_date, appointment_time, status, created_at)
                                    VALUES (?, ?, ?, ?, 'pending', NOW())");
                $stmt->bind_param("iiss", $doctor_id, $patient_id, $appointment_date, $appointment_time);

                if ($stmt->execute()) {
                    $message = "<span style='color:green;'>تم حجز موعدك بنجاح!</span>";
                } else {
                    $message = "<span style='color:red;'>حدث خطأ أثناء حجز الموعد</span>";
                }
            }
        }
    }
}

// جلب الأطباء
$doctors = $conn->query("SELECT doctor_id, full_name, specialty FROM doctors");
?>

<!DOCTYPE html>
<html dir="rtl" lang="ar">
<!-- بقية الكود HTML كما هو -->