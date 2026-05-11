# 🏥 عيادة الشفاء — Clinic Al-Shifa Frontend

مشروع React لواجهة حجز المواعيد الطبية.

---

## 📁 هيكل الملفات

```
clinic-app/
├── src/
│   ├── pages/
│   │   ├── Home.jsx              ← الصفحة الرئيسية (navbar + slider + services + footer)
│   │   ├── LoginChoice.jsx       ← صفحة اختيار نوع المستخدم
│   │   ├── LoginDoctor.jsx       ← تسجيل دخول الطبيب
│   │   ├── LoginPatient.jsx      ← تسجيل دخول المريض
│   │   ├── RegisterDoctor.jsx    ← تسجيل طبيب جديد
│   │   ├── RegisterPatient.jsx   ← تسجيل مريض جديد
│   │   ├── DoctorDashboard.jsx   ← داشبورد الطبيب
│   │   └── PatientDashboard.jsx  ← داشبورد المريض (حجز المواعيد)
│   ├── App.jsx                   ← التنقل بين الصفحات
│   └── main.jsx
├── index.html
├── package.json
└── vite.config.js
```

---

## ⚙️ الإعداد والتشغيل

### 1. ضع ملفات PHP في مجلد المشروع على الـ server

```
C:/xampp/htdocs/clinic/
├── login.php
├── register_doctor.php
├── register_patient.php
├── get_doctors.php
├── get_doctor_hours.php
├── add_working_hour.php
├── delete_working_hour.php
├── book_appointment_fixed.php
└── db.php
```

### 2. تشغيل المشروع React

```bash
cd clinic-app
npm install
npm run dev
```

سيفتح على `http://localhost:5173`

---

## 🔗 API Endpoints المستخدمة

| الملف                      | الوصف                          |
|---------------------------|-------------------------------|
| `login.php`               | تسجيل دخول الطبيب والمريض      |
| `register_doctor.php`     | تسجيل طبيب جديد (FormData)    |
| `register_patient.php`    | تسجيل مريض جديد (JSON)        |
| `get_doctors.php`         | جلب قائمة الأطباء              |
| `get_doctor_hours.php`    | جلب مواعيد طبيب + المتاح منها |
| `add_working_hour.php`    | إضافة موعد عمل للطبيب         |
| `delete_working_hour.php` | حذف موعد عمل                  |
| `book_appointment_fixed.php` | حجز موعد (JSON)            |

---

## 🎨 الميزات

### الصفحة الرئيسية
- Navbar ثابت مع روابط التنقل
- Slider تلقائي بـ 3 شرائح مع أزرار تنقل
- إحصائيات العيادة
- قسم الخدمات (6 تخصصات) بتصميم كروت
- قسم CTA "احجز بسرعة"
- Footer مع معلومات التواصل وروابط التواصل الاجتماعي

### تسجيل الدخول
- صفحة اختيار الدور (طبيب / مريض)
- تحقق تلقائي من نوع الحساب

### داشبورد الطبيب
- عرض جميع مواعيد العمل مقسمة حسب الأيام
- إضافة مواعيد جديدة (اليوم + الساعة)
- حذف المواعيد
- عداد المواعيد المتاحة

### داشبورد المريض
- قائمة بجميع الأطباء مع التخصص
- عرض المواعيد المتاحة للطبيب المختار
- شريط تقدم الحجز (اختيار طبيب → اختيار موعد → تأكيد)
- تأكيد الحجز مع رسالة نجاح/خطأ
