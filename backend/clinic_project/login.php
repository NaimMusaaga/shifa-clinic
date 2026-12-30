<?php
// login.php
header("Access-Control-Allow-Origin: *");
header("Access-Control-Allow-Methods: POST, GET, OPTIONS");
header("Access-Control-Allow-Headers: Content-Type, Authorization, X-Requested-With");
header("Content-Type: application/json; charset=UTF-8");

// التعامل مع طلب Preflight (OPTIONS) الخاص بـ Axios
if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    http_response_code(200);
    exit();
}

include "db.php";
include "auth.php";

// قراءة بيانات JSON القادمة من React
$input = json_decode(file_get_contents("php://input"), true);
$email = trim($input['email'] ?? '');
$password = $input['password'] ?? '';

if (empty($email) || empty($password)) {
    echo json_encode(["success" => false, "message" => "Email ve şifre gerekli!"]);
    exit();
}

// 1. فحص الأطباء (Doctors)
$stmt = $conn->prepare("SELECT doctor_id AS id, full_name AS name, email, password FROM doctors WHERE email = ? LIMIT 1");
$stmt->bind_param("s", $email);
$stmt->execute();
$res = $stmt->get_result();

if ($res->num_rows > 0) {
    $user = $res->fetch_assoc();
    if (verify_and_upgrade_password($conn, 'doctors', 'doctor_id', $user['id'], $password, $user['password'])) {
        $token = issue_auth_token($conn, 'doctors', 'doctor_id', $user['id']);
        echo json_encode(["success" => true, "role" => "doctor", "token" => $token, "user" => ["id" => $user['id'], "name" => $user['name'], "email" => $user['email']]]);
        exit();
    }
}

// 2. فحص المرضى (Patients)
$stmt = $conn->prepare("SELECT patient_id AS id, full_name AS name, email, password FROM patients WHERE email = ? LIMIT 1");
$stmt->bind_param("s", $email);
$stmt->execute();
$res = $stmt->get_result();

if ($res->num_rows > 0) {
    $user = $res->fetch_assoc();
    if (verify_and_upgrade_password($conn, 'patients', 'patient_id', $user['id'], $password, $user['password'])) {
        $token = issue_auth_token($conn, 'patients', 'patient_id', $user['id']);
        echo json_encode(["success" => true, "role" => "patient", "token" => $token, "user" => ["id" => $user['id'], "name" => $user['name'], "email" => $user['email']]]);
        exit();
    }
}

echo json_encode(["success" => false, "message" => "Hatalı e-posta veya şifre!"]);
$conn->close();
?>
