<?php
header("Access-Control-Allow-Origin: *");
header("Access-Control-Allow-Headers: Content-Type");
header("Access-Control-Allow-Methods: POST");
header("Content-Type: application/json; charset=UTF-8");

include "db.php"; 

$data = json_decode(file_get_contents("php://input"), true);

$full_name = $data['full_name'] ?? "";
$email = $data['email'] ?? "";
$password = $data['password'] ?? "";
$phone = $data['phone'] ?? "";

if (empty($full_name) || empty($email) || empty($password)) {
    echo json_encode(["success" => false, "message" => "Lütfen tüm alanları doldurun"]);
    exit();
}

// التأكد من عدم تكرار الإيميل
$check = $conn->prepare("SELECT patient_id FROM patients WHERE email = ?");
$check->bind_param("s", $email);
$check->execute();
if ($check->get_result()->num_rows > 0) {
    echo json_encode(["success" => false, "message" => "Bu e-posta zaten kayıtlı"]);
    exit();
}

$stmt = $conn->prepare("INSERT INTO patients (full_name, email, password, phone) VALUES (?, ?, ?, ?)");
$stmt->bind_param("ssss", $full_name, $email, $password, $phone);

if ($stmt->execute()) {
    echo json_encode(["success" => true, "message" => "Kayıt başarılı"]);
} else {
    echo json_encode(["success" => false, "message" => "Veritabanı hatası"]);
}
$conn->close();
?>