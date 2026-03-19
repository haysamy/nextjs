import React, { useEffect, useRef, useState } from 'react';
import logoImg from './assets/logo.png';

// ─── Icons (inline SVG for pixel-perfect control) ─── //
const icons = {
  whatsapp: (
    <svg viewBox="0 0 24 24" fill="currentColor" className="w-7 h-7">
      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
    </svg>
  ),
  globe: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-7 h-7">
      <circle cx="12" cy="12" r="10"/><path d="M2 12h20"/><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/>
    </svg>
  ),
  store: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-7 h-7">
      <path d="m2 7 4.41-4.41A2 2 0 0 1 7.83 2h8.34a2 2 0 0 1 1.42.59L22 7"/><path d="M4 12v8a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-8"/><path d="M15 22v-4a2 2 0 0 0-2-2h-2a2 2 0 0 0-2 2v4"/><path d="M2 7h20"/><path d="M22 7v3a2 2 0 0 1-2 2 2.7 2.7 0 0 1-1.59-.63.7.7 0 0 0-.82 0A2.7 2.7 0 0 1 16 12a2.7 2.7 0 0 1-1.59-.63.7.7 0 0 0-.82 0A2.7 2.7 0 0 1 12 12a2.7 2.7 0 0 1-1.59-.63.7.7 0 0 0-.82 0A2.7 2.7 0 0 1 8 12a2.7 2.7 0 0 1-1.59-.63.7.7 0 0 0-.82 0A2.7 2.7 0 0 1 4 12a2 2 0 0 1-2-2V7"/>
    </svg>
  ),
  palette: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-7 h-7">
      <circle cx="13.5" cy="6.5" r=".5" fill="currentColor"/><circle cx="17.5" cy="10.5" r=".5" fill="currentColor"/><circle cx="8.5" cy="7.5" r=".5" fill="currentColor"/><circle cx="6.5" cy="12" r=".5" fill="currentColor"/><path d="M12 2C6.5 2 2 6.5 2 12s4.5 10 10 10c.926 0 1.648-.746 1.648-1.688 0-.437-.18-.835-.437-1.125-.29-.289-.438-.652-.438-1.125a1.64 1.64 0 0 1 1.668-1.668h1.996c3.051 0 5.555-2.503 5.555-5.554C21.965 6.012 17.461 2 12 2z"/>
    </svg>
  ),
  fileText: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-7 h-7">
      <path d="M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z"/><path d="M14 2v4a2 2 0 0 0 2 2h4"/><path d="M10 9H8"/><path d="M16 13H8"/><path d="M16 17H8"/>
    </svg>
  ),
  target: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-7 h-7">
      <circle cx="12" cy="12" r="10"/><circle cx="12" cy="12" r="6"/><circle cx="12" cy="12" r="2"/>
    </svg>
  ),
  barChart: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-7 h-7">
      <line x1="12" x2="12" y1="20" y2="10"/><line x1="18" x2="18" y1="20" y2="4"/><line x1="6" x2="6" y1="20" y2="16"/>
    </svg>
  ),
  search: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-7 h-7">
      <circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/>
    </svg>
  ),
  zap: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-7 h-7">
      <path d="M4 14a1 1 0 0 1-.78-1.63l9.9-10.2a.5.5 0 0 1 .86.46l-1.92 6.02A1 1 0 0 0 13 10h7a1 1 0 0 1 .78 1.63l-9.9 10.2a.5.5 0 0 1-.86-.46l1.92-6.02A1 1 0 0 0 11 14z"/>
    </svg>
  ),
  phone: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-7 h-7">
      <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/>
    </svg>
  ),
  trendingUp: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-7 h-7">
      <polyline points="22 7 13.5 15.5 8.5 10.5 2 17"/><polyline points="16 7 22 7 22 13"/>
    </svg>
  ),
  award: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-8 h-8">
      <path d="m15.477 12.89 1.515 8.526a.5.5 0 0 1-.81.47l-3.58-2.687a1 1 0 0 0-1.197 0l-3.586 2.686a.5.5 0 0 1-.81-.469l1.514-8.526"/><circle cx="12" cy="8" r="6"/>
    </svg>
  ),
  mail: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-5 h-5">
      <rect width="20" height="16" x="2" y="4" rx="2"/><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/>
    </svg>
  ),
  mapPin: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-5 h-5">
      <path d="M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0"/><circle cx="12" cy="10" r="3"/>
    </svg>
  ),
  dollarSign: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-7 h-7">
      <line x1="12" x2="12" y1="2" y2="22"/><path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"/>
    </svg>
  ),
  rocket: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-7 h-7">
      <path d="M4.5 16.5c-1.5 1.26-2 5-2 5s3.74-.5 5-2c.71-.84.7-2.13-.09-2.91a2.18 2.18 0 0 0-2.91-.09z"/><path d="m12 15-3-3a22 22 0 0 1 2-3.95A12.88 12.88 0 0 1 22 2c0 2.72-.78 7.5-6 11a22.35 22.35 0 0 1-4 2z"/><path d="M9 12H4s.55-3.03 2-4c1.62-1.08 5 0 5 0"/><path d="M12 15v5s3.03-.55 4-2c1.08-1.62 0-5 0-5"/>
    </svg>
  ),
};

