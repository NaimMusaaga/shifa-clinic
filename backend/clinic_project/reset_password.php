<?php
// reset_password.php — تعيين كلمة سر جديدة عبر توكن الاسترجاع (لطبيب أو مريض)
header("Access-Control-Allow-Origin: *");
header("Access-Control-Allow-Methods: POST, OPTIONS");
header("Access-Control-Allow-Headers: Content-Type");
header("Content-Type: application/json; charset=UTF-8");

if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    http_response_code(200);
    exit();
}

include "db.php";

$data = json_decode(file_get_contents("php://input"), true);
$token = trim($data['token'] ?? '');
$role = $data['role'] ?? '';
$newPassword = $data['password'] ?? '';

if (empty($token) || empty($newPassword) || !in_array($role, ['patient', 'doctor'])) {
    echo json_encode(["success" => false, "message" => "Eksik bilgi"]);
    exit();
}

if (strlen($newPassword) < 6) {
    echo json_encode(["success" => false, "message" => "Şifre en az 6 karakter olmalı"]);
    exit();
}

$table = $role === 'doctor' ? 'doctors' : 'patients';
$idColumn = $role === 'doctor' ? 'doctor_id' : 'patient_id';

$stmt = $conn->prepare("SELECT {$idColumn} AS id FROM {$table} WHERE reset_token = ? AND reset_token_expires > NOW()");
$stmt->bind_param("s", $token);
$stmt->execute();
$result = $stmt->get_result();

if ($result->num_rows !== 1) {
    echo json_encode(["success" => false, "message" => "Bağlantının süresi dolmuş veya geçersiz. Lütfen yeniden talep edin."]);
    exit();
}

$user = $result->fetch_assoc();
$hashedPassword = password_hash($newPassword, PASSWORD_DEFAULT);

$upd = $conn->prepare("UPDATE {$table} SET password = ?, reset_token = NULL, reset_token_expires = NULL WHERE {$idColumn} = ?");
$upd->bind_param("si", $hashedPassword, $user['id']);

if ($upd->execute()) {
    echo json_encode(["success" => true, "message" => "Şifreniz güncellendi. Şimdi giriş yapabilirsiniz."]);
} else {
    echo json_encode(["success" => false, "message" => "Bir hata oluştu"]);
}
$conn->close();
?>
