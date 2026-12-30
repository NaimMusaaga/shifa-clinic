<?php
// auth.php
// أدوات التحقق من هوية المستخدم (Token-based Auth) — لازم يتضمّن بعد db.php

function get_bearer_token()
{
    $header = '';
    if (function_exists('getallheaders')) {
        $headers = getallheaders();
        foreach ($headers as $key => $value) {
            if (strtolower($key) === 'authorization') {
                $header = $value;
                break;
            }
        }
    }
    if ($header === '' && isset($_SERVER['HTTP_AUTHORIZATION'])) {
        $header = $_SERVER['HTTP_AUTHORIZATION'];
    }
    if ($header === '' && isset($_SERVER['REDIRECT_HTTP_AUTHORIZATION'])) {
        $header = $_SERVER['REDIRECT_HTTP_AUTHORIZATION'];
    }

    if (preg_match('/Bearer\s+(\S+)/i', $header, $matches)) {
        return $matches[1];
    }
    return null;
}

function unauthorized($message = "Yetkisiz erişim. Lütfen tekrar giriş yapın.")
{
    http_response_code(401);
    echo json_encode(["success" => false, "message" => $message]);
    exit();
}

// بعض الاستضافات المشتركة (متل InfinityFree) بتشيل هيدر Authorization قبل ما يوصل لـ PHP.
// فمنقبل التوكن كمان من الطلب نفسه (JSON body أو POST أو GET) كـ fallback أضمن.
function get_request_token($explicitToken = null)
{
    $token = get_bearer_token();
    if (!$token && $explicitToken) {
        $token = $explicitToken;
    }
    return $token;
}

// يتحقق من التوكن ويرجع doctor_id الحقيقي صاحب التوكن، أو يوقف الطلب بـ 401
function require_doctor_auth($conn, $explicitToken = null)
{
    $token = get_request_token($explicitToken);
    if (!$token) {
        unauthorized();
    }
    $stmt = $conn->prepare("SELECT doctor_id FROM doctors WHERE auth_token = ? AND auth_token_expires > NOW()");
    $stmt->bind_param("s", $token);
    $stmt->execute();
    $res = $stmt->get_result();
    if ($res->num_rows === 0) {
        unauthorized("Oturum süresi doldu. Lütfen tekrar giriş yapın.");
    }
    return (int) $res->fetch_assoc()['doctor_id'];
}

// يتحقق من التوكن ويرجع patient_id الحقيقي صاحب التوكن، أو يوقف الطلب بـ 401
function require_patient_auth($conn, $explicitToken = null)
{
    $token = get_request_token($explicitToken);
    if (!$token) {
        unauthorized();
    }
    $stmt = $conn->prepare("SELECT patient_id FROM patients WHERE auth_token = ? AND auth_token_expires > NOW()");
    $stmt->bind_param("s", $token);
    $stmt->execute();
    $res = $stmt->get_result();
    if ($res->num_rows === 0) {
        unauthorized("Oturum süresi doldu. Lütfen tekrar giriş yapın.");
    }
    return (int) $res->fetch_assoc()['patient_id'];
}

// يولّد توكن جديد ويحفظه بجدول المستخدم (doctors أو patients) لمدة 7 أيام
function issue_auth_token($conn, $table, $idColumn, $id)
{
    $token = bin2hex(random_bytes(32));
    $expires = date('Y-m-d H:i:s', strtotime('+7 days'));
    $stmt = $conn->prepare("UPDATE {$table} SET auth_token = ?, auth_token_expires = ? WHERE {$idColumn} = ?");
    $stmt->bind_param("ssi", $token, $expires, $id);
    $stmt->execute();
    return $token;
}

// يتحقق من كلمة السر مع دعم الحسابات القديمة المخزّنة نص عادي (ترقية تلقائية لـ hash عند أول دخول ناجح)
function verify_and_upgrade_password($conn, $table, $idColumn, $id, $plainPassword, $storedPassword)
{
    if (password_verify($plainPassword, $storedPassword)) {
        return true;
    }
    // حساب قديم بكلمة سر نص عادي: تحقق مباشر، وإذا صح رقّي التخزين لـ hash فورًا
    if (hash_equals($storedPassword, $plainPassword)) {
        $newHash = password_hash($plainPassword, PASSWORD_DEFAULT);
        $stmt = $conn->prepare("UPDATE {$table} SET password = ? WHERE {$idColumn} = ?");
        $stmt->bind_param("si", $newHash, $id);
        $stmt->execute();
        return true;
    }
    return false;
}
?>