const WHATSAPP_LINK = "https://wa.me/966509476497?text=مرحبا،%20أرغب%20في%20الاستفسار%20عن%20الخدمات";

// ─── Scroll Animation Hook ─── //
function useScrollFade() {
  useEffect(() => {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('animate-in');
        }
      });
    }, { threshold: 0.1, rootMargin: '0px 0px -30px 0px' });

    document.querySelectorAll('.scroll-fade').forEach(el => observer.observe(el));
    return () => observer.disconnect();
  }, []);
}

// ─── SVG Logo Component ─── //
function Logo({ className = "" }) {
  return (
    <div className={`flex items-center gap-3 ${className}`}>
      <img src={logoImg} alt="نمو للأعمال" className="h-10 w-auto" />
      <span className="text-2xl font-bold bg-gradient-to-l from-sky-400 to-green-400 bg-clip-text text-transparent">
        نمو للأعمال
      </span>
    </div>
  );
}

// ─── Service Card ─── //
function ServiceCard({ icon, iconBg, iconColor, title, desc, delay = 0 }) {
  return (
    <div 
      className="service-card scroll-fade bg-white rounded-2xl p-7 border border-slate-100 shadow-sm hover:shadow-xl group text-right"
      style={{ transitionDelay: `${delay}ms` }}
    >
      <div className={`w-14 h-14 rounded-2xl ${iconBg} ${iconColor} flex items-center justify-center mb-5 group-hover:scale-110 transition-transform duration-300`}>
        {icon}
      </div>
      <h3 className="text-lg font-bold text-slate-800 mb-3 leading-relaxed">{title}</h3>
      <p className="text-slate-500 text-sm leading-relaxed">{desc}</p>
    </div>
  );
}

// ─── Feature Item ─── //
function FeatureItem({ icon, iconBg, title, desc, delay = 0 }) {
  return (
    <div 
      className="scroll-fade text-center group space-y-4"
      style={{ transitionDelay: `${delay}ms` }}
    >
      <div className={`feature-icon w-16 h-16 ${iconBg} text-white rounded-full flex items-center justify-center mx-auto shadow-lg`}>
        {icon}
      </div>
      <h3 className="text-lg font-bold text-slate-800">{title}</h3>
      <p className="text-slate-500 text-sm leading-relaxed max-w-[240px] mx-auto">{desc}</p>
    </div>
  );
}

// ─── Process Step ─── //
function ProcessStep({ num, icon, title, desc, delay = 0 }) {
  return (
    <div 
      className="process-card scroll-fade bg-white rounded-2xl p-6 border border-slate-100 shadow-sm text-right relative overflow-hidden"
      style={{ transitionDelay: `${delay}ms` }}
    >
      <div className="flex justify-between items-start mb-5">
        <span className="text-6xl font-black text-slate-100 leading-none select-none">{num}</span>
        <div className="w-12 h-12 rounded-xl bg-sky-100 text-sky-600 flex items-center justify-center">
          {icon}
        </div>
      </div>
      <h3 className="text-lg font-bold text-slate-800 mb-2">{title}</h3>
      <p className="text-slate-500 text-sm leading-relaxed">{desc}</p>
    </div>
  );
}

