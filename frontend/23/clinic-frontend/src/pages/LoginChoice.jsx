import React from 'react';
import { 
  User, 
  Stethoscope, 
  ArrowLeft, 
  ShieldCheck,
  CalendarCheck,
  ChevronRight
} from 'lucide-react';

export default function LoginChoice({ navigate }) {
  return (
    <div className="min-h-screen bg-[#f8fafc] font-sans flex flex-col items-center justify-center p-6" dir="ltr">
      
      {/* زر العودة */}
      <button 
        onClick={() => navigate('home')}
        className="fixed top-8 left-8 flex items-center gap-2 text-slate-500 hover:text-blue-600 transition-all font-bold group"
      >
        <div className="p-2 bg-white rounded-xl shadow-sm group-hover:shadow-md transition-all">
          <ArrowLeft size={20} />
        </div>
        <span>Ana Sayfaya Dön</span>
      </button>

      {/* الشعار */}
      <div className="flex items-center gap-3 mb-12">
        <div className="bg-gradient-to-br from-blue-700 to-blue-500 p-3 rounded-2xl shadow-xl shadow-blue-200">
          <ShieldCheck className="text-white w-8 h-8" />
        </div>
        <span className="text-3xl font-black tracking-tighter text-slate-900 uppercase italic">ŞİFA<span className="text-blue-600">DENT</span></span>
      </div>

      <div className="max-w-4xl w-full text-center mb-16">
        <h1 className="text-4xl md:text-6xl font-black text-slate-900 mb-4 tracking-tight leading-tight">Randevu Sistemi</h1>
        <p className="text-slate-500 font-bold tracking-[3px] uppercase text-xs">Giriş Türünüzü Seçin</p>
      </div>

      {/* الكروت */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-10 w-full max-w-5xl">
        
        {/* كرت المريض */}
        <div 
          onClick={() => navigate('login-patient')}
          className="group relative bg-slate-900 p-12 rounded-[3.5rem] shadow-2xl shadow-slate-300 border border-slate-800 cursor-pointer transition-all duration-500 hover:-translate-y-3 hover:shadow-blue-500/20"
        >
          <div className="absolute top-8 right-10 text-white/5 group-hover:text-white/10 transition-colors">
            <User size={140} strokeWidth={1} />
          </div>
          
          <div className="relative z-10">
            <div className="bg-blue-600 w-20 h-20 rounded-[1.5rem] flex items-center justify-center mb-10 shadow-lg shadow-blue-500/30 group-hover:scale-110 transition-transform">
              <CalendarCheck className="w-10 h-10 text-white" />
            </div>
            <h3 className="text-3xl font-black text-white mb-4 tracking-tight">Hasta Girişi</h3>
            <p className="text-slate-400 font-medium mb-10 leading-relaxed text-lg">Randevu almak ve sonuçlarınıza hızlıca ulaşmak için giriş yapın.</p>
            
            <div className="flex items-center gap-2 text-blue-400 font-black text-sm uppercase tracking-[3px]">
              Giriş Yap <ChevronRight size={18} className="group-hover:translate-x-3 transition-transform" />
            </div>
          </div>
        </div>

        {/* كرت الطبيب */}
        <div 
          onClick={() => navigate('login-doctor')}
          className="group relative bg-slate-900 p-12 rounded-[3.5rem] shadow-2xl shadow-slate-300 border border-slate-800 cursor-pointer transition-all duration-500 hover:-translate-y-3 hover:shadow-blue-500/20"
        >
          <div className="absolute top-8 right-10 text-white/5 group-hover:text-white/10 transition-colors">
            <Stethoscope size={140} strokeWidth={1} />
          </div>

          <div className="relative z-10">
            <div className="bg-blue-600 w-20 h-20 rounded-[1.5rem] flex items-center justify-center mb-10 shadow-lg shadow-blue-500/30 group-hover:scale-110 transition-transform">
              <Stethoscope className="w-10 h-10 text-white" />
            </div>
            <h3 className="text-3xl font-black text-white mb-4 tracking-tight">Doktor Girişi</h3>
            <p className="text-slate-400 font-medium mb-10 leading-relaxed text-lg">Panelinize erişmek ve randevularınızı yönetmek için giriş yapın.</p>
            
            <div className="flex items-center gap-2 text-blue-400 font-black text-sm uppercase tracking-[3px]">
              Panel Girişi <ChevronRight size={18} className="group-hover:translate-x-3 transition-transform" />
            </div>
          </div>
        </div>

      </div>

      {/* Footer المعدل باسمك */}
      <div className="mt-20 flex flex-col items-center gap-2">
        <p className="text-slate-400 text-[10px] font-black tracking-[5px] uppercase">
          © 2026 ŞİFADENT — DEVELOPED BY NAIM
        </p>
        <div className="h-1 w-12 bg-blue-600 rounded-full"></div>
      </div>

    </div>
  );
}