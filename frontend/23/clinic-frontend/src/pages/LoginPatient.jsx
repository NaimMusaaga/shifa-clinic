import React, { useState } from 'react';
import axios from 'axios';
import { API } from '../lib/api';
import { Mail, Lock, ArrowLeft, ShieldCheck, ChevronRight, UserPlus } from 'lucide-react';

export default function LoginPatient({ navigate, setUser }) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      // ÖNEMLİ: URL'nin doğruluğundan emin ol (clinic_project klasörü)
      const response = await axios.post(`${API}/login.php`, {
        email: email,
        password: password
      });

      if (response.data.success) {
        // Kullanıcı rolüne göre yönlendirme yap
        if (response.data.role === "patient") {
          const userData = { ...response.data.user, role: 'patient', token: response.data.token };
          localStorage.setItem('user', JSON.stringify(userData));
          setUser(userData);
          navigate('home'); // Veya 'patient-dashboard'
        } else {
          setError("Bu panel sadece hastalar içindir.");
        }
      } else {
        setError(response.data.message || 'Giriş başarısız!');
      }
    } catch (err) {
      // Hata detayını kopyala yapıştır yaparak görebilmek için console.error ekledim
      console.error("Hata Detayı:", err);
      setError('Sunucuya bağlanılamadı! Lütfen XAMPP ve login.php dosyasını kontrol edin.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#f8fafc] flex items-center justify-center p-6 relative overflow-hidden">
      <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-blue-100 rounded-full blur-[120px] opacity-50"></div>
      
      <button onClick={() => navigate('login-choice')} className="fixed top-8 left-8 flex items-center gap-2 text-slate-500 hover:text-blue-600 font-bold group z-50">
        <div className="p-2 bg-white rounded-xl shadow-sm group-hover:shadow-md border border-slate-100">
          <ArrowLeft size={20} />
        </div>
        <span>Geri Dön</span>
      </button>

      <div className="w-full max-w-[480px] relative z-10">
        <div className="bg-white/80 backdrop-blur-2xl p-10 md:p-14 rounded-[3.5rem] shadow-2xl border border-white">
          <div className="flex flex-col items-center mb-10">
            <div className="bg-gradient-to-br from-blue-700 to-blue-500 p-4 rounded-2xl shadow-xl mb-4">
              <ShieldCheck className="text-white w-8 h-8" />
            </div>
            <h2 className="text-3xl font-black text-slate-900 tracking-tighter uppercase italic">ŞİFA<span className="text-blue-600">DENT</span></h2>
            <p className="text-slate-400 font-bold text-[10px] tracking-[4px] mt-2">Hasta Giriş Paneli</p>
          </div>

          {error && <div className="mb-6 p-4 bg-red-50 text-red-600 rounded-2xl text-sm font-bold border border-red-100 text-center">{error}</div>}

          <form className="space-y-6" onSubmit={handleSubmit}>
            <div className="space-y-2">
              <label className="text-xs font-black text-slate-500 uppercase tracking-widest ml-4">E-posta</label>
              <input 
                type="email" 
                required 
                value={email} 
                onChange={(e) => setEmail(e.target.value)} 
                placeholder="name@example.com" 
                className="w-full px-6 py-5 bg-slate-50 border border-slate-100 rounded-3xl outline-none focus:border-blue-500 focus:bg-white transition-all font-medium" 
              />
            </div>

            <div className="space-y-2">
              <label className="text-xs font-black text-slate-500 uppercase tracking-widest ml-4">Şifre</label>
              <input 
                type="password" 
                required 
                value={password} 
                onChange={(e) => setPassword(e.target.value)} 
                placeholder="••••••••" 
                className="w-full px-6 py-5 bg-slate-50 border border-slate-100 rounded-3xl outline-none focus:border-blue-500 focus:bg-white transition-all font-medium" 
              />
            </div>

            <button disabled={loading} className="w-full bg-slate-900 text-white py-5 rounded-3xl font-black text-lg flex items-center justify-center gap-3 hover:bg-blue-600 transition-all shadow-xl active:scale-95 disabled:opacity-50 mt-4">
              {loading ? 'Giriş Yapılıyor...' : 'Giriş Yap'} <ChevronRight size={20} />
            </button>
          </form>

          <div className="mt-6 text-center">
            <button onClick={() => navigate('forgot-password?role=patient')} className="text-slate-400 font-bold hover:text-blue-600 text-xs">
              Şifreni mi unuttun?
            </button>
          </div>

          <div className="mt-10 pt-8 border-t border-slate-100 text-center">
            <button onClick={() => navigate('register-patient')} className="text-blue-600 font-black hover:text-blue-700 uppercase text-xs tracking-widest flex items-center gap-2 mx-auto">
              <UserPlus size={18} /> Yeni Hesap Oluştur
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}