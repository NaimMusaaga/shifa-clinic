import React, { useState } from 'react';
import axios from 'axios';
import { API } from '../lib/api';
import { User, Stethoscope, Mail, Lock, ArrowLeft, UserPlus, ChevronRight } from 'lucide-react';

export default function RegisterDoctor({ navigate }) {
  const [formData, setFormData] = useState({ full_name: '', email: '', specialty: '', password: '' });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => setFormData({ ...formData, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      const response = await axios.post(`${API}/register_doctor.php`, formData);
      if (response.data.success) {
        alert('Doktor hesabı oluşturuldu! Giriş yapabilirsiniz.');
        navigate('login-doctor'); 
      } else {
        setError(response.data.message || 'Kayıt başarısız!');
      }
    } catch (err) {
      setError('Sunucu hatası! Lütfen bağlantınızı kontrol edin.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-950 flex items-center justify-center p-6 relative overflow-hidden" dir="ltr">
      <div className="absolute top-[-20%] left-[-10%] w-[50%] h-[50%] bg-blue-900/20 rounded-full blur-[150px]"></div>
      <button onClick={() => navigate('login-doctor')} className="fixed top-8 left-8 flex items-center gap-2 text-slate-400 hover:text-white font-bold group z-50">
        <div className="p-2 bg-slate-900 rounded-xl border border-slate-800 group-hover:border-blue-500 transition-all"><ArrowLeft size={20} /></div>
        <span>Giriş Sayfasına Dön</span>
      </button>
      <div className="w-full max-w-[550px] relative z-10">
        <div className="bg-slate-900/50 backdrop-blur-3xl p-10 md:p-14 rounded-[4rem] border border-slate-800/50 shadow-2xl">
          <div className="flex flex-col items-center mb-10">
            <div className="bg-gradient-to-br from-blue-600 to-blue-400 p-4 rounded-2xl shadow-xl mb-6"><UserPlus className="text-white w-10 h-10" /></div>
            <h2 className="text-3xl font-black text-white tracking-tighter uppercase italic">ŞİFA<span className="text-blue-500">DENT</span></h2>
            <p className="text-blue-400 font-black text-[10px] tracking-[5px] mt-4 uppercase">Yeni Doktor Kaydı</p>
          </div>
          {error && <div className="mb-8 p-4 bg-red-500/10 border border-red-500/20 text-red-400 rounded-2xl text-sm font-bold text-center">{error}</div>}
          <form className="grid grid-cols-1 md:grid-cols-2 gap-6" onSubmit={handleSubmit}>
            <div className="md:col-span-2 space-y-2">
              <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-4">Ad Soyad</label>
              <input type="text" name="full_name" required value={formData.full_name} onChange={handleChange} placeholder="Dr. Naim Musaağa" className="w-full pl-6 pr-6 py-4 bg-slate-950/50 border border-slate-800 rounded-2xl outline-none focus:border-blue-500 text-white transition-all" />
            </div>
            <div className="md:col-span-2 space-y-2">
              <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-4">Uzmanlık Alanı</label>
              <input type="text" name="specialty" required value={formData.specialty} onChange={handleChange} placeholder="Örn: Ortodonti" className="w-full pl-6 pr-6 py-4 bg-slate-950/50 border border-slate-800 rounded-2xl outline-none focus:border-blue-500 text-white transition-all" />
            </div>
            <div className="md:col-span-2 space-y-2">
              <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-4">E-posta</label>
              <input type="email" name="email" required value={formData.email} onChange={handleChange} placeholder="doktor@sifadent.com" className="w-full pl-6 pr-6 py-4 bg-slate-950/50 border border-slate-800 rounded-2xl outline-none focus:border-blue-500 text-white transition-all" />
            </div>
            <div className="md:col-span-2 space-y-2">
              <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-4">Şifre</label>
              <input type="password" name="password" required value={formData.password} onChange={handleChange} placeholder="••••••••" className="w-full pl-6 pr-6 py-4 bg-slate-950/50 border border-slate-800 rounded-2xl outline-none focus:border-blue-500 text-white transition-all" />
            </div>
            <button disabled={loading} className="md:col-span-2 w-full bg-blue-600 text-white py-5 rounded-[2rem] font-black text-lg flex items-center justify-center gap-3 hover:bg-blue-500 transition-all active:scale-95 disabled:opacity-50 mt-4">
              {loading ? 'İşleniyor...' : 'Doktor Hesabı Oluştur'} <ChevronRight size={20} />
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}