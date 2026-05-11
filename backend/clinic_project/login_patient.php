<?php
session_start();
include 'db.php'; // ربط قاعدة البيانات
ini_set('display_errors', 1);
error_reporting(E_ALL);

$message = ""; // رسالة لتظهر للمستخدم

if ($_SERVER["REQUEST_METHOD"] == "POST") {
    $email = $_POST['email'];
    $password = $_POST['password'];

    // جلب بيانات المريض من الجدول
    $sql = "SELECT patient_id, email, password, full_name FROM patients WHERE email = ?";
    $stmt = $conn->prepare($sql);
    $stmt->bind_param("s", $email);
    $stmt->execute();
    $result = $stmt->get_result();

    if ($result->num_rows == 1) {
        $row = $result->fetch_assoc();
        // تشيك كلمة السر
        if ($row['password'] === $password) { // لاحقاً نقدر نستخدم password_verify()
            $_SESSION['patient_id'] = $row['patient_id'];
            $_SESSION['full_name'] = $row['full_name'];
            header("Location: book_appointment.php");
            exit();
        } else {
            $message = "Şifre yanlış!";
        }
    } else {
        $message = "E-posta bulunamadı!";
    }
}
?>

<!DOCTYPE html>
<html lang="tr">
<head>
    <meta charset="UTF-8">
    <title>Hasta Girişi</title>
    <style>
        body {
            font-family: Arial, sans-serif;
            background-color: #f4f6f8;
            display: flex;
            justify-content: center;
            align-items: center;
            height: 100vh;
        }

        .login-container {
            background-color: #fff;
            padding: 30px;
            border-radius: 15px;
            box-shadow: 0 0 10px rgba(0,0,0,0.1);
            width: 350px;
            text-align: center;
        }

        .login-container h2 {
            margin-bottom: 25px;
            color: #333;
        }

        .login-container input {
            width: 100%;
            padding: 10px;
            margin: 8px 0;
            border: 1px solid #ccc;
            border-radius: 8px;
        }

        .login-container button {
            width: 100%;
            background-color: #007bff;
            color: white;
            padding: 10px;
            border: none;
            border-radius: 8px;
            cursor: pointer;
        }

        .login-container button:hover {
            background-color: #0056b3;
        }

        .message {
            color: red;
            margin-bottom: 15px;
        }

        .links {
            margin-top: 15px;
            font-size: 14px;
        }

        .links a {
            color: #007bff;
            text-decoration: none;
        }

        .links a:hover {
            text-decoration: underline;
        }
    </style>
</head>
<body>

<div class="login-container">
    <h2>Hasta Girişi</h2>

    <?php if ($message != ""): ?>
        <p class="message"><?= $message ?></p>
    <?php endif; ?>

    <form method="POST" action="">
        <input type="email" name="email" placeholder="E-posta" required>
        <input type="password" name="password" placeholder="Şifre" required>
        <button type="submit">Giriş Yap</button>
    </form>

    <div class="links">
        <p><a href="forgot_password.php">Şifreni mi unuttun?</a></p>
        <p>Hesabın yok mu? <a href="register_patient.php">Şimdi kayıt ol</a></p>
    </div>
</div>

</body>
</html>
