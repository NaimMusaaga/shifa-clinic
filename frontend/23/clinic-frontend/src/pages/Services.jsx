import React from 'react';
import { 
  Activity, Stethoscope, UserCheck, Sparkles, 
  ShieldCheck, Award, Clock, ChevronRight,
  Plus, MessageSquare, HeartPulse, Check
} from 'lucide-react';

const SERVICES_DATA = [
  { 
    icon: <Activity className="w-8 h-8" />, 
    title: "Genel Muayene", 
    desc: "Ağız ve diş sağlığınızı korumak için en modern cihazlarla detaylı tarama yapıyoruz.",
    tag: "Koruyucu Diş"
  },
  { 
    icon: <Stethoscope className="w-8 h-8" />, 
    title: "İmplant Tedavisi", 
    desc: "Eksik dişlerinizin yerine, ömür boyu kullanabileceğiniz dayanıklı implant çözümleri.",
    tag: "Cerrahi"
  },
  { 
    icon: <Sparkles className="w-8 h-8" />, 
    title: "Gülüş Tasarımı", 
    desc: "Lamine, zirkonyum ve beyazlatma ile hayalinizdeki estetik gülüşü tasarlıyoruz.",
    tag: "Estetik"
  },
  { 
    icon: <UserCheck className="w-8 h-8" />, 
    title: "Çocuk Diş Hekimliği", 
    desc: "Küçük misafirlerimize özel, korkusuz ve eğlenceli pedodonti hizmetleri.",
    tag: "Pedodonti"
  }
];

const FAQS = [
  { q: "Randevu almam gerekiyor mu?", a: "Evet, size en iyi hizmeti sunabilmek için online sistemimiz üzerinden randevu almanızı öneririz." },
  { q: "Tedavi süreci ne kadar sürer?", a: "Tedavi süresi, yapılacak işlemin türüne göre değişiklik göstermektedir. Muayene sonrası detaylı bilgi verilir." }
];

