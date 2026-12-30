import React, { useState } from 'react';
import axios from 'axios';
import { API } from '../lib/api';
import { 
  User, Mail, Lock, Phone, ArrowLeft, UserPlus, ChevronRight 
} from 'lucide-react';

export default function RegisterPatient({ navigate }) {
  // الحالة (State) لجمع بيانات المدخلات
  const [formData, setFormData] = useState({
    full_name: '',
    email: '',
    phone: '',
    password: ''
  });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  // تحديث البيانات عند الكتابة
  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  // دالة الإرسال
  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      // إرسال البيانات كـ JSON لضمان وصولها بشكل سليم
      const response = await axios.post(`${API}/register_patient.php`, formData);

      if (response.data.success) {
        alert('Hesap başarıyla oluşturuldu! Giriş yapabilirsiniz.');
        navigate('login-patient');
      } else {
        // في حال وجود خطأ من السيرفر (مثل Missing required fields)
        setError(response.data.message || 'Kayıt başarısız!');
        console.log("PHP Response:", response.data);
      }
    } catch (err) {
      setError('Sunucu hatası! Lütfen XAMPP و MySQL تعمل لديك.');
      console.error("Connection Error:", err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#f8fafc] font-sans flex items-center justify-center p-6 relative overflow-hidden" dir="ltr">
      {/* تأثيرات خلفية استباقية */}
      <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-blue-100 rounded-full blur-[120px] opacity-50"></div>
      
      {/* زر العودة */}
      <button onClick={() => navigate('login-patient')} className="fixed top-8 left-8 flex items-center gap-2 text-slate-500 hover:text-blue-600 transition-all font-bold group z-50">
        <div className="p-2 bg-white rounded-xl shadow-sm group-hover:shadow-md transition-all border border-slate-100">
          <ArrowLeft size={20} />
        </div>
        <span>Geri Dön</span>
      </button>

      <div className="w-full max-w-[550px] relative z-10">
        <div className="bg-white/80 backdrop-blur-2xl p-10 md:p-14 rounded-[3.5rem] shadow-2xl shadow-slate-200 border border-white">
          
          {/* الشعار والترويسة */}
          <div className="flex flex-col items-center mb-10">
            <div className="bg-gradient-to-br from-blue-700 to-blue-500 p-4 rounded-2xl shadow-xl mb-4 text-white">
              <UserPlus size={32} />
            </div>
            <h2 className="text-3xl font-black text-slate-900 tracking-tighter uppercase italic">ŞİFA<span className="text-blue-600">DENT</span></h2>
            <p className="text-slate-400 font-bold text-[10px] tracking-[4px] mt-2 uppercase">Yeni Hasta Kaydı</p>
          </div>

          {/* رسالة الخطأ */}
          {error && (
            <div className="mb-6 p-4 bg-red-50 text-red-600 rounded-2xl text-sm font-bold border border-red-100 text-center animate-bounce">
              {error}
            </div>
          )}

          {/* النموذج (Form) */}
          <form className="grid grid-cols-1 md:grid-cols-2 gap-6" onSubmit={handleSubmit}>
            
            {/* الاسم الكامل */}
            <div className="md:col-span-2 space-y-2">
              <label className="text-[10px] font-black text-slate-500 uppercase tracking-widest ml-4">Ad Soyad</label>
              <div className="relative group">
                <div className="absolute left-5 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-blue-600 transition-colors"><User size={18} /></div>
                <input type="text" name="full_name" required value={formData.full_name} onChange={handleChange} placeholder="Naim Musaağa" className="w-full pl-14 pr-6 py-4 bg-slate-50 border border-slate-100 rounded-2xl outline-none focus:border-blue-500 focus:bg-white transition-all font-medium" />
              </div>
            </div>

            {/* البريد الإلكتروني */}
            <div className="space-y-2">
              <label className="text-[10px] font-black text-slate-500 uppercase tracking-widest ml-4">E-posta</label>
              <div className="relative group">
                <div className="absolute left-5 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-blue-600 transition-colors"><Mail size={18} /></div>
                <input type="email" name="email" required value={formData.email} onChange={handleChange} placeholder="naim@example.com" className="w-full pl-14 pr-6 py-4 bg-slate-50 border border-slate-100 rounded-2xl outline-none focus:border-blue-500 focus:bg-white transition-all font-medium" />
              </div>
            </div>

            {/* الهاتف */}
            <div className="space-y-2">
              <label className="text-[10px] font-black text-slate-500 uppercase tracking-widest ml-4">Telefon</label>
              <div className="relative group">
                <div className="absolute left-5 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-blue-600 transition-colors"><Phone size={18} /></div>
                <input type="tel" name="phone" required value={formData.phone} onChange={handleChange} placeholder="05393044489" className="w-full pl-14 pr-6 py-4 bg-slate-50 border border-slate-100 rounded-2xl outline-none focus:border-blue-500 focus:bg-white transition-all font-medium" />
              </div>
            </div>

            {/* كلمة المرور */}
            <div className="md:col-span-2 space-y-2">
              <label className="text-[10px] font-black text-slate-500 uppercase tracking-widest ml-4">Şifre</label>
              <div className="relative group">
                <div className="absolute left-5 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-blue-600 transition-colors"><Lock size={18} /></div>
                <input type="password" name="password" required value={formData.password} onChange={handleChange} placeholder="••••••••" className="w-full pl-14 pr-6 py-4 bg-slate-50 border border-slate-100 rounded-2xl outline-none focus:border-blue-500 focus:bg-white transition-all font-medium" />
              </div>
            </div>

            {/* زر الإرسال */}
            <button disabled={loading} className="md:col-span-2 w-full bg-slate-900 text-white py-5 rounded-3xl font-black text-lg flex items-center justify-center gap-3 hover:bg-blue-600 transition-all shadow-xl active:scale-95 group mt-4 disabled:opacity-50">
              {loading ? 'Kaydediliyor...' : 'Kayıt Ol'} 
              <ChevronRight size={20} className="group-hover:translate-x-1 transition-transform" />
            </button>
          </form>
        </div>
        
        {/* التوقيع السفلي */}
        <p className="text-center mt-10 text-slate-400 text-[10px] font-black tracking-[4px] uppercase">
          © 2026 ŞİFADENT — DEVELOPED BY NAIM
        </p>
      </div>
    </div>
  );
}