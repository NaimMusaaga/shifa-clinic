<?php
header("Access-Control-Allow-Origin: *");
header("Access-Control-Allow-Headers: Content-Type");
header("Access-Control-Allow-Methods: POST");
header("Content-Type: application/json; charset=UTF-8");

if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    http_response_code(200);
    exit();
}

include "db.php";

$data = json_decode(file_get_contents("php://input"), true);

$full_name = trim($data['full_name'] ?? "");
$email = trim($data['email'] ?? "");
$password = $data['password'] ?? "";
$phone = trim($data['phone'] ?? "");

if (empty($full_name) || empty($email) || empty($password)) {
    echo json_encode(["success" => false, "message" => "Lütfen tüm alanları doldurun"]);
    exit();
}

if (strlen($password) < 6) {
    echo json_encode(["success" => false, "message" => "Şifre en az 6 karakter olmalı"]);
    exit();
}

// التأكد من عدم تكرار الإيميل بجدول المرضى
$check = $conn->prepare("SELECT patient_id FROM patients WHERE email = ?");
$check->bind_param("s", $email);
$check->execute();
if ($check->get_result()->num_rows > 0) {
    echo json_encode(["success" => false, "message" => "Bu e-posta zaten kayıtlı"]);
    exit();
}

// التأكد من عدم استخدام نفس الإيميل من طبيب مسجل (نفس الإيميل بجدول تاني بيسبب تعارض عند الدخول)
$checkDoctor = $conn->prepare("SELECT doctor_id FROM doctors WHERE email = ?");
$checkDoctor->bind_param("s", $email);
$checkDoctor->execute();
if ($checkDoctor->get_result()->num_rows > 0) {
    echo json_encode(["success" => false, "message" => "Bu e-posta zaten kayıtlı"]);
    exit();
}

$hashedPassword = password_hash($password, PASSWORD_DEFAULT);

$stmt = $conn->prepare("INSERT INTO patients (full_name, email, password, phone) VALUES (?, ?, ?, ?)");
$stmt->bind_param("ssss", $full_name, $email, $hashedPassword, $phone);

if ($stmt->execute()) {
    echo json_encode(["success" => true, "message" => "Kayıt başarılı"]);
} else {
    echo json_encode(["success" => false, "message" => "Veritabanı hatası"]);
}
$conn->close();
?>
