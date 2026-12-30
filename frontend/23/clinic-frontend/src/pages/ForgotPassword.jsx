import React, { useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import axios from 'axios';
import { API } from '../lib/api';
import { Mail, ArrowLeft, KeyRound, ChevronRight } from 'lucide-react';

export default function ForgotPassword({ navigate }) {
  const [searchParams] = useSearchParams();
  const role = searchParams.get('role') === 'doctor' ? 'doctor' : 'patient';

  const [email, setEmail] = useState('');
  const [sent, setSent] = useState(false);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const endpoint = role === 'doctor' ? 'forgot_password_doctor.php' : 'forgot_password.php';

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      const response = await axios.post(`${API}/${endpoint}`, { email });
      if (response.data.success) {
        setSent(true);
      } else {
        setError(response.data.message || 'Bir hata oluştu');
      }
    } catch (err) {
      setError('Sunucuya bağlanılamadı. Lütfen tekrar deneyin.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#f8fafc] flex items-center justify-center p-6 relative overflow-hidden" dir="ltr">
      <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-blue-100 rounded-full blur-[120px] opacity-50"></div>

      <button onClick={() => navigate(role === 'doctor' ? 'login-doctor' : 'login-patient')} className="fixed top-8 left-8 flex items-center gap-2 text-slate-500 hover:text-blue-600 font-bold group z-50">
        <div className="p-2 bg-white rounded-xl shadow-sm group-hover:shadow-md border border-slate-100">
          <ArrowLeft size={20} />
        </div>
        <span>Geri Dön</span>
      </button>

      <div className="w-full max-w-[480px] relative z-10">
        <div className="bg-white/80 backdrop-blur-2xl p-10 md:p-14 rounded-[3.5rem] shadow-2xl border border-white">
          <div className="flex flex-col items-center mb-10 text-center">
            <div className="bg-gradient-to-br from-blue-700 to-blue-500 p-4 rounded-2xl shadow-xl mb-4">
              <KeyRound className="text-white w-8 h-8" />
            </div>
            <h2 className="text-3xl font-black text-slate-900 tracking-tighter uppercase italic">ŞİFA<span className="text-blue-600">DENT</span></h2>
            <p className="text-slate-400 font-bold text-[10px] tracking-[4px] mt-2 uppercase">Şifremi Unuttum {role === 'doctor' ? '(Doktor)' : '(Hasta)'}</p>
          </div>

          {error && <div className="mb-6 p-4 bg-red-50 text-red-600 rounded-2xl text-sm font-bold border border-red-100 text-center">{error}</div>}

          {sent ? (
            <div className="p-6 bg-emerald-50 border border-emerald-100 text-emerald-700 rounded-3xl text-center font-bold">
              Bu e-posta sistemde kayıtlıysa, şifre sıfırlama bağlantısı gönderildi. Gelen kutunuzu kontrol edin.
            </div>
          ) : (
            <form className="space-y-6" onSubmit={handleSubmit}>
              <div className="space-y-2">
                <label className="text-xs font-black text-slate-500 uppercase tracking-widest ml-4">E-posta</label>
                <div className="relative">
                  <div className="absolute left-5 top-1/2 -translate-y-1/2 text-slate-400"><Mail size={18} /></div>
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="name@example.com"
                    className="w-full pl-14 pr-6 py-5 bg-slate-50 border border-slate-100 rounded-3xl outline-none focus:border-blue-500 focus:bg-white transition-all font-medium"
                  />
                </div>
              </div>

              <button disabled={loading} className="w-full bg-slate-900 text-white py-5 rounded-3xl font-black text-lg flex items-center justify-center gap-3 hover:bg-blue-600 transition-all shadow-xl active:scale-95 disabled:opacity-50 mt-4">
                {loading ? 'Gönderiliyor...' : 'Sıfırlama Bağlantısı Gönder'} <ChevronRight size={20} />
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
