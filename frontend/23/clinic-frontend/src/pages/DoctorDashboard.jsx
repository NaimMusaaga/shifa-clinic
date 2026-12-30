import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { API } from '../lib/api';
import {
  Calendar, Clock, User, LogOut, Plus, Trash2, XCircle,
  CheckCircle, AlertCircle, LayoutDashboard, CalendarDays,
  Home, Stethoscope, Users, History
} from 'lucide-react';
import { authHeader, getToken } from '../lib/authToken';

const DAYS_TR = { Monday: "Pazartesi", Tuesday: "Salı", Wednesday: "Çarşamba", Thursday: "Perşembe", Friday: "Cuma", Saturday: "Cumartesi", Sunday: "Pazar" };
const DAYS_EN = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"];

export default function DoctorDashboard({ user, navigate, onLogout }) {
  const [tab, setTab] = useState("appointments");
  const [hours, setHours] = useState([]);
  const [appointments, setAppointments] = useState([]);
  const [newDay, setNewDay] = useState("Monday");
  const [newTime, setNewTime] = useState("09:00");
  const [msg, setMsg] = useState(null);

  useEffect(() => {
    if (user?.id) { loadHours(); loadAppointments(); }
  }, [user]);

  const loadHours = async () => {
    try {
      const response = await axios.get(`${API}/get_doctor_hours.php?doctor_id=${user.id}`);
      if (Array.isArray(response.data)) setHours(response.data);
    } catch { console.error("Saatler yüklenemedi"); }
  };

  const loadAppointments = async () => {
    try {
      const response = await axios.get(`${API}/get_doctor_appointments.php?doctor_id=${user.id}&token=${encodeURIComponent(getToken() || '')}`, { headers: authHeader() });
      if (Array.isArray(response.data)) setAppointments(response.data);
    } catch { console.error("Randevular yüklenemedi"); }
  };

  const cancelAppointment = async (id) => {
    if (!window.confirm("Bu randevuyu iptal etmek istediğinize emin misiniz?")) return;
    try {
      const r = await axios.post(`${API}/cancel_appointment.php`, { appointment_id: id, token: getToken() }, { headers: authHeader() });
      if (r.data.success) { showMsg("Randevu iptal edildi", "success"); loadAppointments(); }
      else showMsg(r.data.message || "İşlem başarısız", "error");
    } catch (err) { showMsg(err.response?.data?.message || "İşlem başarısız", "error"); }
  };

  const addHour = async () => {
    const fd = new FormData();
    fd.append("day_of_week", newDay);
    fd.append("start_time", newTime + ":00");
    fd.append("token", getToken() || '');
    try {
      const r = await axios.post(`${API}/add_working_hour.php`, fd, { headers: authHeader() });
      if (r.data.success) { showMsg("Program güncellendi", "success"); loadHours(); }
      else showMsg(r.data.message, "error");
    } catch (err) { showMsg(err.response?.data?.message || "Sunucu hatası", "error"); }
  };

  const deleteHour = async (day, start) => {
    const fd = new FormData();
    fd.append("day_of_week", day);
    fd.append("start_time", start);
    fd.append("token", getToken() || '');
    try {
      const r = await axios.post(`${API}/delete_working_hour.php`, fd, { headers: authHeader() });
      if (r.data.success) { showMsg("Silindi", "success"); loadHours(); }
      else showMsg(r.data.message || "Hata", "error");
    } catch (err) { showMsg(err.response?.data?.message || "Hata", "error"); }
  };

  const showMsg = (text, type) => { setMsg({ text, type }); setTimeout(() => setMsg(null), 3000); };

  const today = new Date().toISOString().split('T')[0];
  const upcoming = appointments.filter(a => a.appointment_date >= today && a.status !== 'cancelled');
  const past = appointments.filter(a => a.appointment_date < today || a.status === 'cancelled');

  return (
    <div className="min-h-screen bg-slate-50 font-sans text-slate-900" dir="ltr">
      {msg && (
        <div className={`fixed top-6 right-6 z-[100] flex items-center gap-3 px-8 py-4 rounded-2xl shadow-2xl ${msg.type === 'success' ? 'bg-emerald-500 text-white' : 'bg-rose-500 text-white'}`}>
          {msg.type === 'success' ? <CheckCircle size={20} /> : <AlertCircle size={20} />}
          <span className="font-bold">{msg.text}</span>
        </div>
      )}

      <nav className="bg-white border-b border-slate-200 sticky top-0 z-40 h-20 flex items-center px-6 justify-between shadow-sm">
        <div className="flex items-center gap-4">
          <div className="bg-blue-600 p-2 rounded-xl text-white shadow-lg shadow-blue-100"><LayoutDashboard size={24} /></div>
          <div><h1 className="text-xl font-black italic">ŞİFA<span className="text-blue-600">DENT</span></h1><p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Yönetim Paneli</p></div>
        </div>
        <div className="flex items-center gap-4">
          <button onClick={() => navigate('home')} className="p-2.5 text-slate-400 hover:text-blue-600 rounded-xl transition-all"><Home size={22} /></button>
          <button onClick={onLogout} className="p-2.5 text-slate-400 hover:text-rose-500 rounded-xl transition-all"><LogOut size={22} /></button>
        </div>
      </nav>

      <main className="max-w-7xl mx-auto px-6 py-10">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
          <div className="bg-gradient-to-br from-blue-700 to-blue-500 rounded-[2.5rem] p-8 text-white shadow-xl relative overflow-hidden">
            <p className="text-blue-100 font-bold text-sm mb-2">Bekleyen Randevular</p>
            <h3 className="text-4xl font-black">{upcoming.length}</h3>
            <Users className="absolute -bottom-4 -right-4 w-32 h-32 text-white/10" />
          </div>
          <div className="bg-white rounded-[2.5rem] p-8 border border-slate-200 shadow-sm flex items-center justify-between">
            <div><p className="text-slate-400 font-bold text-sm mb-2">Kayıtlı Hastalar</p><h3 className="text-2xl font-black">{[...new Set(appointments.map(a => a.patient_name))].length}</h3></div>
            <Stethoscope size={32} className="text-blue-600" />
          </div>
        </div>

        <div className="flex flex-col lg:flex-row gap-8">
          <aside className="w-full lg:w-72 space-y-3 shrink-0">
            <button onClick={() => setTab("appointments")} className={`w-full flex items-center gap-4 px-6 py-4 rounded-2xl font-bold transition-all ${tab === "appointments" ? "bg-white text-blue-600 shadow-sm border border-slate-100" : "text-slate-500 hover:bg-white"}`}><Users size={20} /> Randevular</button>
            <button onClick={() => setTab("schedule")} className={`w-full flex items-center gap-4 px-6 py-4 rounded-2xl font-bold transition-all ${tab === "schedule" ? "bg-white text-blue-600 shadow-sm border border-slate-100" : "text-slate-500 hover:bg-white"}`}><Calendar size={20} /> Çalışma Programı</button>
            <button onClick={() => setTab("add")} className={`w-full flex items-center gap-4 px-6 py-4 rounded-2xl font-bold transition-all ${tab === "add" ? "bg-white text-blue-600 shadow-sm border border-slate-100" : "text-slate-500 hover:bg-white"}`}><Plus size={20} /> Saat Ekle</button>
          </aside>

          <div className="flex-1 min-w-0">
            {tab === "appointments" ? (
              <div className="space-y-8">
                <div className="bg-white rounded-[3rem] p-8 md:p-12 shadow-sm border border-slate-100">
                  <h2 className="text-2xl font-black mb-8 flex items-center gap-4 text-slate-900"><CalendarDays className="text-blue-500" /> Güncel Randevular</h2>
                  <div className="space-y-4">
                    {upcoming.length === 0 ? <p className="text-slate-400 font-bold text-center py-10">Bekleyen randevu yok</p> : upcoming.map(a => (
                      <div key={a.appointment_id} className="bg-slate-50 border border-slate-100 p-6 rounded-3xl flex items-center justify-between group hover:border-blue-200 transition-all">
                        <div className="flex items-center gap-5">
                          <div className="w-12 h-12 rounded-full bg-white flex items-center justify-center text-xl shadow-sm border border-slate-100">👤</div>
                          <div><h4 className="font-black text-slate-900">{a.patient_name}</h4><p className="text-xs text-slate-500 font-bold uppercase mt-1 flex items-center gap-2"><Clock size={12}/> {a.appointment_date} — {a.appointment_time.slice(0,5)}</p></div>
                        </div>
                        <button onClick={() => cancelAppointment(a.appointment_id)} className="p-3 text-slate-300 hover:text-rose-500 hover:bg-rose-50 rounded-xl transition-all"><XCircle size={24} /></button>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="bg-white rounded-[3rem] p-8 md:p-12 shadow-sm border border-slate-100">
                  <h2 className="text-xl font-black mb-8 flex items-center gap-4 text-slate-600"><History /> Randevu Geçmişi</h2>
                  <div className="overflow-x-auto"><table className="w-full text-left"><thead><tr className="text-xs font-black text-slate-400 uppercase tracking-widest border-b border-slate-100"><th className="pb-4 px-4">Hasta</th><th className="pb-4 px-4">Tarih</th><th className="pb-4 px-4">Durum</th></tr></thead><tbody className="text-sm font-bold text-slate-700">
                    {past.map(a => (<tr key={a.appointment_id} className="border-b border-slate-50 hover:bg-slate-50"><td className="py-4 px-4">{a.patient_name}</td><td className="py-4 px-4">{a.appointment_date} {a.appointment_time.slice(0,5)}</td><td className="py-4 px-4"><span className={`px-3 py-1 rounded-full text-[10px] uppercase ${a.status === 'cancelled' ? 'bg-rose-100 text-rose-600' : 'bg-slate-100 text-slate-600'}`}>{a.status}</span></td></tr>))}
                  </tbody></table></div>
                </div>
              </div>
            ) : tab === "schedule" ? (
              <div className="bg-white rounded-[3rem] p-8 md:p-12 shadow-sm border border-slate-100">
                <h2 className="text-2xl font-black mb-8 flex items-center gap-4 text-slate-900"><Clock className="text-blue-500" /> Çalışma Programı</h2>
                {hours.length === 0 ? <p className="text-center py-10 text-slate-400 font-bold">Saat eklenmemiş</p> : (
                  <div className="space-y-10">{DAYS_EN.filter(d => hours.some(h => h.day_of_week === d)).map(day => (
                    <div key={day}><div className="flex items-center gap-4 mb-6"><span className="px-5 py-2 bg-blue-50 text-blue-700 rounded-2xl text-xs font-black uppercase tracking-widest">{DAYS_TR[day]}</span><div className="h-px flex-1 bg-slate-100"></div></div>
                      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-4">{hours.filter(h => h.day_of_week === day).map((h, idx) => (
                        <div key={idx} className="bg-white border border-slate-100 p-6 rounded-3xl flex items-center justify-between group hover:border-blue-200 hover:shadow-md transition-all">
                          <div className="flex items-center gap-4"><Clock size={20} className="text-slate-300" /><span className="font-bold text-slate-800">{h.start_time?.slice(0,5)} - {h.end_time?.slice(0,5)}</span></div>
                          <button onClick={() => deleteHour(day, h.start_time)} className="p-2 text-slate-300 hover:text-rose-500 hover:bg-rose-50 rounded-xl opacity-0 group-hover:opacity-100 transition-all"><Trash2 size={18} /></button>
                        </div>
                      ))}</div>
                    </div>
                  ))}</div>
                )}
              </div>
            ) : (
              <div className="bg-white rounded-[3rem] p-8 md:p-12 shadow-sm border border-slate-100 max-w-2xl">
                <h2 className="text-2xl font-black mb-10 flex items-center gap-4 text-slate-900"><Plus className="text-blue-500" /> Yeni Saat Ekle</h2>
                <div className="space-y-8">
                  <div className="space-y-3"><label className="text-xs font-black text-slate-400 uppercase tracking-widest ml-4">Gün Seçimi</label>
                    <select value={newDay} onChange={e => setNewDay(e.target.value)} className="w-full p-6 bg-slate-50 border border-slate-100 rounded-3xl outline-none focus:border-blue-500 font-bold appearance-none transition-all">{DAYS_EN.map(d => <option key={d} value={d}>{DAYS_TR[d]}</option>)}</select>
                  </div>
                  <div className="space-y-3"><label className="text-xs font-black text-slate-400 uppercase tracking-widest ml-4">Başlangıç Saati</label>
                    <select value={newTime} onChange={e => setNewTime(e.target.value)} className="w-full p-6 bg-slate-50 border border-slate-100 rounded-3xl outline-none focus:border-blue-500 font-bold appearance-none transition-all">{Array.from({ length: 14 }, (_, i) => { const h = i + 7; const v = `${String(h).padStart(2, "0")}:00`; return <option key={v} value={v}>{h}:00 {h < 12 ? "Sabah" : "Öğle"}</option>; })}</select>
                  </div>
                  <button onClick={addHour} className="w-full bg-slate-900 text-white py-6 rounded-[2.5rem] font-black text-lg shadow-xl hover:bg-blue-600 transition-all active:scale-95">Sistemi Güncelle</button>
                </div>
              </div>
            )}
          </div>
        </div>
      </main>
    </div>
  );
}