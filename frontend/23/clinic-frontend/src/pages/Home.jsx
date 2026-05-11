import React, { useState, useEffect } from 'react';
import { 
  Calendar, ShieldCheck, Clock, Award, Phone, Stethoscope, 
  Activity, UserCheck, Mail, MapPin, ChevronLeft, ChevronRight, 
  Globe, Share2, MessageCircle, LogOut, LayoutDashboard,
  Star, Users, HeartPulse, CheckCircle2 // تم إصلاح المسافة هنا
} from 'lucide-react';

const SLIDES = [
  {
    id: 1,
    title: "Gülüşünüz Bizim Önceliğimiz",
    description: "Düzce'nin en modern diş kliniğinde, uzman kadromuzla hayalinizdeki sağlıklı gülüşe kavuşun.",
    image: "https://images.unsplash.com/photo-1629909613654-28e377c37b09?q=80&w=2070&auto=format&fit=crop", 
    tag: "Modern Diş Hekimliği"
  },
  {
    id: 2,
    title: "Uzman Ortodonti Tedavisi",
    description: "Diş teli ve şeffaf plak çözümleriyle estetik bir dizilim ve sağlıklı bir ağız yapısı sağlıyoruz.",
    image: "https://images.unsplash.com/photo-1588776814546-1ffcf47267a5?q=80&w=2070&auto=format&fit=crop", 
    tag: "Ortodonti & Estetik"
  },
  {
    id: 3,
    title: "Dijital Randevu Sistemi",
    description: "Vaktiniz değerli. Online randevu sistemimizle sıranızı önceden belirleyin, beklemeyi sonlandırın.",
    image: "https://images.unsplash.com/photo-1516549655169-df83a0774514?q=80&w=2070&auto=format&fit=crop", 
    tag: "Hızlı Randevu"
  }
];

const SERVICES = [
  { icon: <Activity className="w-8 h-8 text-blue-500" />, title: "Genel Muayene", desc: "Ağız ve diş sağlığı için profesyonel tarama." },
  { icon: <Stethoscope className="w-8 h-8 text-blue-500" />, title: "İmplantoloji", desc: "Eksik dişlerin yerine modern implant solutions." },
  { icon: <UserCheck className="w-8 h-8 text-blue-500" />, title: "Pedodonti", desc: "Çocuklara özel, korkusuz diş hekimliği." },
  { icon: <Star className="w-8 h-8 text-blue-500" />, title: "Gülüş Tasarımı", desc: "Lamine ve zirkonyum ile estetik gülüşler." },
  { icon: <HeartPulse className="w-8 h-8 text-blue-500" />, title: "Kanal Tedavisi", desc: "Dişlerinizi كorumak için hassas operasyonlar." },
  { icon: <Award className="w-8 h-8 text-blue-500" />, title: "Diş Beyazlatma", desc: "Tek seansta bembeyaz ve sağlıklı dişler." }
];

