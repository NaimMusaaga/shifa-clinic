<?php
// عرض الأخطاء
ini_set('display_errors', 1);
ini_set('display_startup_errors', 1);
error_reporting(E_ALL);

// الاتصال بقاعدة البيانات
$servername = "localhost";
$username = "root";
$password = "";
$database = "clinic_db";

$conn = new mysqli($servername, $username, $password, $database);
if ($conn->connect_error) {
    die("Veritabanı bağlantı hatası: " . $conn->connect_error);
}

session_start();

$message = "";

if ($_SERVER["REQUEST_METHOD"] == "POST") {
    $email = $_POST['email'];
    $password = $_POST['password'];

    $stmt = $conn->prepare("SELECT * FROM doctors WHERE email = ?");
    $stmt->bind_param("s", $email);
    $stmt->execute();
    $result = $stmt->get_result();

    if ($result->num_rows == 1) {
        $doctor = $result->fetch_assoc();
        if ($doctor['password'] === $password) {
            // Set session and redirect to doctor dashboard
            session_regenerate_id(true);
            $_SESSION['doctor_id'] = $doctor['doctor_id'];
            $_SESSION['full_name'] = $doctor['full_name'];
            // Redirect to panel
            header("Location: doctor_panel.php");
            exit();
        } else {
            $message = "<span style='color:red;'>Yanlış şifre!</span>";
        }
    } else {
        $message = "<span style='color:red;'>Bu e-posta ile kayıtlı doktor bulunamadı!</span>";
    }
}
?>

<!DOCTYPE html>
<html lang="tr">
<head>
    <meta charset="UTF-8">
    <title>Doktor Girişi</title>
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
    <h2>Doktor Girişi</h2>

    <?php echo $message; ?>

    <form method="POST" action="">
        <input type="email" name="email" placeholder="E-posta" required><br>
        <input type="password" name="password" placeholder="Şifre" required><br>
        <button type="submit">Giriş Yap</button>
    </form>

    <div class="links">
        <p><a href="forgot_password_doctor.php">Şifrenizi mi unuttunuz?</a></p>
        <p>Hesabınız yok mu? <a href="register_doctor.php">Hesap oluşturun</a></p>
    </div>
</div>

</body>
</html>
