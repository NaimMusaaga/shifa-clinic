import { useState, useEffect } from "react";
import Home from "./pages/Home";
import Services from "./pages/Services"; // تأكد من إنشاء هذا الملف في مجلد pages
import LoginChoice from "./pages/LoginChoice";
import LoginDoctor from "./pages/LoginDoctor";
import LoginPatient from "./pages/LoginPatient";
import RegisterDoctor from "./pages/RegisterDoctor";
import RegisterPatient from "./pages/RegisterPatient";
import DoctorDashboard from "./pages/DoctorDashboard";
import PatientDashboard from "./pages/PatientDashboard";

export default function App() {
  const [page, setPage] = useState("home");
  const [user, setUser] = useState(null); 

  // فحص حالة تسجيل الدخول عند تشغيل التطبيق
  useEffect(() => {
    const savedUser = localStorage.getItem('user');
    if (savedUser) {
      const parsedUser = JSON.parse(savedUser);
      setUser(parsedUser);
      // توجيه المستخدم المسجل دخولاً للوحة التحكم تلقائياً
      setPage(parsedUser.role === "doctor" ? "doctor-dashboard" : "patient-dashboard");
    }
  }, []);

  const navigate = (p) => setPage(p);

  // دالة تسجيل الدخول الموحدة
  const handleLogin = (userData) => {
    setUser(userData);
    if (userData.role === "doctor") {
      setPage("doctor-dashboard");
    } else {
      setPage("patient-dashboard");
    }
  };

  const handleLogout = () => {
    localStorage.removeItem('user'); 
    setUser(null);
    setPage("home");
  };

  return (
    <div className="min-h-screen bg-white">
      {/* عرض الصفحات بناءً على الحالة (Conditional Rendering) */}
      
      {page === "home" && (
        <Home navigate={navigate} user={user} onLogout={handleLogout} />
      )}

      {/* إضافة صفحة الخدمات الجديدة هنا */}
      {page === "services" && (
        <Services navigate={navigate} />
      )}
      
      {page === "login-choice" && (
        <LoginChoice navigate={navigate} />
      )}
      
      {page === "login-doctor" && (
        <LoginDoctor navigate={navigate} setUser={handleLogin} />
      )}
      
      {page === "login-patient" && (
        <LoginPatient navigate={navigate} setUser={handleLogin} />
      )}
      
      {page === "register-doctor" && (
        <RegisterDoctor navigate={navigate} />
      )}
      
      {page === "register-patient" && (
        <RegisterPatient navigate={navigate} />
      )}
      
      {page === "doctor-dashboard" && user && (
        <DoctorDashboard user={user} navigate={navigate} onLogout={handleLogout} />
      )}
      
      {page === "patient-dashboard" && user && (
        <PatientDashboard user={user} navigate={navigate} onLogout={handleLogout} />
      )}
    </div>
  );
}