export default function Services({ navigate }) {
  return (
    <div className="min-h-screen bg-white font-sans text-slate-900 selection:bg-blue-100" dir="ltr">
      
      {/* Header Section */}
      <section className="pt-32 pb-20 bg-slate-50 border-b border-slate-100">
        <div className="max-w-7xl mx-auto px-6 text-center">
          <span className="px-4 py-1.5 bg-blue-600/10 text-blue-600 rounded-full text-[10px] font-black uppercase tracking-[4px] mb-6 inline-block border border-blue-600/20">
            Neler Yapıyoruz?
          </span>
          <h1 className="text-5xl md:text-7xl font-black mb-8 italic tracking-tighter">
            Klinik <span className="text-blue-600">Hizmetlerimiz</span>
          </h1>
          <p className="max-w-2xl mx-auto text-slate-500 font-medium leading-relaxed">
            ŞİFADENT bünyesinde, uzman kadromuz ve en yeni dijital teknolojilerle sağlığınızı ve gülüşünüzü güvence altına alıyoruz.
          </p>
        </div>
      </section>

      {/* Main Grid Section */}
      <section className="py-24 max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {SERVICES_DATA.map((s, i) => (
            <div key={i} className="group bg-white p-10 rounded-[3rem] border border-slate-100 hover:border-blue-500 shadow-sm hover:shadow-2xl hover:shadow-blue-100 transition-all duration-500">
              <div className="w-16 h-16 bg-blue-50 rounded-2xl flex items-center justify-center text-blue-600 mb-8 group-hover:bg-blue-600 group-hover:text-white transition-all shadow-inner">
                {s.icon}
              </div>
              <span className="text-[10px] font-black text-blue-400 uppercase tracking-widest">{s.tag}</span>
              <h3 className="text-2xl font-black mt-3 mb-4">{s.title}</h3>
              <p className="text-slate-500 text-sm leading-relaxed mb-6 font-medium">{s.desc}</p>
              <button className="flex items-center gap-2 text-blue-600 font-black text-xs uppercase tracking-widest group-hover:gap-4 transition-all">
                Detaylar <ChevronRight size={14} />
              </button>
            </div>
          ))}
        </div>
      </section>

      {/* Why Us Section (الإحصائيات) */}
      <section className="py-24 bg-slate-900 relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div className="relative z-10 text-white">
            <h2 className="text-4xl md:text-6xl font-black mb-8 leading-tight italic">Neden <span className="text-blue-500">ŞİFADENT?</span></h2>
            <div className="space-y-6">
              {[
                { t: "Uzman Kadro", d: "Yılların tecrübesine sahip profesyonel diş hekimleri.", i: <Award /> },
                { t: "Modern Teknoloji", d: "Dijital röntgen ve en yeni tedavi ekipmanları.", i: <ShieldCheck /> },
                { t: "7/24 Destek", d: "Acil durumlarda her an yanınızdayız.", i: <Clock /> }
              ].map((item, idx) => (
                <div key={idx} className="flex gap-6 p-6 rounded-3xl bg-white/5 hover:bg-white/10 transition-all border border-white/5 group">
                  <div className="text-blue-400 group-hover:scale-110 transition-transform">{item.i}</div>
                  <div>
                    <h4 className="font-black text-xl mb-1">{item.t}</h4>
                    <p className="text-slate-400 text-sm font-medium">{item.d}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
          <div className="relative">
            <div className="w-full h-[500px] rounded-[4rem] bg-blue-600/20 border border-white/10 flex items-center justify-center backdrop-blur-3xl overflow-hidden">
               <img src="https://images.unsplash.com/photo-1579684385127-1ef15d508118?q=80&w=1780&auto=format&fit=crop" alt="Clinic" className="w-full h-full object-cover opacity-50" />
               <div className="absolute inset-0 flex items-center justify-center">
                  <HeartPulse className="text-blue-500 w-32 h-32 animate-pulse" />
               </div>
            </div>
          </div>
        </div>
      </section>

      {/* Treatment Process (خطوات العلاج) */}
      <section className="py-24 max-w-7xl mx-auto px-6">
        <div className="text-center mb-20">
          <h2 className="text-4xl font-black">Tedavi Süreci Nasıl <span className="text-blue-600">İşler?</span></h2>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
          {[
            { n: "01", t: "Online Randevu", d: "Sistemimizden size uygun saati seçin." },
            { n: "02", t: "Detaylı Analiz", d: "İlk muayenede sorunları tespit edelim." },
            { n: "03", t: "Hızlı Tedavi", d: "Planlanan sürede sağlığınıza kavuşun." }
          ].map((step, idx) => (
            <div key={idx} className="relative text-center group">
              <div className="text-8xl font-black text-slate-100 absolute -top-10 left-1/2 -translate-x-1/2 -z-10 group-hover:text-blue-50 transition-colors">
                {step.n}
              </div>
              <div className="bg-white p-10 rounded-[3rem] border border-slate-100 shadow-sm relative z-10">
                <h4 className="font-black text-xl mb-4">{step.t}</h4>
                <p className="text-slate-500 text-sm font-medium">{step.d}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* FAQ Section (الأسئلة الشائعة) */}
      <section className="py-24 bg-slate-50">
        <div className="max-w-3xl mx-auto px-6">
          <div className="flex items-center gap-4 mb-12 justify-center">
            <MessageSquare className="text-blue-600" />
            <h2 className="text-3xl font-black">Sıkça Sorulan Sorular</h2>
          </div>
          <div className="space-y-4 text-left">
            {FAQS.map((f, i) => (
              <div key={i} className="bg-white p-8 rounded-3xl border border-slate-200 hover:border-blue-400 transition-all">
                <h5 className="font-black text-slate-900 mb-2 flex items-center gap-3">
                  <Plus size={16} className="text-blue-600" /> {f.q}
                </h5>
                <p className="text-slate-500 text-sm font-medium ml-7">{f.a}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Footer */}
      <section className="py-20 max-w-7xl mx-auto px-6">
        <div className="bg-blue-600 rounded-[3.5rem] p-12 md:p-20 text-center text-white shadow-2xl shadow-blue-200">
          <h3 className="text-4xl md:text-6xl font-black mb-8 italic tracking-tighter">Hayalinizdeki Gülüşe <br/> Bir Adım Uzaktasınız</h3>
          <button 
            onClick={() => navigate('login-choice')}
            className="bg-white text-blue-600 px-12 py-5 rounded-[2rem] font-black text-lg hover:bg-slate-100 transition-all active:scale-95 shadow-xl"
          >
            Randevunuzu Hemen Alın
          </button>
        </div>
      </section>
      
      {/* Back Home Button */}
      <button 
        onClick={() => navigate('home')}
        className="fixed bottom-8 left-8 bg-slate-900 text-white p-4 rounded-2xl shadow-2xl hover:bg-blue-600 transition-all z-50 group"
      >
        <ChevronRight size={24} className="rotate-180 group-hover:-translate-x-1 transition-transform" />
      </button>
    </div>
  );
}