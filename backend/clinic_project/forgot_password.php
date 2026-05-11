<?php
include 'db.php';
ini_set('display_errors', 1);
error_reporting(E_ALL);

$message = "";

if ($_SERVER["REQUEST_METHOD"] == "POST") {
    $email = $_POST['email'];

    // التحقق من وجود الإيميل بقاعدة البيانات
    $sql = "SELECT * FROM patients WHERE email = ?";
    $stmt = $conn->prepare($sql);
    $stmt->bind_param("s", $email);
    $stmt->execute();
    $result = $stmt->get_result();

    if ($result->num_rows > 0) {
        // في مشروع حقيقي هون منبعت رابط استرجاع فعلي عبر البريد
        $message = "<span style='color:green;'>Şifre sıfırlama bağlantısı e-postanıza gönderildi.</span>";
    } else {
        $message = "<span style='color:red;'>Bu e-posta sistemde kayıtlı değil!</span>";
    }
}
?>

<!DOCTYPE html>
<html lang="tr">
<head>
    <meta charset="UTF-8">
    <title>Şifremi Unuttum</title>
    <style>
        body {
            font-family: Arial, sans-serif;
            background-color: #f4f6f8;
            display: flex;
            justify-content: center;
            align-items: center;
            height: 100vh;
        }

        .forgot-container {
            background-color: #fff;
            padding: 30px;
            border-radius: 15px;
            box-shadow: 0 0 10px rgba(0,0,0,0.1);
            width: 350px;
            text-align: center;
        }

        .forgot-container h2 {
            margin-bottom: 25px;
            color: #333;
        }

        .forgot-container input {
            width: 100%;
            padding: 10px;
            margin: 8px 0;
            border: 1px solid #ccc;
            border-radius: 8px;
        }

        .forgot-container button {
            width: 100%;
            background-color: #007bff;
            color: white;
            padding: 10px;
            border: none;
            border-radius: 8px;
            cursor: pointer;
        }

        .forgot-container button:hover {
            background-color: #0056b3;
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

<div class="forgot-container">
    <h2>Şifremi Unuttum</h2>

    <?php if ($message != "") echo "<p>$message</p>"; ?>

    <form method="POST" action="">
        <input type="email" name="email" placeholder="E-posta adresinizi girin" required>
        <button type="submit">Şifreyi Sıfırla</button>
    </form>

    <div class="links">
        <p><a href="login_patient.php">Giriş sayfasına dön</a></p>
    </div>
</div>

</body>
</html>
