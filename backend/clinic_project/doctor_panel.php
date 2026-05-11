<?php
// عرض الأخطاء (احذفها بالإنتاج)
ini_set('display_errors', 1);
ini_set('display_startup_errors', 1);
error_reporting(E_ALL);

// بدء الجلسة وفحص دخول الطبيب
session_start();
if (!isset($_SESSION['doctor_id'])) {
    header("Location: login_doctor.php");
    exit();
}
$doctor_id = (int) $_SESSION['doctor_id'];

// اتصال بقاعدة البيانات
$conn = new mysqli("localhost", "root", "", "clinic_db");
if ($conn->connect_error) {
    die("Veritabanı bağlantı hatası: " . $conn->connect_error);
}

// تحقق إضافي: تأكد أن الـ doctor_id في الجلسة يعود لطبيب موجود فعلاً
if ($doctor_id <= 0) {
    session_unset();
    session_destroy();
    header("Location: login_doctor.php");
    exit();
}
$verify = $conn->prepare("SELECT doctor_id FROM doctors WHERE doctor_id = ?");
$verify->bind_param("i", $doctor_id);
$verify->execute();
$verify->store_result();
if ($verify->num_rows === 0) {
    // جلسة غير صالحة -> إنهاء الجلسة وإعادة التوجيه لتسجيل الدخول
    $verify->close();
    session_unset();
    session_destroy();
    header("Location: login_doctor.php");
    exit();
}
$verify->close();

$message = "";

/* ---------------------------
   معالجة: إضافة / حذف مواعيد العمل
   --------------------------- */

// إضافة وقت جديد (يمكن إضافة عدة أوقات لنفس اليوم)
if (isset($_POST['add_schedule'])) {
    $day = $_POST['day_of_week'] ?? '';
    $start_raw = $_POST['start_time'] ?? '';
    // normalize start time to HH:MM:SS so comparisons match DB stored format
    $start = $start_raw !== '' ? date('H:i:s', strtotime($start_raw)) : '';

    // تحقق بسيط على المدخلات
    if ($day === '' || $start === '') {
        $message = "<span style='color:red;'>Lütfen tüm alanları doldurun.</span>";
    } else {
        // اجعل كل موعد مدته ساعة واحدة: احسب end_time تلقائياً
        $end = date('H:i:s', strtotime($start . ' +1 hour'));

        // منع التداخل: تحقق إن الفترة الجديدة لا تتقاطع مع أي فترة موجودة لنفس اليوم
        // شرط التداخل: NOT (existing.end_time <= new.start OR existing.start_time >= new.end)
        $check = $conn->prepare("SELECT work_id FROM doctor_working_hours WHERE doctor_id = ? AND day_of_week = ? AND NOT (end_time <= ? OR start_time >= ?)");
        $check->bind_param("isss", $doctor_id, $day, $start, $end);
        $check->execute();
        $check->store_result();

        if ($check->num_rows > 0) {
            $message = "<span style='color:red;'>Ekleme başarısız: Bu randevu mevcut bir randevu ile çakışıyor.</span>";
        } else {
            $stmt = $conn->prepare("INSERT INTO doctor_working_hours (doctor_id, day_of_week, start_time, end_time) VALUES (?, ?, ?, ?)");
            $stmt->bind_param("isss", $doctor_id, $day, $start, $end);
            if ($stmt->execute()) {
                $message = "<span style='color:green;'>Çalışma saati eklendi (süre: 1 saat).</span>";
            } else {
                $message = "<span style='color:red;'>Ekleme başarısız: " . htmlspecialchars($stmt->error) . "</span>";
            }
            $stmt->close();
        }
        $check->close();
    }
}

// حذف يوم عمل
if (isset($_GET['delete']) && is_numeric($_GET['delete'])) {
    $work_id = (int) $_GET['delete'];
    $stmt = $conn->prepare("DELETE FROM doctor_working_hours WHERE work_id = ? AND doctor_id = ?");
    $stmt->bind_param("ii", $work_id, $doctor_id);
    $stmt->execute();
    $stmt->close();
    $message = "<span style='color:orange;'>Kayıt silindi.</span>";
}

