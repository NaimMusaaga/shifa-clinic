<?php
$servername = "localhost";
$username = "root";
$password = "";
$database = "clinic_db";

$conn = new mysqli($servername, $username, $password, $database);

if ($conn->connect_error) {
    die("فشل الاتصال بقاعدة البيانات: " . $conn->connect_error);
} 
?>
