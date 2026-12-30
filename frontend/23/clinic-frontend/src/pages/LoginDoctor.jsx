import React, { useState } from 'react';
import axios from 'axios';
import { API } from '../lib/api';
import { ArrowLeft, Stethoscope, ChevronRight, Mail, Lock } from 'lucide-react';

export default function LoginDoctor({ navigate, setUser }) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      const response = await axios.post(`${API}/login.php`, { email, password });
      
      if (response.data.success && response.data.role === "doctor") {
        const userData = { ...response.data.user, role: 'doctor', token: response.data.token };
        localStorage.setItem('user', JSON.stringify(userData));
        setUser(userData); // سيقوم App.jsx بتوجيهك للوحة تحكم الطبيب
      } else {
        setError(response.data.message || 'Hatalı e-posta veya şifre!');
      }
    } catch (err) {
      setError('Sunucu hatası! Lütfen XAMPP و MySQL تعمل لديك.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-950 flex items-center justify-center p-6 relative overflow-hidden" dir="ltr">
      <div className="absolute top-[-20%] left-[-10%] w-[50%] h-[50%] bg-blue-900/20 rounded-full blur-[150px]"></div>
      <button onClick={() => navigate('login-choice')} className="fixed top-8 left-8 flex items-center gap-2 text-slate-400 hover:text-white font-bold group z-50">
        <div className="p-2 bg-slate-900 rounded-xl border border-slate-800 group-hover:border-blue-500 transition-all"><ArrowLeft size={20} /></div>
        <span>Geri Dön</span>
      </button>
      <div className="w-full max-w-[480px] relative z-10">
        <div className="bg-slate-900/50 backdrop-blur-3xl p-10 md:p-14 rounded-[4rem] border border-slate-800/50 shadow-2xl shadow-blue-900/20">
          <div className="flex flex-col items-center mb-10 text-center">
            <div className="bg-gradient-to-br from-blue-600 to-blue-400 p-4 rounded-2xl shadow-2xl mb-6"><Stethoscope className="text-white w-10 h-10" /></div>
            <h2 className="text-3xl font-black text-white tracking-tighter uppercase italic">ŞİFA<span className="text-blue-500">DENT</span></h2>
            <p className="text-blue-400 font-black text-[10px] tracking-[5px] mt-4 uppercase">Doktor Giriş Paneli</p>
          </div>
          {error && <div className="mb-8 p-4 bg-red-500/10 border border-red-500/20 text-red-400 rounded-2xl text-sm font-bold text-center">{error}</div>}
          <form className="space-y-6" onSubmit={handleSubmit}>
            <input type="email" required value={email} onChange={(e) => setEmail(e.target.value)} placeholder="doktor@sifadent.com" className="w-full px-6 py-4 bg-slate-950/50 border border-slate-800 rounded-2xl outline-none focus:border-blue-500 text-white transition-all" />
            <input type="password" required value={password} onChange={(e) => setPassword(e.target.value)} placeholder="••••••••" className="w-full px-6 py-4 bg-slate-950/50 border border-slate-800 rounded-2xl outline-none focus:border-blue-500 text-white transition-all" />
            <button disabled={loading} className="w-full bg-blue-600 text-white py-5 rounded-[2rem] font-black text-lg flex items-center justify-center gap-3 hover:bg-blue-500 transition-all active:scale-95 disabled:opacity-50 mt-4 shadow-xl">
              {loading ? 'İşleniyor...' : 'Panel Girişi'} <ChevronRight size={20} />
            </button>
          </form>
          <div className="mt-6 text-center">
            <button onClick={() => navigate('forgot-password?role=doctor')} className="text-slate-500 font-bold hover:text-blue-400 text-xs">
              Şifrenizi mi unuttunuz?
            </button>
          </div>

          <div className="mt-10 text-center">
            <button onClick={() => navigate('register-doctor')} className="text-blue-400 font-bold hover:text-white uppercase text-[10px] tracking-widest">Yeni Doktor Hesabı Oluştur</button>
          </div>
        </div>
      </div>
    </div>
  );
}