/* ---------------------------
   معالجة: طلبات تعديل حالة الموعد (confirm / cancel)
   --------------------------- */
if (isset($_GET['action']) && isset($_GET['appointment_id']) && is_numeric($_GET['appointment_id'])) {
    $action = $_GET['action'];
    $appointment_id = (int) $_GET['appointment_id'];

    if (in_array($action, ['confirm', 'cancel'])) {
        $new_status = ($action === 'confirm') ? 'confirmed' : 'cancelled';

        // تأكد إن الموعد فعلاً ينتمي لهذا الطبيب قبل التحديث
        $check = $conn->prepare("SELECT appointment_id FROM appointments WHERE appointment_id = ? AND doctor_id = ?");
        $check->bind_param("ii", $appointment_id, $doctor_id);
        $check->execute();
        $check->store_result();

        if ($check->num_rows > 0) {
            $upd = $conn->prepare("UPDATE appointments SET status = ? WHERE appointment_id = ? AND doctor_id = ?");
            $upd->bind_param("sii", $new_status, $appointment_id, $doctor_id);
            if ($upd->execute()) {
                $message = "<span style='color:green;'>Randevu durumu güncellendi.</span>";
            } else {
                $message = "<span style='color:red;'>Durum güncellenemedi.</span>";
            }
            $upd->close();
        } else {
            $message = "<span style='color:red;'>Geçersiz işlem.</span>";
        }
        $check->close();
    }
}

/* ---------------------------
   جلب جداول العمل والحجوزات
   --------------------------- */

// جلب كل أيام العمل الخاصة بالطبيب
$schedules_stmt = $conn->prepare("SELECT work_id, day_of_week, start_time, end_time FROM doctor_working_hours WHERE doctor_id = ? ORDER BY FIELD(day_of_week, 'Monday','Tuesday','Wednesday','Thursday','Friday','Saturday','Sunday')");
$schedules_stmt->bind_param("i", $doctor_id);
$schedules_stmt->execute();
$schedules = $schedules_stmt->get_result();

// تاريخ افتراضي للعرض: بكرا
$selected_date = $_GET['date'] ?? date('Y-m-d', strtotime('+1 day'));