// ─── Main App ─── //
function App() {
  useScrollFade();

  const [formData, setFormData] = useState({ businessName: '', phone: '', city: '' });
  const [formStatus, setFormStatus] = useState(''); // '', 'error', 'success'

  const handleFormSubmit = (e) => {
    e.preventDefault();
    
    // Validate
    if (!formData.businessName.trim() || !formData.phone.trim() || !formData.city.trim()) {
      setFormStatus('error');
      return;
    }

    // Build WhatsApp message
    const message = `مرحبا، أرغب في الحصول على تحليل مجاني لنشاطي التجاري:\n\n` +
      `📌 اسم النشاط: ${formData.businessName}\n` +
      `📱 رقم الجوال: ${formData.phone}\n` +
      `📍 المدينة: ${formData.city}`;

    const whatsappUrl = `https://wa.me/966509476497?text=${encodeURIComponent(message)}`;
    window.open(whatsappUrl, '_blank');
    
    setFormStatus('success');
    setFormData({ businessName: '', phone: '', city: '' });

    // Reset status after 3 seconds
    setTimeout(() => setFormStatus(''), 3000);
  };

  return (
    <div className="min-h-screen" dir="rtl">

      {/* ═══ Floating WhatsApp Button ═══ */}
      <a
        href={WHATSAPP_LINK}
        target="_blank"
        rel="noopener noreferrer"
        className="fixed bottom-6 left-6 z-50 bg-green-500 hover:bg-green-600 text-white p-4 rounded-full shadow-2xl shadow-green-500/30 animate-float transition-colors"
        aria-label="تواصل عبر واتساب"
      >
        {icons.whatsapp}
      </a>

      {/* ═══════════════ HERO SECTION ═══════════════ */}
      <header className="hero-gradient text-white relative overflow-hidden">
        {/* Dot pattern overlay */}
        <div className="absolute inset-0 dot-pattern"></div>
        {/* Glow effects */}
        <div className="absolute top-[-20%] right-[-10%] w-[500px] h-[500px] bg-sky-500/10 rounded-full blur-[100px]"></div>
        <div className="absolute bottom-[-20%] left-[-10%] w-[400px] h-[400px] bg-indigo-500/10 rounded-full blur-[100px]"></div>

        {/* Navbar */}
        <nav className="relative z-10 container-max px-5 md:px-8 py-5 flex justify-between items-center">
          <Logo />
          <div className="hidden md:flex items-center gap-8 text-sm font-medium text-white/80">
            <a href="#services" className="hover:text-white transition-colors">خدماتنا</a>
            <a href="#why-us" className="hover:text-white transition-colors">لماذا نحن؟</a>
            <a href="#process" className="hover:text-white transition-colors">كيف نعمل؟</a>
            <a href="#contact" className="hover:text-white transition-colors">تواصل معنا</a>
          </div>
          <a 
            href={WHATSAPP_LINK}
            target="_blank"
            rel="noopener noreferrer"
            className="bg-white/10 hover:bg-white/20 border border-white/20 px-5 py-2.5 rounded-xl text-sm font-semibold transition-all"
          >
            تواصل معنا
          </a>
        </nav>

        {/* Hero Content */}
        <div className="relative z-10 container-max px-5 md:px-8 pt-16 pb-32 lg:pt-24 lg:pb-40">
          <div className="max-w-3xl space-y-8">
            {/* Badge */}
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/5 border border-white/10 text-xs font-medium">
              <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse"></span>
              <span className="text-green-400">خدمات تسويق رقمي متخصصة للسوق السعودي</span>
            </div>

            {/* Headline */}
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-black leading-tight lg:leading-[1.15]">
              نساعد نشاطك التجاري في{' '}
              <br className="hidden md:block" />
              السعودية على{' '}
              <br className="hidden md:block" />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-sky-400 to-emerald-400">
                الظهور في جوجل وجذب المزيد من العملاء
              </span>
            </h1>

            {/* Sub-headline */}
            <p className="text-base md:text-lg text-slate-300 max-w-2xl leading-relaxed">
              نوفر لك حلولاً متكاملة لبناء حضورك الرقمي، من إنشاء موقعك الإلكتروني وتصميم هويتك التجارية، إلى تحسين ظهورك في محركات البحث وإدارة حملاتك الإعلانية.
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 pt-2">
              <a
                href={WHATSAPP_LINK}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-primary bg-green-600 hover:bg-green-700 text-white px-8 py-4 rounded-xl font-bold flex items-center justify-center gap-3 shadow-lg shadow-green-500/20"
              >
                <svg viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/></svg>
                تواصل عبر واتساب
              </a>
              <a
                href="#contact"
                className="btn-secondary bg-white/10 border border-white/20 text-white px-8 py-4 rounded-xl font-bold flex items-center justify-center gap-3"
              >
                {icons.phone}
                احصل على استشارة مجانية
              </a>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-8 pt-10 border-t border-white/10 max-w-xl">
              <div>
                <div className="text-2xl md:text-3xl font-black">+500</div>
                <div className="text-xs md:text-sm text-slate-400 mt-1">نشاط تجاري</div>
              </div>
              <div>
                <div className="text-2xl md:text-3xl font-black">98%</div>
                <div className="text-xs md:text-sm text-slate-400 mt-1">رضا العملاء</div>
              </div>
              <div>
                <div className="text-2xl md:text-3xl font-black">24/7</div>
                <div className="text-xs md:text-sm text-slate-400 mt-1">دعم متواصل</div>
              </div>
            </div>
          </div>
        </div>

        {/* Wave Divider */}
        <div className="wave-divider">
          <svg viewBox="0 0 1200 120" preserveAspectRatio="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M0,0V46.29c47.79,22.2,103.59,32.17,158,28,70.36-5.37,136.33-33.31,206.8-37.5C437.64,32.43,511.34,53.67,582,72.05c69.27,18,138.3,24.88,209.4,13.08,36.15-6,69.85-17.84,104.45-29.34C989.49,25,1113-14.29,1200,52.47V120H0Z" fill="#F1F5F9" opacity=".3"/>
            <path d="M0,0V15.81C13,36.92,27.64,56.86,47.69,72.05,99.41,111.27,165,111,224.58,91.58c31.15-10.15,60.09-26.07,89.67-39.8,40.92-19,84.73-46,130.83-49.67,36.26-2.85,70.9,9.42,98.6,31.56,31.77,25.39,62.32,62,103.63,73,40.44,10.79,81.35-6.69,119.13-24.28s75.16-39,116.92-43.05c59.73-5.85,113.28,22.88,168.9,38.84,30.2,8.66,59,6.17,87.09-7.5,22.43-10.89,48-26.93,60.65-49.24V0Z" fill="#F1F5F9" opacity=".5"/>
            <path d="M0,0V5.63C149.93,59,314.09,71.32,475.83,42.57c43-7.64,84.23-20.12,127.61-26.46,59-8.63,112.48,12.24,165.56,35.4C827.93,77.22,886,95.24,951.2,90c86.53-7,172.46-45.71,248.8-84.81V0Z" fill="#F1F5F9"/>
          </svg>
        </div>
      </header>

      {/* ═══════════════ SERVICES SECTION ═══════════════ */}
      <section id="services" className="section-padding bg-slate-100">
        <div className="container-max">
          <div className="text-center mb-16 scroll-fade">
            <h2 className="text-3xl md:text-4xl font-black text-slate-800 mb-4">الخدمات المقدمة</h2>
            <p className="text-slate-500 text-base md:text-lg max-w-xl mx-auto">حلول متكاملة لنمو نشاطك التجاري على الإنترنت</p>
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            <ServiceCard
              icon={icons.store}
              iconBg="bg-blue-100"
              iconColor="text-blue-600"
              title="إنشاء النشاط التجاري على جوجل"
              desc="إنشاء حساب النشاط التجاري وضبط معلومات النشاط لتحسين الظهور في Google Maps"
              delay={0}
            />
            <ServiceCard
              icon={icons.globe}
              iconBg="bg-purple-100"
              iconColor="text-purple-600"
              title="تصميم موقع خاص بالنشاط التجاري"
              desc="موقع احترافي سريع ومتوافق مع الجوال مع صفحة تعريفية بالخدمات"
              delay={100}
            />
            <ServiceCard
              icon={icons.palette}
              iconBg="bg-pink-100"
              iconColor="text-pink-600"
              title="تصميم لوجو للنشاط التجاري"
              desc="تصميم شعار احترافي يعكس هوية النشاط التجاري"
              delay={200}
            />
            <ServiceCard
              icon={icons.fileText}
              iconBg="bg-teal-100"
              iconColor="text-teal-600"
              title="تصميم بروفايل احترافي للنشاط التجاري"
              desc="تصميم بروفايل PDF احترافي لعرض الخدمات والمعلومات بشكل منظم ومناسب للإرسال عبر واتساب"
              delay={300}
            />
            <ServiceCard
              icon={icons.target}
              iconBg="bg-green-100"
              iconColor="text-green-600"
              title="تحسين الظهور المحلي"
              desc="تحسين ظهور نشاطك التجاري في نتائج البحث المحلية وخرائط جوجل"
              delay={400}
            />
            <ServiceCard
              icon={icons.barChart}
              iconBg="bg-orange-100"
              iconColor="text-orange-600"
              title="إدارة الإعلانات للنشاط التجاري"
              desc="إنشاء الحملات الإعلانية واستهداف العملاء المحتملين لزيادة عدد الاتصالات والطلبات"
              delay={500}
            />
          </div>
        </div>
      </section>

      {/* ═══════════════ WHY US SECTION ═══════════════ */}
      <section id="why-us" className="section-padding bg-white">
        <div className="container-max">
          <div className="text-center mb-16 scroll-fade">
            <h2 className="text-3xl md:text-4xl font-black text-slate-800 mb-4">لماذا تختارنا؟</h2>
            <p className="text-slate-500 text-base md:text-lg max-w-xl mx-auto">نحن شريكك الأمثل لتحقيق النجاح الرقمي</p>
          </div>

          <div className="grid grid-cols-2 gap-10 md:gap-12 max-w-2xl mx-auto">
            <FeatureItem
              icon={icons.search}
              iconBg="bg-sky-500 shadow-sky-500/30"
              title="خبرة في دعم الأنشطة المحلية"
              desc="نفهم احتياجات السوق السعودي ونقدم حلولاً مخصصة لكل نشاط تجاري"
              delay={0}
            />
            <FeatureItem
              icon={icons.zap}
              iconBg="bg-cyan-500 shadow-cyan-500/30"
              title="حلول بسيطة وسريعة"
              desc="نوفر لك خدمات سريعة التنفيذ دون تعقيدات تقنية"
              delay={100}
            />
            <FeatureItem
              icon={icons.dollarSign}
              iconBg="bg-blue-600 shadow-blue-600/30"
              title="أسعار مناسبة للشركات الصغيرة"
              desc="باقات مرنة تناسب ميزانيتك مع أفضل جودة"
              delay={200}
            />
            <FeatureItem
              icon={icons.phone}
              iconBg="bg-sky-600 shadow-sky-600/30"
              title="دعم مستمر"
              desc="فريق دعم متاح على مدار الساعة للرد على استفساراتك"
              delay={300}
            />
          </div>
        </div>
      </section>

      {/* ═══════════════ HOW WE WORK SECTION ═══════════════ */}
      <section id="process" className="section-padding bg-slate-100">
        <div className="container-max">
          <div className="text-center mb-16 scroll-fade">
            <h2 className="text-3xl md:text-4xl font-black text-slate-800 mb-4">كيف نعمل؟</h2>
            <p className="text-slate-500 text-base md:text-lg max-w-xl mx-auto">خطوات بسيطة لنجاح نشاطك التجاري</p>
          </div>

          <div className="grid md:grid-cols-2 gap-6 max-w-3xl mx-auto">
            <ProcessStep
              num="01"
              icon={icons.search}
              title="تحليل النشاط التجاري"
              desc="نقوم بدراسة نشاطك التجاري وتحليل المنافسين لفهم احتياجاتك"
              delay={0}
            />
            <ProcessStep
              num="02"
              icon={icons.palette}
              title="إنشاء الهوية الرقمية للنشاط"
              desc="تصميم الشعار والموقع الإلكتروني والبروفايل الاحترافي"
              delay={100}
            />
            <ProcessStep
              num="03"
              icon={icons.rocket}
              title="إطلاق الموقع والإعلانات"
              desc="نشر موقعك وإطلاق حملاتك الإعلانية على جوجل ومنصات التواصل"
              delay={200}
            />
            <ProcessStep
              num="04"
              icon={icons.trendingUp}
              title="جذب العملاء وزيادة الطلبات"
              desc="متابعة النتائج وتحسين الأداء لزيادة العملاء المحتملين"
              delay={300}
            />
          </div>
        </div>
      </section>

      {/* ═══════════════ CTA / CONTACT FORM SECTION ═══════════════ */}
      <section id="contact" className="cta-gradient relative overflow-hidden py-24 md:py-32 px-5 md:px-8">
        {/* Background effects */}
        <div className="absolute inset-0 dot-pattern opacity-30"></div>
        <div className="absolute top-[-10%] right-[-5%] w-[300px] h-[300px] bg-sky-500/10 rounded-full blur-[80px]"></div>
        <div className="absolute bottom-[-10%] left-[-5%] w-[300px] h-[300px] bg-indigo-500/10 rounded-full blur-[80px]"></div>

        <div className="container-max relative z-10">
          <div className="bg-white rounded-[2rem] p-8 md:p-12 lg:p-16 shadow-2xl max-w-3xl mx-auto">
            <div className="text-center mb-10 scroll-fade">
              <div className="inline-flex items-center justify-center w-16 h-16 bg-sky-50 text-sky-600 rounded-2xl mb-6">
                {icons.award}
              </div>
              <h2 className="text-3xl md:text-4xl font-black text-slate-800 mb-4">احصل على تحليل مجاني لنشاطك التجاري</h2>
              <p className="text-slate-500 text-base max-w-lg mx-auto leading-relaxed">
                نقوم بتحليل ظهور نشاطك التجاري على الإنترنت ونقدم لك اقتراحات لتحسين ظهوره وجذب المزيد من العملاء
              </p>
            </div>

            <form className="space-y-5 max-w-xl mx-auto scroll-fade" onSubmit={handleFormSubmit}>
              <div className="grid md:grid-cols-2 gap-5">
                <div className="text-right">
                  <label className="block text-sm font-bold text-slate-700 mb-2 pr-1">اسم النشاط التجاري</label>
                  <input
                    type="text"
                    placeholder="مثال: مطعم الفؤاد"
                    value={formData.businessName}
                    onChange={(e) => setFormData({ ...formData, businessName: e.target.value })}
                    className={`input-field w-full bg-slate-50 border ${formStatus === 'error' && !formData.businessName ? 'border-red-400' : 'border-slate-200'} rounded-xl px-5 py-3.5 text-sm outline-none focus:border-sky-400 transition-all`}
                  />
                </div>
                <div className="text-right">
                  <label className="block text-sm font-bold text-slate-700 mb-2 pr-1">رقم الجوال</label>
                  <input
                    type="tel"
                    placeholder="05xxxxxxxx"
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    className={`input-field w-full bg-slate-50 border ${formStatus === 'error' && !formData.phone ? 'border-red-400' : 'border-slate-200'} rounded-xl px-5 py-3.5 text-sm outline-none focus:border-sky-400 transition-all`}
                    dir="ltr"
                  />
                </div>
              </div>
              <div className="text-right">
                <label className="block text-sm font-bold text-slate-700 mb-2 pr-1">المدينة</label>
                <input
                  type="text"
                  placeholder="مثال: الرياض"
                  value={formData.city}
                  onChange={(e) => setFormData({ ...formData, city: e.target.value })}
                  className={`input-field w-full bg-slate-50 border ${formStatus === 'error' && !formData.city ? 'border-red-400' : 'border-slate-200'} rounded-xl px-5 py-3.5 text-sm outline-none focus:border-sky-400 transition-all`}
                />
              </div>

              {formStatus === 'error' && (
                <p className="text-red-500 text-sm text-center font-bold">يرجى ملء جميع الحقول المطلوبة</p>
              )}
              
              {formStatus === 'success' && (
                <p className="text-emerald-600 text-sm text-center font-bold">تم إرسال طلبك بنجاح! سيتم تحويلك إلى واتساب...</p>
              )}

              <button
                type="submit"
                className="btn-primary w-full bg-sky-600 hover:bg-sky-700 text-white font-bold py-4 rounded-xl text-lg shadow-lg shadow-sky-500/20 transition-all active:scale-[0.98]"
              >
                ارسل طلب التحليل الآن
              </button>
            </form>
          </div>
        </div>
      </section>

      {/* ═══════════════ FOOTER ═══════════════ */}
      <footer className="bg-[#0B1120] text-white py-16 md:py-20 px-5 md:px-8">
        <div className="container-max">
          <div className="grid md:grid-cols-3 gap-12 pb-12 border-b border-white/10">
            {/* Brand */}
            <div className="md:col-span-1 space-y-5">
              <Logo />
              <p className="text-slate-400 text-sm leading-relaxed max-w-sm">
                شريككم الموثوق للتحول الرقمي في المملكة العربية السعودية. نوفر حلولاً مبتكرة لمساعدة الشركات والمؤسسات على النمو والازدهار في العصر الرقمي.
              </p>
              {/* Social icons */}
              <div className="flex gap-3">
                {['facebook', 'twitter', 'instagram'].map((social) => (
                  <a key={social} href="#" className="w-10 h-10 rounded-lg bg-white/5 border border-white/10 flex items-center justify-center hover:bg-sky-600 hover:border-sky-600 transition-all text-slate-400 hover:text-white">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="w-4 h-4">
                      <circle cx="12" cy="12" r="10"/>
                    </svg>
                  </a>
                ))}
              </div>
            </div>

            {/* Quick Links */}
            <div className="space-y-5">
              <h3 className="text-base font-bold">روابط سريعة</h3>
              <ul className="space-y-3 text-sm text-slate-400">
                <li><a href="#" className="hover:text-green-400 transition-colors">الرئيسية</a></li>
                <li><a href="#services" className="hover:text-green-400 transition-colors">خدماتنا</a></li>
                <li><a href="#why-us" className="hover:text-green-400 transition-colors">لماذا نحن؟</a></li>
                <li><a href="#process" className="hover:text-green-400 transition-colors">كيف نعمل؟</a></li>
                <li><a href="#contact" className="hover:text-green-400 transition-colors">تواصل معنا</a></li>
              </ul>
            </div>

            {/* Contact Info */}
            <div className="space-y-5">
              <h3 className="text-base font-bold">تواصل معنا</h3>
              <ul className="space-y-4 text-sm text-slate-400">
                <li className="flex items-center gap-3">
                  {icons.mapPin}
                  <span>الرياض، المملكة العربية السعودية</span>
                </li>
                <li>
                  <a href="tel:+966509476497" className="flex items-center gap-3 hover:text-green-400 transition-colors">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-5 h-5"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z"/></svg>
                    <span dir="ltr">+966 50 947 6497</span>
                  </a>
                </li>
                <li className="flex items-center gap-3">
                  {icons.mail}
                  <span>info@numuw.sa</span>
                </li>
              </ul>
              {/* WhatsApp CTA */}
              <a
                href={WHATSAPP_LINK}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 bg-green-600 hover:bg-green-700 text-white px-6 py-3 rounded-xl text-sm font-bold transition-all mt-2"
              >
                <svg viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/></svg>
                تواصل معنا الآن
              </a>
            </div>
          </div>

          {/* Copyright */}
          <div className="pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-slate-500 text-xs">
            <p>© 2024 نمو للأعمال. جميع الحقوق محفوظة.</p>
            <div className="flex gap-6">
              <a href="#" className="hover:text-white transition-colors">سياسة الخصوصية</a>
              <a href="#" className="hover:text-white transition-colors">الشروط والأحكام</a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;
