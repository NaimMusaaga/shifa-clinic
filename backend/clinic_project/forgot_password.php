<?php
// forgot_password.php — طلب استرجاع كلمة سر لمريض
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
$email = trim($data['email'] ?? '');

// رسالة موحدة بكل الحالات حتى ما نكشف إذا الإيميل مسجل بالنظام أو لأ
$genericResponse = ["success" => true, "message" => "Bu e-posta sistemde kayıtlıysa, şifre sıfırlama bağlantısı gönderildi."];

if (empty($email)) {
    echo json_encode($genericResponse);
    exit();
}

$stmt = $conn->prepare("SELECT patient_id, full_name FROM patients WHERE email = ?");
$stmt->bind_param("s", $email);
$stmt->execute();
$result = $stmt->get_result();

if ($result->num_rows === 1) {
    $user = $result->fetch_assoc();
    $token = bin2hex(random_bytes(32));
    $expires = date('Y-m-d H:i:s', strtotime('+1 hour'));

    $upd = $conn->prepare("UPDATE patients SET reset_token = ?, reset_token_expires = ? WHERE patient_id = ?");
    $upd->bind_param("ssi", $token, $expires, $user['patient_id']);
    $upd->execute();

    // ملاحظة: mail() على استضافات مجانية متل InfinityFree غالبًا محدودة/غير موثوقة.
    // للإرسال الفعلي بشكل موثوق لازم SMTP حقيقي (مثلاً PHPMailer + Gmail App Password).
    $resetLink = FRONTEND_URL . "/#/reset-password?token=" . $token . "&role=patient";
    $subject = "ŞifaDent - Şifre Sıfırlama";
    $message = "Merhaba " . $user['full_name'] . ",\n\nŞifrenizi sıfırlamak için: " . $resetLink . "\n\nBu bağlantı 1 saat geçerlidir.";
    @mail($email, $subject, $message);
}

echo json_encode($genericResponse);
$conn->close();
?>
