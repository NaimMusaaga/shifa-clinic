<?php
/**
 * ŞİFADENT - Doctor Registration API
 * Developed by: Naim Musaağa
 */

// 1. إعدادات الرأس (Headers) للسماح بالاتصال من React (CORS)
header("Access-Control-Allow-Origin: *");
header("Access-Control-Allow-Methods: GET, POST, OPTIONS, PUT, DELETE");
header("Access-Control-Allow-Headers: Content-Type, Access-Control-Allow-Headers, Authorization, X-Requested-With");
header("Content-Type: application/json; charset=UTF-8");

// التعامل مع طلبات OPTIONS (Preflight) التي يرسلها المتصفح أحياناً
if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    http_response_code(200);
    exit();
}

// 2. استدعاء ملف الاتصال بقاعدة البيانات
include "db.php";

// 3. استقبال وقراءة بيانات JSON القادمة من Axios
$data = json_decode(file_get_contents("php://input"), true);

// استخراج القيم مع التأكد من وجودها
$full_name = trim($data['full_name'] ?? "");
$email     = trim($data['email'] ?? "");
$password  = $data['password'] ?? "";
$specialty = trim($data['specialty'] ?? ""); // ملاحظة: React يرسلها كـ specialty

// 4. التحقق من أن جميع الحقول المطلوبة ممتلئة
if (empty($full_name) || empty($email) || empty($password) || empty($specialty)) {
    echo json_encode([
        "success" => false,
        "message" => "Lütfen tüm alanları doldurun"
    ]);
    exit();
}

if (strlen($password) < 6) {
    echo json_encode(["success" => false, "message" => "Şifre en az 6 karakter olmalı"]);
    exit();
}

// 5. التحقق من عدم تكرار البريد الإلكتروني في جدول الأطباء
$check_sql = "SELECT doctor_id FROM doctors WHERE email = ? LIMIT 1";
$check_stmt = $conn->prepare($check_sql);
$check_stmt->bind_param("s", $email);
$check_stmt->execute();
$result = $check_stmt->get_result();

if ($result->num_rows > 0) {
    echo json_encode([
        "success" => false,
        "message" => "Bu e-posta adresi zaten kayıtlı!"
    ]);
    $check_stmt->close();
    exit();
}
$check_stmt->close();

// التأكد من عدم استخدام نفس الإيميل من مريض مسجل (نفس الإيميل بجدول تاني بيسبب تعارض عند الدخول)
$check_patient = $conn->prepare("SELECT patient_id FROM patients WHERE email = ? LIMIT 1");
$check_patient->bind_param("s", $email);
$check_patient->execute();
if ($check_patient->get_result()->num_rows > 0) {
    echo json_encode(["success" => false, "message" => "Bu e-posta adresi zaten kayıtlı!"]);
    $check_patient->close();
    exit();
}
$check_patient->close();

// 6. إدخال بيانات الطبيب الجديد في قاعدة البيانات (كلمة السر مشفّرة)
$hashedPassword = password_hash($password, PASSWORD_DEFAULT);
$insert_sql = "INSERT INTO doctors (full_name, email, password, specialization) VALUES (?, ?, ?, ?)";
$stmt = $conn->prepare($insert_sql);
$stmt->bind_param("ssss", $full_name, $email, $hashedPassword, $specialty);

if ($stmt->execute()) {
    echo json_encode([
        "success" => true,
        "message" => "Doktor kaydı başarıyla tamamlandı."
    ]);
} else {
    echo json_encode([
        "success" => false,
        "message" => "Veritabanı hatası: " . $conn->error
    ]);
}

// 7. إغلاق الاتصال
$stmt->close();
$conn->close();
?>
