import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { API } from '../lib/api';
import {
  User, Calendar, Clock, MapPin, ChevronRight, CheckCircle,
  AlertCircle, Activity, Stethoscope, LogOut, Home, Search
} from 'lucide-react';
import { authHeader, getToken } from '../lib/authToken';

// تأكد أن المسار يطابق مجلد مشروعك في XAMPP
const DAYS_TR = { 
  Sunday: "Pazar", Monday: "Pazartesi", Tuesday: "Salı", 
  Wednesday: "Çarşamba", Thursday: "Perşembe", Friday: "Cuma", Saturday: "Cumartesi" 
};

export default function PatientDashboard({ user, navigate, onLogout }) {
  const [doctors, setDoctors] = useState([]);
  const [selectedDoctor, setSelectedDoctor] = useState(null);
  const [doctorHours, setDoctorHours] = useState([]);
  const [selectedSlot, setSelectedSlot] = useState(null);
  const [msg, setMsg] = useState(null);
  const [loading, setLoading] = useState(false);
  const [loadingHours, setLoadingHours] = useState(false);

  useEffect(() => { loadDoctors(); }, []);

  const loadDoctors = async () => {
    try {
      const r = await axios.get(`${API}/get_doctors.php`);
      setDoctors(Array.isArray(r.data) ? r.data : []);
    } catch (err) { console.error("Doktorlar yüklenemedi"); }
  };

  const loadHours = async (doctorId) => {
    setLoadingHours(true);
    setDoctorHours([]);
    setSelectedSlot(null);
    try {
      const r = await axios.get(`${API}/get_doctor_hours.php?doctor_id=${doctorId}`);
      setDoctorHours(Array.isArray(r.data) ? r.data : []);
    } catch (err) { console.error("Saatler yüklenemedi"); }
    setLoadingHours(false);
  };

  const selectDoctor = (doc) => {
    setSelectedDoctor(doc);
    loadHours(doc.doctor_id);
  };

  const bookSlot = async () => {
    if (!selectedSlot) return;
    setLoading(true);
    try {
      const response = await axios.post(`${API}/book_appointment_fixed.php`, {
        doctor_id: selectedDoctor.doctor_id,
        appointment_slot: selectedSlot,
        token: getToken()
      }, { headers: authHeader() });

      if (response.data.success) {
        showMsg("Randevunuz başarıyla oluşturuldu!", "success");
        setSelectedSlot(null);
        loadHours(selectedDoctor.doctor_id);
      } else {
        showMsg(response.data.message || "Bir hata oluştu", "error");
      }
    } catch (err) {
      showMsg(err.response?.data?.message || "Bağlantı hatası!", "error");
    } finally {
      setLoading(false);
    }
  };

  const showMsg = (text, type) => {
    setMsg({ text, type });
    setTimeout(() => setMsg(null), 4000);
  };

  return (
    <div className="min-h-screen bg-slate-50 font-sans text-slate-900" dir="ltr">
      {/* Toast Notification */}
      {msg && (
        <div className={`fixed top-6 left-1/2 -translate-x-1/2 z-[100] flex items-center gap-3 px-6 py-4 rounded-2xl shadow-2xl animate-in fade-in slide-in-from-top-4 ${
          msg.type === 'success' ? 'bg-emerald-500 text-white' : 'bg-rose-500 text-white'
        }`}>
          {msg.type === 'success' ? <CheckCircle size={20} /> : <AlertCircle size={20} />}
          <span className="font-bold">{msg.text}</span>
        </div>
      )}

      {/* Navbar */}
      <nav className="bg-white border-b border-slate-200 sticky top-0 z-40 shadow-sm">
        <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <div className="bg-blue-600 p-2.5 rounded-2xl shadow-lg shadow-blue-100 text-white">
              <Calendar size={24} />
            </div>
            <div>
              <h1 className="text-xl font-black tracking-tighter italic">ŞİFA<span className="text-blue-600">DENT</span></h1>
              <p className="text-slate-400 text-[10px] font-bold uppercase tracking-widest">Randevu Sistemi</p>
            </div>
          </div>

          <div className="flex items-center gap-4">
            <div className="hidden md:block text-right mr-4">
              <p className="text-sm font-black text-slate-900">{user?.name}</p>
              <p className="text-[10px] text-slate-400 font-bold uppercase">Hasta Paneli</p>
            </div>
            <button onClick={() => navigate('home')} className="p-3 text-slate-400 hover:text-blue-600 hover:bg-blue-50 rounded-xl transition-all">
              <Home size={22} />
            </button>
            <button onClick={onLogout} className="p-3 text-slate-400 hover:text-rose-500 hover:bg-rose-50 rounded-xl transition-all">
              <LogOut size={22} />
            </button>
          </div>
        </div>
      </nav>

      <main className="max-w-7xl mx-auto px-6 py-10">
        {/* Progress Stepper */}
        <div className="bg-white rounded-[2rem] p-8 mb-10 shadow-sm border border-slate-100 flex items-center justify-center gap-4 md:gap-12 flex-wrap">
          <Step num="1" text="Doktor Seç" active={!!selectedDoctor} done={!!selectedDoctor} />
          <div className={`h-px w-12 hidden md:block ${selectedDoctor ? 'bg-blue-500' : 'bg-slate-100'}`}></div>
          <Step num="2" text="Saat Seç" active={!!selectedSlot} done={!!selectedSlot} />
          <div className={`h-px w-12 hidden md:block ${selectedSlot ? 'bg-blue-500' : 'bg-slate-100'}`}></div>
          <Step num="3" text="Onayla" active={false} done={false} />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
          {/* Left Column: Doctors List */}
          <div className="lg:col-span-5 space-y-6">
            <h3 className="text-xl font-black flex items-center gap-3">
              <Stethoscope className="text-blue-600" /> Uzman Doktorlarımız
            </h3>
            
            <div className="grid grid-cols-1 gap-4">
              {doctors.length === 0 ? (
                <div className="bg-white p-12 rounded-[2.5rem] border-2 border-dashed border-slate-200 text-center">
                  <User size={48} className="mx-auto text-slate-200 mb-4" />
                  <p className="text-slate-400 font-bold">Müsait doktor bulunamadı</p>
                </div>
              ) : (
                doctors.map(doc => (
                  <button 
                    key={doc.doctor_id} 
                    onClick={() => selectDoctor(doc)}
                    className={`p-6 rounded-[2.5rem] border-2 transition-all flex items-center gap-6 text-left group ${
                      selectedDoctor?.doctor_id === doc.doctor_id 
                      ? 'bg-blue-600 border-blue-600 text-white shadow-xl shadow-blue-200 scale-[1.02]' 
                      : 'bg-white border-white text-slate-700 hover:border-blue-100 shadow-sm'
                    }`}
                  >
                    <div className={`w-16 h-16 rounded-2xl flex items-center justify-center text-2xl shadow-inner ${
                      selectedDoctor?.doctor_id === doc.doctor_id ? 'bg-white/20' : 'bg-blue-50'
                    }`}>
                      🦷
                    </div>
                    <div className="flex-1">
                      <h4 className="font-black text-lg">Dr. {doc.full_name}</h4>
                      <p className={`text-xs font-bold uppercase tracking-widest mt-1 ${
                        selectedDoctor?.doctor_id === doc.doctor_id ? 'text-blue-100' : 'text-slate-400'
                      }`}>
                        {doc.specialization || doc.specialty || "Diş Hekimi"}
                      </p>
                    </div>
                    <ChevronRight size={20} className={selectedDoctor?.doctor_id === doc.doctor_id ? 'opacity-100' : 'opacity-0'} />
                  </button>
                ))
              )}
            </div>
          </div>

          {/* Right Column: Time Slots */}
          <div className="lg:col-span-7 space-y-6">
            <h3 className="text-xl font-black flex items-center gap-3">
              <Clock className="text-blue-600" /> Randevu Saatleri
            </h3>

            {!selectedDoctor ? (
              <div className="bg-white h-[400px] rounded-[3rem] border border-slate-100 flex flex-col items-center justify-center text-center p-10">
                <div className="w-20 h-20 bg-slate-50 rounded-full flex items-center justify-center mb-6 text-slate-200">
                  <Search size={40} />
                </div>
                <h4 className="text-slate-400 font-black uppercase tracking-widest">Randevu Almak İçin<br/>Lütfen Bir Doktor Seçin</h4>
              </div>
            ) : (
              <div className="bg-white rounded-[3rem] border border-slate-100 p-8 md:p-12 shadow-sm min-h-[400px]">
                {loadingHours ? (
                  <div className="flex flex-col items-center justify-center h-48 animate-pulse">
                    <div className="w-12 h-12 border-4 border-blue-200 border-t-blue-600 rounded-full animate-spin"></div>
                    <p className="mt-4 text-slate-400 font-bold">Saatler kontrol ediliyor...</p>
                  </div>
                ) : doctorHours.length === 0 ? (
                  <div className="text-center py-12">
                    <Activity size={48} className="mx-auto text-slate-200 mb-4" />
                    <p className="text-slate-400 font-bold">Bu doktor için henüz çalışma saati eklenmemiş</p>
                  </div>
                ) : (
                  <div className="space-y-10">
                    {doctorHours.map((h, i) => (
                      <div key={i}>
                        <div className="flex items-center gap-4 mb-6">
                          <span className="px-4 py-1.5 bg-blue-50 text-blue-700 rounded-xl text-xs font-black uppercase tracking-widest">
                            {DAYS_TR[h.day_of_week]} — {h.next_date}
                          </span>
                          <div className="h-px flex-1 bg-slate-50"></div>
                        </div>
                        
                        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3">
                          {h.available_slots?.map((slot, j) => {
                            const slotKey = `${h.next_date}|${slot}`;
                            return (
                              <button 
                                key={j}
                                onClick={() => setSelectedSlot(selectedSlot === slotKey ? null : slotKey)}
                                className={`py-4 px-2 rounded-2xl font-black text-sm transition-all border-2 ${
                                  selectedSlot === slotKey 
                                  ? 'bg-slate-900 border-slate-900 text-white shadow-lg' 
                                  : 'bg-white border-slate-100 text-slate-600 hover:border-blue-500 hover:text-blue-600'
                                }`}
                              >
                                {slot.slice(0,5)}
                              </button>
                            );
                          })}
                        </div>
                      </div>
                    ))}

                    {selectedSlot && (
                      <div className="mt-12 p-8 bg-blue-50 border border-blue-100 rounded-[2.5rem] flex flex-col items-center gap-6">
                        <div className="text-center">
                          <p className="text-blue-400 font-bold text-xs uppercase tracking-[3px] mb-2">Seçilen Randevu</p>
                          <h4 className="text-xl font-black text-blue-900">
                            {selectedSlot.split('|')[0]} saat {selectedSlot.split('|')[1].slice(0,5)}
                          </h4>
                        </div>
                        <button 
                          onClick={bookSlot}
                          disabled={loading}
                          className="w-full bg-blue-600 text-white py-6 rounded-[2rem] font-black text-lg shadow-xl shadow-blue-200 hover:bg-blue-500 active:scale-95 disabled:opacity-50 transition-all"
                        >
                          {loading ? 'İşleniyor...' : 'Randevuyu Onayla'}
                        </button>
                      </div>
                    )}
                  </div>
                )}
              </div>
            )}
          </div>
        </div>
      </main>
    </div>
  );
}

function Step({ num, text, active, done }) {
  return (
    <div className="flex items-center gap-3">
      <div className={`w-10 h-10 rounded-full flex items-center justify-center font-black transition-all ${
        done ? 'bg-emerald-500 text-white' : active ? 'bg-blue-600 text-white shadow-lg shadow-blue-100' : 'bg-slate-100 text-slate-400'
      }`}>
        {done ? <CheckCircle size={18} /> : num}
      </div>
      <span className={`text-sm font-black uppercase tracking-widest ${active ? 'text-slate-900' : 'text-slate-400'}`}>{text}</span>
    </div>
  );
}