// جلب الحجوزات لذلك التاريخ للطبيب الحالي مع اسم المريض
$appointments_stmt = $conn->prepare("
    SELECT a.appointment_id, a.appointment_date, a.appointment_time, a.status, p.full_name AS patient_name, p.email AS patient_email
    FROM appointments a
    JOIN patients p ON a.patient_id = p.patient_id
    WHERE a.doctor_id = ? AND a.appointment_date = ?
    ORDER BY a.appointment_time
");
$appointments_stmt->bind_param("is", $doctor_id, $selected_date);
$appointments_stmt->execute();
$appointments = $appointments_stmt->get_result();

// ====== بناء بيانات للحجوزات للأسبوع السابق والأسبوع القادم ======
// حساب النطاق الزمني
$today = date('Y-m-d');
$prev_start = date('Y-m-d', strtotime($today . ' -7 days'));
$next_end = date('Y-m-d', strtotime($today . ' +6 days'));

// جلب جميع الحجوزات ضمن النطاق مرة واحدة لتحسين الأداء
$range_stmt = $conn->prepare("SELECT a.appointment_date, a.appointment_time, a.status, p.full_name AS patient_name
    FROM appointments a
    JOIN patients p ON a.patient_id = p.patient_id
    WHERE a.doctor_id = ? AND a.appointment_date BETWEEN ? AND ?");
$range_stmt->bind_param('iss', $doctor_id, $prev_start, $next_end);
$range_stmt->execute();
$range_res = $range_stmt->get_result();

$appts = []; // indexed by date => time => row
while ($r = $range_res->fetch_assoc()) {
    $d = $r['appointment_date'];
    $t = date('H:i:s', strtotime($r['appointment_time']));
    if (!isset($appts[$d]))
        $appts[$d] = [];
    $appts[$d][$t] = $r; // contains patient_name and status
}

// جلب ساعات عمل الطبيب كاملة لبناء الفترات لكل يوم من أيام الأسبوع
$work_stmt = $conn->prepare("SELECT day_of_week, start_time, end_time FROM doctor_working_hours WHERE doctor_id = ?");
$work_stmt->bind_param('i', $doctor_id);
$work_stmt->execute();
$work_res = $work_stmt->get_result();
$work_by_day = [];
while ($w = $work_res->fetch_assoc()) {
    $day = $w['day_of_week'];
    if (!isset($work_by_day[$day]))
        $work_by_day[$day] = [];
    $work_by_day[$day][] = $w; // may be multiple ranges per day
}

// خريطة أسماء الأيام بالتركي (من الإنجليزية)
$weekday_tr = [
    'Monday' => 'Pazartesi',
    'Tuesday' => 'Salı',
    'Wednesday' => 'Çarşamba',
    'Thursday' => 'Perşembe',
    'Friday' => 'Cuma',
    'Saturday' => 'Cumartesi',
    'Sunday' => 'Pazar',
];


?>
<!DOCTYPE html>
<html lang="tr">

<head>
    <meta charset="UTF-8">
    <title>Doktor Paneli - Çalışma Saatleri & Randevular</title>
    <style>
        body {
            font-family: Arial, sans-serif;
            background: #eef1f5;
            padding: 30px;
        }

        h2 {
            text-align: center;
            color: #333;
        }

        .container {
            display: flex;
            gap: 30px;
            justify-content: center;
            align-items: flex-start;
        }

        .card {
            background: #fff;
            padding: 20px;
            border-radius: 8px;
            box-shadow: 0 0 8px rgba(0, 0, 0, 0.08);
        }

        form select,
        form input,
        form button {
            display: block;
            width: 100%;
            margin: 8px 0;
            padding: 8px;
            border-radius: 6px;
            border: 1px solid #ccc;
        }

        table {
            border-collapse: collapse;
            width: 100%;
            margin-top: 12px;
        }

        th,
        td {
            padding: 8px 10px;
            border: 1px solid #ddd;
            text-align: left;
        }

        th {
            background: #007bff;
            color: #fff;
        }

        .small {
            width: 300px;
        }

        .msg {
            text-align: center;
            margin: 10px 0;
        }

        .actions a {
            margin-right: 8px;
            color: #007bff;
            text-decoration: none;
        }
    </style>
</head>

<body>

    <h2>Doktor Paneli</h2>
    <div class="msg"><?php echo $message; ?></div>

    <div class="container">
        <!-- قسم إدارة ساعات العمل -->
        <div class="card small">
            <h3>Çalışma Saatleri Ekle</h3>
            <form method="POST" action="">
                <label>Gün</label>
                <select name="day_of_week" required>
                    <option value="">Seçiniz</option>
                    <option value="Monday">Pazartesi</option>
                    <option value="Tuesday">Salı</option>
                    <option value="Wednesday">Çarşamba</option>
                    <option value="Thursday">Perşembe</option>
                    <option value="Friday">Cuma</option>
                    <option value="Saturday">Cumartesi</option>
                    <option value="Sunday">Pazar</option>
                </select>

                <label>Başlangıç Saati (süre: 1 saat)</label>
                <input type="time" name="start_time" required>

                <p style="font-size:13px;color:#555;margin-top:6px;">Her kayıt 1 saatlik bir randevuyu temsil eder. Aynı
                    gün için birden fazla randevu ekleyebilirsiniz.</p>

                <button type="submit" name="add_schedule">Ekle</button>
            </form>

            <h4 style="margin-top:18px;">Eklenmiş Günler</h4>
            <table>
                <tr>
                    <th>Gün</th>
                    <th>Başlangıç</th>
                    <th>Bitiş</th>
                    <th>İşlem</th>
                </tr>
                <?php while ($row = $schedules->fetch_assoc()): ?>
                    <tr>
                        <td><?php echo htmlspecialchars($weekday_tr[$row['day_of_week']] ?? $row['day_of_week']); ?></td>
                        <td><?php echo htmlspecialchars($row['start_time']); ?></td>
                        <td><?php echo htmlspecialchars($row['end_time']); ?></td>
                        <td><a href="?delete=<?php echo (int) $row['work_id']; ?>"
                                onclick="return confirm('Silmek istediğinden emin misin?')">Sil</a></td>
                    </tr>
                <?php endwhile; ?>
            </table>
        </div>

        <!-- قسم عرض الحجوزات -->
        <div class="card" style="min-width:600px;">
            <h3>Randevular - Tarih Seç</h3>
            <form method="GET" action="">
                <!-- احفظ أن doctor_id في السيشن، لذلك هنا نرسل فقط التاريخ -->
                <label>Görüntülenecek Tarih</label>
                <input type="date" name="date" value="<?php echo htmlspecialchars($selected_date); ?>">
                <button type="submit">Göster</button>
            </form>

            <h4 style="margin-top:12px;">Seçilen Tarih: <?php echo htmlspecialchars($selected_date); ?></h4>

            <table>
                <tr>
                    <th>Saat</th>
                    <th>Hasta</th>
                    <th>E-posta</th>
                    <th>Durum</th>
                    <th>Aksiyon</th>
                </tr>
                <?php if ($appointments->num_rows === 0): ?>
                    <tr>
                        <td colspan="5" style="text-align:center;">Bu tarihte randevu yok.</td>
                    </tr>
                <?php else: ?>
                    <?php while ($a = $appointments->fetch_assoc()): ?>
                        <tr>
                            <td><?php echo htmlspecialchars($a['appointment_time']); ?></td>
                            <td><?php echo htmlspecialchars($a['patient_name']); ?></td>
                            <td><?php echo htmlspecialchars($a['patient_email']); ?></td>
                            <td><?php echo htmlspecialchars($a['status']); ?></td>
                            <td class="actions">
                                <?php if ($a['status'] !== 'confirmed'): ?>
                                    <a href="?action=confirm&appointment_id=<?php echo (int) $a['appointment_id']; ?>">Onayla</a>
                                <?php endif; ?>
                                <?php if ($a['status'] !== 'cancelled'): ?>
                                    <a href="?action=cancel&appointment_id=<?php echo (int) $a['appointment_id']; ?>"
                                        onclick="return confirm('Randevuyu iptal etmek istediğinize emin misiniz?')">İptal</a>
                                <?php endif; ?>
                            </td>
                        </tr>
                    <?php endwhile; ?>
                <?php endif; ?>
            </table>
        </div>
    </div>

    <!-- Haftalık genel bakış: geçen hafta ve gelecek hafta -->
    <div style="max-width:1000px;margin:20px auto;">
        <div class="card">
            <h3>Haftalık Genel Bakış: Geçmiş ve Gelecek Randevular</h3>
            <p style="color:#555;">Bu bölüm, kayıtlı çalışma saatlerine göre geçmiş ve gelecek haftanın her günü için
                randevuları gösterir. Bir saatte randevu yoksa "Bu saatte randevu yok." gösterilecektir.</p>

            <div style="display:flex;gap:20px;flex-wrap:wrap;">
                <!-- Geçen hafta -->
                <div style="flex:1;min-width:420px;">
                    <h4>Geçen Hafta (<?php echo htmlspecialchars($prev_start); ?> -
                        <?php echo date('Y-m-d', strtotime($today . ' -1 day')); ?>)
                    </h4>
                    <?php
                    // أيام الأسبوع السابقة
                    for ($i = 7; $i >= 1; $i--) {
                        $d = date('Y-m-d', strtotime($today . " -{$i} days"));
                        $dow = date('l', strtotime($d));
                        echo '<div style="border-top:1px solid #eee;padding:8px 0;">';
                        echo '<strong>' . htmlspecialchars($weekday_tr[$dow] ?? $dow) . ' - ' . htmlspecialchars($d) . '</strong>';

                        // تحقق من وجود ساعات عمل لليوم
                        if (isset($work_by_day[$dow])) {
                            foreach ($work_by_day[$dow] as $range) {
                                // حساب الفترات على أساس ساعة
                                $startMin = intval(explode(':', $range['start_time'])[0]) * 60 + intval(explode(':', $range['start_time'])[1] ?? 0);
                                $endMin = intval(explode(':', $range['end_time'])[0]) * 60 + intval(explode(':', $range['end_time'])[1] ?? 0);
                                echo '<table style="width:100%;margin-top:6px;" class="small"><tr><th>Saat</th><th>Durum</th></tr>';
                                for ($m = $startMin; $m < $endMin; $m += 60) {
                                    $hh = str_pad(floor($m / 60), 2, '0', STR_PAD_LEFT);
                                    $mm = str_pad($m % 60, 2, '0', STR_PAD_LEFT);
                                    $time = $hh . ':' . $mm . ':00';
                                    echo '<tr><td>' . substr($time, 0, 5) . '</td>';
                                    if (isset($appts[$d]) && isset($appts[$d][$time])) {
                                        $info = $appts[$d][$time];
                                        echo '<td>' . htmlspecialchars($info['patient_name']) . ' (' . htmlspecialchars($info['status']) . ')</td>';
                                    } else {
                                        echo '<td style="color:#c00;">Bu saatte randevu yok.</td>';
                                    }
                                    echo '</tr>';
                                }
                                echo '</table>';
                            }
                        } else {
                            echo '<div style="color:#666;margin-top:6px;">Bu gün için kayıtlı çalışma saati yok.</div>';
                        }

                        echo '</div>';
                    }
                    ?>
                </div>

                <!-- Gelecek hafta -->
                <div style="flex:1;min-width:420px;">
                    <h4>Gelecek Hafta (<?php echo htmlspecialchars($today); ?> -
                        <?php echo htmlspecialchars($next_end); ?>)
                    </h4>
                    <?php
                    for ($i = 0; $i <= 6; $i++) {
                        $d = date('Y-m-d', strtotime($today . " +{$i} days"));
                        $dow = date('l', strtotime($d));
                        echo '<div style="border-top:1px solid #eee;padding:8px 0;">';
                        echo '<strong>' . htmlspecialchars($weekday_tr[$dow] ?? $dow) . ' - ' . htmlspecialchars($d) . '</strong>';

                        if (isset($work_by_day[$dow])) {
                            foreach ($work_by_day[$dow] as $range) {
                                $startMin = intval(explode(':', $range['start_time'])[0]) * 60 + intval(explode(':', $range['start_time'])[1] ?? 0);
                                $endMin = intval(explode(':', $range['end_time'])[0]) * 60 + intval(explode(':', $range['end_time'])[1] ?? 0);
                                echo '<table style="width:100%;margin-top:6px;" class="small"><tr><th>Saat</th><th>Durum</th></tr>';
                                for ($m = $startMin; $m < $endMin; $m += 60) {
                                    $hh = str_pad(floor($m / 60), 2, '0', STR_PAD_LEFT);
                                    $mm = str_pad($m % 60, 2, '0', STR_PAD_LEFT);
                                    $time = $hh . ':' . $mm . ':00';
                                    echo '<tr><td>' . substr($time, 0, 5) . '</td>';
                                    if (isset($appts[$d]) && isset($appts[$d][$time])) {
                                        $info = $appts[$d][$time];
                                        echo '<td>' . htmlspecialchars($info['patient_name']) . ' (' . htmlspecialchars($info['status']) . ')</td>';
                                    } else {
                                        echo '<td style="color:#c00;">Bu saatte randevu yok.</td>';
                                    }
                                    echo '</tr>';
                                }
                                echo '</table>';
                            }
                        } else {
                            echo '<div style="color:#666;margin-top:6px;">Bu gün için kayıtlı çalışma saati yok.</div>';
                        }

                        echo '</div>';
                    }
                    ?>
                </div>
            </div>
        </div>
    </div>

</body>

</html>