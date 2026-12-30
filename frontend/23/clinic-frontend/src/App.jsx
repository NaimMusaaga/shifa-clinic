import { useState, useEffect } from "react";
import { HashRouter, Routes, Route, useNavigate, Navigate } from "react-router-dom";
import Home from "./pages/Home";
import Services from "./pages/Services";
import LoginChoice from "./pages/LoginChoice";
import LoginDoctor from "./pages/LoginDoctor";
import LoginPatient from "./pages/LoginPatient";
import RegisterDoctor from "./pages/RegisterDoctor";
import RegisterPatient from "./pages/RegisterPatient";
import ForgotPassword from "./pages/ForgotPassword";
import ResetPassword from "./pages/ResetPassword";
import DoctorDashboard from "./pages/DoctorDashboard";
import PatientDashboard from "./pages/PatientDashboard";

function AppRoutes() {
  const navigate = useNavigate();
  const [user, setUser] = useState(null);

  // فحص حالة تسجيل الدخول عند تشغيل التطبيق
  useEffect(() => {
    const savedUser = localStorage.getItem('user');
    if (savedUser) {
      setUser(JSON.parse(savedUser));
    }
  }, []);

  // دالة تنقل موحدة تحافظ على نفس الاستدعاءات القديمة (navigate('login-patient')...) بس فوق router حقيقي
  const goTo = (page) => navigate(page === "home" ? "/" : "/" + page);

  const handleLogin = (userData) => {
    setUser(userData);
    goTo(userData.role === "doctor" ? "doctor-dashboard" : "patient-dashboard");
  };

  const handleLogout = () => {
    localStorage.removeItem('user');
    setUser(null);
    goTo("home");
  };

  return (
    <div className="min-h-screen bg-white">
      <Routes>
        <Route path="/" element={<Home navigate={goTo} user={user} onLogout={handleLogout} />} />
        <Route path="/services" element={<Services navigate={goTo} />} />
        <Route path="/login-choice" element={<LoginChoice navigate={goTo} />} />
        <Route path="/login-doctor" element={<LoginDoctor navigate={goTo} setUser={handleLogin} />} />
        <Route path="/login-patient" element={<LoginPatient navigate={goTo} setUser={handleLogin} />} />
        <Route path="/register-doctor" element={<RegisterDoctor navigate={goTo} />} />
        <Route path="/register-patient" element={<RegisterPatient navigate={goTo} />} />
        <Route path="/forgot-password" element={<ForgotPassword navigate={goTo} />} />
        <Route path="/reset-password" element={<ResetPassword navigate={goTo} />} />
        <Route
          path="/doctor-dashboard"
          element={user?.role === "doctor" ? <DoctorDashboard user={user} navigate={goTo} onLogout={handleLogout} /> : <Navigate to="/login-choice" replace />}
        />
        <Route
          path="/patient-dashboard"
          element={user?.role === "patient" ? <PatientDashboard user={user} navigate={goTo} onLogout={handleLogout} /> : <Navigate to="/login-choice" replace />}
        />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </div>
  );
}

export default function App() {
  return (
    <HashRouter>
      <AppRoutes />
    </HashRouter>
  );
}