export default function Home({ navigate, user, onLogout }) {
  const [currentSlide, setCurrentSlide] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev === SLIDES.length - 1 ? 0 : prev + 1));
    }, 6000);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="min-h-screen bg-white font-sans selection:bg-blue-100 text-slate-900" dir="ltr">
      
      {/* Navbar */}
      <nav className="fixed top-0 w-full z-[100] bg-white/80 backdrop-blur-xl border-b border-slate-100 shadow-sm">
        <div className="max-w-7xl mx-auto px-6 h-20 flex justify-between items-center">
          <div className="flex items-center gap-2 cursor-pointer transition-transform active:scale-95" onClick={() => navigate('home')}>
            <div className="bg-gradient-to-br from-blue-700 to-blue-500 p-2 rounded-xl shadow-lg shadow-blue-200">
              <ShieldCheck className="text-white w-6 h-6" />
            </div>
            <span className="text-2xl font-black tracking-tighter italic">ŞİFA<span className="text-blue-600">DENT</span></span>
          </div>

          <div className="hidden md:flex items-center gap-8 font-bold text-slate-600">
            <button onClick={() => navigate('home')} className="hover:text-blue-600 transition-colors text-sm">Ana Sayfa</button>
            <button onClick={() => navigate('services')} className="hover:text-blue-600 transition-colors text-sm">Hizmetlerimiz</button>
            
            {!user ? (
              <button 
                onClick={() => navigate('login-choice')} 
                className="bg-blue-600 text-white px-8 py-3 rounded-2xl font-black hover:bg-blue-700 transition-all shadow-lg shadow-blue-100 text-sm"
              >
                Giriş Yap
              </button>
            ) : (
              <div className="flex items-center gap-4">
                <button 
                  onClick={() => navigate(user.role === 'patient' ? 'patient-dashboard' : 'doctor-dashboard')} 
                  className={`px-6 py-2.5 rounded-xl text-sm font-black flex items-center gap-2 text-white shadow-md transition-all ${user.role === 'patient' ? 'bg-emerald-600 hover:bg-emerald-700' : 'bg-indigo-600 hover:bg-indigo-700'}`}
                >
                  {user.role === 'patient' ? <Calendar size={18} /> : <LayoutDashboard size={18} />}
                  {user.role === 'patient' ? 'Randevu Al' : 'Doktor Paneli'}
                </button>
                <button 
                  onClick={onLogout} 
                  className="p-2.5 text-slate-400 hover:text-rose-500 hover:bg-rose-50 rounded-xl transition-all"
                  title="Çıkış Yap"
                >
                  <LogOut size={22} />
                </button>
              </div>
            )}
          </div>
        </div>
      </nav>

      {/* Hero Slider */}
      <section className="relative h-screen w-full overflow-hidden bg-slate-900">
        {SLIDES.map((slide, index) => (
          <div key={slide.id} className={`absolute inset-0 transition-opacity duration-1000 ${index === currentSlide ? 'opacity-100 z-10' : 'opacity-0 z-0'}`}>
            <div className={`absolute inset-0 bg-cover bg-center transition-transform duration-[12s] ${index === currentSlide ? 'scale-110' : 'scale-100'}`} style={{ backgroundImage: `url(${slide.image})` }}>
              <div className="absolute inset-0 bg-gradient-to-r from-slate-950 via-slate-900/50 to-transparent" />
            </div>
            <div className="relative h-full max-w-7xl mx-auto px-6 flex items-center">
              <div className="max-w-3xl text-white">
                <div className="inline-block px-4 py-2 rounded-full bg-blue-500/20 backdrop-blur-md text-blue-300 font-bold text-[10px] mb-8 uppercase tracking-[5px] border border-blue-400/30">
                  {slide.tag}
                </div>
                <h1 className="text-6xl md:text-8xl font-black mb-8 leading-[1.1] tracking-tighter italic uppercase">{slide.title}</h1>
                <p className="text-xl text-slate-300 mb-12 font-medium leading-relaxed max-w-xl">{slide.description}</p>
                <button 
                  onClick={() => navigate(user ? (user.role === 'doctor' ? 'doctor-dashboard' : 'patient-dashboard') : 'login-choice')} 
                  className="bg-blue-600 text-white px-12 py-5 rounded-[2rem] font-black flex items-center gap-4 hover:bg-blue-500 transition-all shadow-2xl shadow-blue-600/30 active:scale-95"
                >
                  <Calendar className="w-6 h-6" /> {user ? 'Randevu Yönetimi' : 'Hemen Kayıt Ol'}
                </button>
              </div>
            </div>
          </div>
        ))}
        {/* Navigation Arrows */}
        <div className="absolute bottom-12 right-12 flex gap-4 z-20">
          <button onClick={() => setCurrentSlide(currentSlide === 0 ? SLIDES.length - 1 : currentSlide - 1)} className="p-4 rounded-full bg-white/10 backdrop-blur-lg border border-white/20 text-white hover:bg-blue-600 transition-all">
            <ChevronLeft size={24} />
          </button>
          <button onClick={() => setCurrentSlide(currentSlide === SLIDES.length - 1 ? 0 : currentSlide + 1)} className="p-4 rounded-full bg-white/10 backdrop-blur-lg border border-white/20 text-white hover:bg-blue-600 transition-all">
            <ChevronRight size={24} />
          </button>
        </div>
      </section>

      {/* --- Trust & Statistics Section --- */}
      <section className="bg-white py-12 border-b border-slate-50 relative z-20">
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
          {[
            { n: "10+", l: "Yıllık Deneyim", i: <Award className="text-blue-600 mx-auto" /> },
            { n: "5000+", l: "Mutlu Hasta", i: <Users className="text-blue-600 mx-auto" /> },
            { n: "15+", l: "Uzman Doktor", i: <Stethoscope className="text-blue-600 mx-auto" /> },
            { n: "%100", l: "Başarı Oranı", i: <CheckCircle2 className="text-blue-600 mx-auto" /> }
          ].map((stat, i) => (
            <div key={i} className="flex flex-col items-center">
              <div className="mb-2">{stat.i}</div>
              <div className="text-3xl font-black text-slate-900">{stat.n}</div>
              <div className="text-xs font-bold text-slate-400 uppercase tracking-widest mt-1">{stat.l}</div>
            </div>
          ))}
        </div>
      </section>

      {/* --- Why Choose Us Section --- */}
      <section className="py-24 bg-slate-50 relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-2 gap-16 items-center text-left">
          <div>
            <span className="text-blue-600 font-black text-xs uppercase tracking-widest">Neden Biz?</span>
            <h2 className="text-5xl font-black mt-4 mb-8 leading-tight italic uppercase">Düzce'nin En Güvenilir <span className="text-blue-600">Diş Kliniği</span></h2>
            <div className="space-y-8">
              {[
                { t: "Son Teknoloji", d: "Dijital röntgen ve modern ekipmanlarla acısız tedavi." },
                { t: "Hijyenik Ortam", d: "Uluslararası sterilizasyon standartlarında güvenli klinik." },
                { t: "Kişiye Özel Plan", d: "Her hastaya özel gülüş tasarımı ve tedavi süreci." }
              ].map((item, idx) => (
                <div key={idx} className="flex gap-6 items-start group">
                  <div className="bg-white p-3 rounded-2xl shadow-sm group-hover:bg-blue-600 group-hover:text-white transition-all">
                    <CheckCircle2 size={24} />
                  </div>
                  <div>
                    <h4 className="font-black text-lg mb-1">{item.t}</h4>
                    <p className="text-slate-500 text-sm font-medium leading-relaxed">{item.d}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
          <div className="relative group">
            <div className="absolute -inset-4 bg-blue-600/5 rounded-[4rem] blur-2xl group-hover:bg-blue-600/10 transition-all" />
            <img 
              src="https://images.unsplash.com/photo-1576091160550-2173dba999ef?q=80&w=1740&auto=format&fit=crop" 
              alt="Clinic" 
              className="relative w-full h-[600px] object-cover rounded-[3.5rem] shadow-2xl border-4 border-white transition-transform group-hover:scale-[1.01]"
            />
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section className="py-32 max-w-7xl mx-auto px-6 text-center">
        <div className="mb-24">
          <h2 className="text-5xl font-black text-slate-900 uppercase italic tracking-tighter">Klinik <span className="text-blue-600">Hizmetlerimiz</span></h2>
          <div className="h-2 w-24 bg-blue-600 mx-auto rounded-full mt-6" />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 text-left">
          {SERVICES.map((ser, i) => (
            <div key={i} className="bg-white p-12 rounded-[3.5rem] shadow-xl border border-slate-50 hover:border-blue-200 hover:-translate-y-4 transition-all group relative overflow-hidden">
              <div className="absolute top-0 right-0 p-8 text-slate-50 font-black text-8xl -z-0 group-hover:text-blue-50 transition-colors">0{i+1}</div>
              <div className="relative z-10">
                <div className="mb-10 p-6 bg-slate-50 rounded-[2rem] inline-block group-hover:bg-blue-600 group-hover:text-white transition-colors shadow-inner">
                  {ser.icon}
                </div>
                <h4 className="text-2xl font-black text-slate-900 mb-4 tracking-tight">{ser.title}</h4>
                <p className="text-slate-500 font-medium leading-relaxed text-sm">{ser.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-slate-950 text-slate-400 py-24">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-16 mb-20 text-center md:text-left">
            <div className="md:col-span-1">
              <div className="flex items-center gap-2 mb-8 justify-center md:justify-start">
                <div className="bg-blue-600 p-2 rounded-xl text-white font-black">Ş</div>
                <span className="text-2xl font-black text-white italic tracking-tighter uppercase">ŞİFADENT</span>
              </div>
              <p className="text-sm leading-relaxed font-medium">Düzce Üniversitesi Kampüsü'nde, en modern teknolojilerle ağız ve diş sağlığınızı koruyoruz.</p>
            </div>
            <div>
              <h4 className="text-white font-black mb-8 uppercase text-xs tracking-widest">Hızlı Linkler</h4>
              <ul className="space-y-4 text-sm font-bold">
                <li><button onClick={() => navigate('home')} className="hover:text-blue-500 transition-colors">Ana Sayfa</button></li>
                <li><button onClick={() => navigate('services')} className="hover:text-blue-500 transition-colors">Hizmetlerimiz</button></li>
                <li><button onClick={() => navigate('login-choice')} className="hover:text-blue-500 transition-colors">Randevu Sistemi</button></li>
              </ul>
            </div>
            <div>
              <h4 className="text-white font-black mb-8 uppercase text-xs tracking-widest">İletişim</h4>
              <ul className="space-y-5 text-sm font-bold">
                <li className="flex items-center gap-3 justify-center md:justify-start text-xs"><Mail size={16} className="text-blue-600"/> info@sifadent.com</li>
                <li className="flex items-center gap-3 justify-center md:justify-start text-xs"><Phone size={16} className="text-blue-600"/> +90 539 000 00 00</li>
                <li className="flex items-center gap-3 justify-center md:justify-start text-xs"><MapPin size={16} className="text-blue-600"/> Düzce, Türkiye</li>
              </ul>
            </div>
            <div>
              <h4 className="text-white font-black mb-8 uppercase text-xs tracking-widest">Takip Edin</h4>
              <div className="flex gap-4 justify-center md:justify-start">
                {[Globe, Share2, MessageCircle].map((Icon, idx) => (
                  <button key={idx} className="p-4 bg-slate-900 border border-slate-800 rounded-[1.5rem] hover:bg-blue-600 hover:text-white transition-all shadow-lg">
                    <Icon size={20} />
                  </button>
                ))}
              </div>
            </div>
          </div>
          <div className="border-t border-slate-900 pt-12 flex flex-col md:flex-row justify-between items-center gap-6 text-center">
            <div className="text-[10px] font-black tracking-[4px] uppercase text-slate-600">
              © {new Date().getFullYear()} ŞifaDent — Düzce Üniversitesi المهندس نعيم
            </div>
            <div className="flex gap-8 text-[10px] font-black uppercase tracking-widest text-slate-600">
              <button className="hover:text-white transition-colors">Gizlilik Politikası</button>
              <button className="hover:text-white transition-colors">Kullanım Şartları</button>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}