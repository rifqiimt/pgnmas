import React, { useState, useEffect } from 'react';
import { 
  Menu, X, Phone, Mail, MapPin, ArrowRight, Instagram, Facebook, 
  Linkedin, Globe, ShieldCheck, Wrench, FileText, Car, User, 
  Truck, Building2, Flame, Package, Sparkles, CheckCircle2,
  FileCheck2, Check, Smartphone, Search, Server, Clock, Trophy,
  Landmark, Briefcase, Zap, BarChart3, Apple, Play
} from 'lucide-react';

// ==========================================
// 1. GLOBAL CONFIGURATION & UTILS
// ==========================================

const brandConfig = {
  home: {
    name: "PGNMAS GROUP",
    logoImg: "pgnmas.jpeg", // GANTI DENGAN URL LOGO PGNMAS
    desc: "Mitra strategis bisnis Anda yang menyediakan solusi terintegrasi.",
    address: "Menara PGNMAS Lt. 12, Jakarta Selatan",
    mapLink: "https://maps.google.com/?q=Menara+PGNMAS+Jakarta",
    email: "hello@pgnmas.com",
    emailLink: "mailto:hello@pgnmas.com",
    phone: "(021) 500-1234",
    phoneLink: "tel:0215001234",
    themeClass: "bg-gray-900", 
    logoClass: "bg-[#1f4374]"
  },
  filexpert: {
    name: "FILE EXPERT",
    logoImg: "logo-filexpert.png", // GANTI DENGAN URL LOGO FILEXPERT
    desc: "Solusi manajemen arsip profesional untuk efisiensi bisnis Anda.",
    address: "Kelapa Gading Barat, Jakarta Utara",
    mapLink: "https://maps.google.com/?q=Kelapa+Gading+Barat+Jakarta+Utara",
    email: "fileexpert-mkt@gmail.com",
    emailLink: "mailto:fileexpert-mkt@gmail.com",
    phone: "+62 21 1234 5678",
    phoneLink: "tel:+622112345678",
    themeClass: "bg-green-900",
    logoClass: "bg-yellow-400 text-green-900"
  },
  fleedy: {
    name: "FLEEDY",
    logoImg: "logo-fleedy.png", // GANTI DENGAN URL LOGO FLEEDY
    desc: "Solusi transportasi terbaik dengan standar keselamatan tertinggi.",
    address: "Jakarta, Indonesia",
    mapLink: "https://maps.google.com/?q=Jakarta+Indonesia",
    email: "commercial@pgnmas.co.id",
    emailLink: "mailto:commercial@pgnmas.co.id",
    phone: "+62 857-7540-7472 (WA)",
    phoneLink: "https://wa.me/6285775407472",
    themeClass: "bg-[#1f4374]",
    logoClass: "bg-white text-[#1f4374]"
  },
  spativm: {
    name: "SPATIUM",
    logoImg: "logo-spatium.png", // GANTI DENGAN URL LOGO SPATIUM
    desc: "Mitra terpercaya dalam pengelolaan fasilitas gedung.",
    address: "Jakarta, Indonesia",
    mapLink: "https://maps.google.com/?q=Jakarta+Indonesia",
    email: "hello@spatium.co.id",
    emailLink: "mailto:hello@spatium.co.id",
    phone: "(021) 1234-5678",
    phoneLink: "tel:02112345678",
    themeClass: "bg-slate-900",
    logoClass: "bg-cyan-500 text-white"
  }
};

// ==========================================
// 2. SHARED COMPONENTS (Navbar & Footer)
// ==========================================

const Navbar = ({ activePage, setPage }) => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const getNavClass = (pageName) => {
    const base = "px-5 py-2 rounded-full text-sm font-semibold transition-all ";
    if (activePage === pageName) {
      if (pageName === 'home') return base + "bg-white shadow-sm text-[#1f4374] font-bold ring-1 ring-gray-200";
      if (pageName === 'filexpert') return base + "bg-green-100 text-green-800 shadow-sm font-bold ring-1 ring-green-200";
      if (pageName === 'fleedy') return base + "bg-blue-100 text-[#1f4374] shadow-sm font-bold ring-1 ring-blue-200";
      if (pageName === 'spativm') return base + "bg-cyan-100 text-cyan-800 shadow-sm font-bold ring-1 ring-cyan-200";
    }
    return base + "text-gray-500 hover:text-gray-900 hover:bg-gray-100";
  };

  const getButtonColor = () => {
    if (activePage === 'filexpert') return 'bg-green-700 hover:bg-green-800';
    if (activePage === 'fleedy') return 'bg-[#1f4374] hover:bg-blue-900';
    if (activePage === 'spativm') return 'bg-cyan-600 hover:bg-cyan-700';
    return 'bg-gray-900 hover:bg-black';
  };

  return (
    <header className="sticky top-0 z-50 bg-white/95 backdrop-blur-md shadow-sm border-b border-gray-100 transition-all duration-300">
      <div className="container mx-auto px-6 h-20 flex justify-between items-center">
        {/* Logo Header (PGNMAS GROUP) */}
        <div className="flex items-center gap-2 cursor-pointer group" onClick={() => setPage('home')}>
          {/* Placeholder Logo - Ganti src dengan logo asli */}
          <img 
            src="pgnmas.jpeg" 
            alt="PGNMAS Group Logo" 
            className="h-10 w-auto object-contain"
          />
        </div>

        {/* Desktop Nav */}
        <nav className="hidden md:flex gap-1 bg-gray-50 p-1 rounded-full border border-gray-200">
          <button onClick={() => setPage('home')} className={getNavClass('home')}>Home</button>
          <button onClick={() => setPage('filexpert')} className={getNavClass('filexpert')}>Filexpert</button>
          <button onClick={() => setPage('fleedy')} className={getNavClass('fleedy')}>Fleedy</button>
          <button onClick={() => setPage('spativm')} className={getNavClass('spativm')}>Spativm</button>
        </nav>

        {/* CTA */}
        <div className="hidden md:block">
          <button onClick={() => document.getElementById('footer').scrollIntoView({ behavior: 'smooth' })} className={`${getButtonColor()} text-white px-6 py-2.5 rounded-full text-sm font-bold transition-all shadow-lg hover:shadow-xl transform hover:-translate-y-0.5`}>
            Hubungi Kami
          </button>
        </div>

        {/* Mobile Toggle */}
        <button className="md:hidden text-gray-600 p-2" onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}>
          {isMobileMenuOpen ? <X /> : <Menu />}
        </button>
      </div>

      {/* Mobile Menu */}
      {isMobileMenuOpen && (
        <div className="md:hidden bg-white border-t border-gray-100 absolute w-full shadow-xl animate-in slide-in-from-top-5 z-40">
          <div className="flex flex-col p-4 gap-2">
            <button onClick={() => {setPage('home'); setIsMobileMenuOpen(false)}} className="text-left px-4 py-3 rounded-lg hover:bg-gray-50 font-semibold text-gray-700">Home</button>
            <button onClick={() => {setPage('filexpert'); setIsMobileMenuOpen(false)}} className="text-left px-4 py-3 rounded-lg hover:bg-green-50 font-semibold text-green-700">Filexpert</button>
            <button onClick={() => {setPage('fleedy'); setIsMobileMenuOpen(false)}} className="text-left px-4 py-3 rounded-lg hover:bg-blue-50 font-semibold text-[#1f4374]">Fleedy</button>
            <button onClick={() => {setPage('spativm'); setIsMobileMenuOpen(false)}} className="text-left px-4 py-3 rounded-lg hover:bg-cyan-50 font-semibold text-cyan-700">Spativm</button>
          </div>
        </div>
      )}
    </header>
  );
};

const Footer = ({ activePage }) => {
  const config = brandConfig[activePage] || brandConfig['home'];

  return (
    <footer id="footer" className={`pt-16 pb-8 border-t border-white/10 text-white transition-colors duration-500 ${config.themeClass}`}>
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
          {/* Brand Identity */}
          <div className="md:col-span-2">
            <div className="flex items-center gap-2 mb-6">
              {/* Logo Layanan di Footer (Dynamic based on Page) */}
              <img 
                src={`https://placehold.co/180x60/transparent/white?text=${config.name}`} 
                alt={`${config.name} Logo`} 
                className="h-12 w-auto object-contain"
              />
            </div>
            <p className="text-white/70 text-sm leading-relaxed mb-6 max-w-sm">{config.desc}</p>
            <div className="flex gap-4">
              <a href="#" className="w-8 h-8 rounded-full bg-white/10 flex items-center justify-center hover:bg-white/30 transition"><Instagram size={16} /></a>
              <a href="#" className="w-8 h-8 rounded-full bg-white/10 flex items-center justify-center hover:bg-white/30 transition"><Facebook size={16} /></a>
              <a href="#" className="w-8 h-8 rounded-full bg-white/10 flex items-center justify-center hover:bg-white/30 transition"><Linkedin size={16} /></a>
            </div>
          </div>

          {/* Contact Details (CLICKABLE) */}
          <div className="md:col-span-2">
            <h4 className="font-bold mb-6 text-white text-sm uppercase tracking-wider">Contact Info</h4>
            <ul className="space-y-4 text-sm text-white/70">
              <li>
                <a href={config.mapLink} target="_blank" rel="noopener noreferrer" className="flex gap-3 items-start hover:text-white transition-colors group">
                  <MapPin size={20} className="shrink-0 group-hover:scale-110 transition-transform" /> 
                  <span className="group-hover:underline">{config.address}</span>
                </a>
              </li>
              <li>
                <a href={config.emailLink} className="flex gap-3 items-center hover:text-white transition-colors group">
                  <Mail size={20} className="shrink-0 group-hover:scale-110 transition-transform" /> 
                  <span className="group-hover:underline">{config.email}</span>
                </a>
              </li>
              <li>
                <a href={config.phoneLink} target="_blank" rel="noopener noreferrer" className="flex gap-3 items-center hover:text-white transition-colors group">
                  <Phone size={20} className="shrink-0 group-hover:scale-110 transition-transform" /> 
                  <span className="group-hover:underline">{config.phone}</span>
                </a>
              </li>
            </ul>
          </div>
        </div>
        <div className="border-t border-white/10 pt-8 text-xs text-white/50 text-center md:text-left">
          <p>&copy; 2024 PGNMAS Group. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

// ==========================================
// 3. PAGE COMPONENTS (FULL CONTENT)
// ==========================================

// --- PAGE: HOME ---
const HomePage = ({ setPage }) => {
  return (
    <div className="animate-in fade-in zoom-in duration-500">
      <section className="relative bg-white overflow-hidden py-24 lg:py-32">
        <div className="absolute top-0 right-0 -z-10 w-[600px] h-[600px] bg-blue-50 rounded-full blur-3xl opacity-50 translate-x-1/3 -translate-y-1/4"></div>
        <div className="absolute bottom-0 left-0 -z-10 w-[400px] h-[400px] bg-yellow-50 rounded-full blur-3xl opacity-50 -translate-x-1/4 translate-y-1/4"></div>

        <div className="container mx-auto px-6 text-center">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white border border-gray-200 shadow-sm text-xs font-bold tracking-wide text-gray-500 mb-8">
            <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></span> PGNMAS GROUP INTEGRATED SERVICES
          </div>
          <h1 className="text-3xl md:text-5xl font-extrabold text-gray-900 mb-8 leading-tight tracking-tight">
            Satu Ekosistem. <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600">Solusi Tanpa Batas.</span>
          </h1>
          <p className="text-sm md:text-base text-gray-500 mb-12 max-w-2xl mx-auto leading-relaxed">
            Menyatukan layanan manajemen dokumen, logistik terintegrasi, dan pengelolaan properti profesional dalam satu atap.
          </p>
          <div className="flex justify-center">
            <button onClick={() => document.getElementById('services').scrollIntoView({ behavior: 'smooth' })} className="bg-[#1f4374] text-white px-8 py-4 rounded-full font-bold hover:bg-blue-900 transition shadow-lg shadow-blue-900/20 text-sm">
              Jelajahi Layanan
            </button>
          </div>
        </div>
      </section>

      <section id="services" className="py-24 bg-gray-50 border-t border-gray-100">
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div onClick={() => setPage('filexpert')} className="group bg-white rounded-[2rem] p-8 shadow-sm hover:shadow-2xl hover:shadow-green-900/10 hover:-translate-y-2 transition-all duration-300 cursor-pointer border border-transparent hover:border-green-100 relative overflow-hidden">
              <div className="absolute top-0 right-0 w-32 h-32 bg-green-50 rounded-bl-[100px] -mr-10 -mt-10 transition-transform group-hover:scale-110"></div>
              <div className="w-16 h-16 bg-green-100 rounded-2xl flex items-center justify-center text-green-700 mb-8 relative z-10 group-hover:bg-green-600 group-hover:text-white transition-colors"><FileCheck2 className="w-8 h-8" /></div>
              <h3 className="text-lg font-bold text-gray-900 mb-3 group-hover:text-green-700 transition-colors">Filexpert</h3>
              <p className="text-gray-500 text-sm mb-8 leading-relaxed">Solusi arsip digital & fisik. Penataan, penyimpanan, dan alih media dokumen.</p>
              <span className="inline-flex items-center gap-2 text-sm font-bold text-green-700">Explore <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" /></span>
            </div>
            <div onClick={() => setPage('fleedy')} className="group bg-white rounded-[2rem] p-8 shadow-sm hover:shadow-2xl hover:shadow-blue-900/10 hover:-translate-y-2 transition-all duration-300 cursor-pointer border border-transparent hover:border-blue-100 relative overflow-hidden">
              <div className="absolute top-0 right-0 w-32 h-32 bg-blue-50 rounded-bl-[100px] -mr-10 -mt-10 transition-transform group-hover:scale-110"></div>
              <div className="w-16 h-16 bg-blue-100 rounded-2xl flex items-center justify-center text-[#1f4374] mb-8 relative z-10 group-hover:bg-[#1f4374] group-hover:text-white transition-colors"><Truck className="w-8 h-8" /></div>
              <h3 className="text-lg font-bold text-gray-900 mb-3 group-hover:text-[#1f4374] transition-colors">Fleedy</h3>
              <p className="text-gray-500 text-sm mb-8 leading-relaxed">Manajemen transportasi terintegrasi. Sewa kendaraan dan fleet management.</p>
              <span className="inline-flex items-center gap-2 text-sm font-bold text-[#1f4374]">Explore <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" /></span>
            </div>
            <div onClick={() => setPage('spativm')} className="group bg-white rounded-[2rem] p-8 shadow-sm hover:shadow-2xl hover:shadow-cyan-900/10 hover:-translate-y-2 transition-all duration-300 cursor-pointer border border-transparent hover:border-cyan-100 relative overflow-hidden">
              <div className="absolute top-0 right-0 w-32 h-32 bg-cyan-50 rounded-bl-[100px] -mr-10 -mt-10 transition-transform group-hover:scale-110"></div>
              <div className="w-16 h-16 bg-cyan-100 rounded-2xl flex items-center justify-center text-cyan-600 mb-8 relative z-10 group-hover:bg-cyan-600 group-hover:text-white transition-colors"><Building2 className="w-8 h-8" /></div>
              <h3 className="text-lg font-bold text-gray-900 mb-3 group-hover:text-cyan-600 transition-colors">Spativm</h3>
              <p className="text-gray-500 text-sm mb-8 leading-relaxed">Building management profesional. Housekeeping, security, dan maintenance.</p>
              <span className="inline-flex items-center gap-2 text-sm font-bold text-cyan-600">Explore <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" /></span>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

// --- PAGE: FLEEDY (Full Content) ---
const FleedyPage = () => {
  const SERVICES_DATA = [
    { title: "Sewa Kendaraan", description: "Layanan penyewaan unit kendaraan terbaru lepas kunci untuk kebutuhan operasional harian atau jangka panjang perusahaan Anda.", icon: Car },
    { title: "Sewa dengan Supir", description: "Paket penyewaan lengkap dengan pengemudi profesional yang terlatih, bersertifikasi, dan berpengalaman.", icon: User },
    { title: "Fleet Management", description: "Solusi lengkap mencakup administrasi handal, bengkel resmi, kartu BBM Pertamina nasional, driver bersertifikasi, serta opsi converter kit.", icon: MapPin },
  ];

  const FEATURES_DATA = [
    { title: "Asuransi All-Risk", description: "Perlindungan menyeluruh untuk setiap unit kendaraan.", icon: ShieldCheck },
    { title: "Servis Berkala", description: "Jadwal servis rutin di bengkel resmi.", icon: Wrench },
    { title: "Toolkit Lengkap", description: "Setiap unit dilengkapi peralatan darurat standar.", icon: Car },
    { title: "Dokumen Lengkap", description: "Jaminan kelengkapan surat-surat kendaraan.", icon: FileText },
  ];

  const STATS_DATA = [
    { value: "964", label: "Total Unit Aset" },
    { value: "153 M", label: "Pendapatan (IDR)" },
    { value: "12+", label: "Lelang Diikuti" },
    { value: "5", label: "Kemenangan Tender" },
  ];

  const CLIENTS_DATA = [
    { name: "SKK Migas", logo: "skk.png" },
    { name: "Pertamina", logo: "pertamina.png" },
    { name: "Pertagas", logo: "pertagas.png" },
    { name: "Perta Samtan", logo: "perta.jpg" },
    { name: "EP Cepu", logo: "ep cepu.png" },
    { name: "Patra Niaga", logo: "patra.png" },
    { name: "Hulu Rokan", logo: "rokan.png" },
    { name: "Nusantara Regas", logo: "nusantara.png" },
    { name: "Pertamina Power", logo: "power.png" },
    { name: "Hulu Energi", logo: "energi.png" },
    { name: "TGI", logo: "tgi.png" },
    { name: "Petrochina", logo: "petrochina.png" }
  ];

  return (
    <div className="font-sans text-gray-900 bg-[#fefefe] animate-in fade-in slide-in-from-bottom-4 duration-500">
      {/* Hero */}
      <section className="relative pt-20 pb-16 lg:pt-28 lg:pb-16 overflow-hidden">
        <div className="absolute top-0 right-0 -z-10 opacity-10 pointer-events-none">
          <div className="w-[400px] h-[400px] bg-[#67c7ef] rounded-full blur-[80px] translate-x-1/3 -translate-y-1/4"></div>
        </div>
        <div className="max-w-6xl mx-auto px-6 text-center">
          <div className="inline-flex items-center gap-2 px-3 py-1 bg-blue-50 rounded-full text-[#1f4374] font-semibold text-[10px] uppercase tracking-wider mx-auto border border-blue-100 mb-6">
            <span className="w-1.5 h-1.5 bg-[#1f4374] rounded-full animate-pulse"></span>
            Manajemen Transportasi Terintegrasi
          </div>
          <h1 className="text-3xl md:text-5xl font-bold text-[#1f4374] leading-tight max-w-3xl mx-auto mb-6">
            Your Business Partner on <span className="text-[#67c7ef]">The Road</span>
          </h1>
          <p className="text-gray-600 leading-relaxed max-w-xl mx-auto mb-2 text-sm">
            Layanan pengelolaan kendaraan operasional komprehensif. Terintegrasi dengan <b>Aplikasi Fleedy</b> untuk monitoring real-time dan efisiensi biaya.
          </p>
          <p className="text-xs font-bold text-gray-500 mb-8 uppercase tracking-widest">
            Powered by <span className="text-[#1f4374]">PERMATA (PGN MAS)</span>
          </p>

          <div className="flex flex-col sm:flex-row gap-3 pt-4 justify-center">
            <button 
              onClick={() => document.getElementById('footer').scrollIntoView({ behavior: 'smooth' })}
              className="px-6 py-2.5 bg-[#1f4374] text-white rounded-lg text-sm font-bold hover:bg-blue-900 transition flex items-center justify-center gap-2 shadow-lg shadow-blue-900/10 group"
            >
              Hubungi Kami
              <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
            </button>
            <button 
              onClick={() => document.getElementById('about').scrollIntoView({ behavior: 'smooth' })}
              className="px-6 py-2.5 bg-white text-[#1f4374] border border-[#1f4374]/20 rounded-lg text-sm font-bold hover:bg-gray-50 transition cursor-pointer flex items-center justify-center"
            >
              Tentang Fleedy
            </button>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-10 bg-white">
        <div className="max-w-6xl mx-auto px-6 flex flex-col lg:flex-row items-center gap-12">
          <div className="lg:w-1/2 w-full">
             <div className="aspect-video bg-gradient-to-br from-[#f0f9ff] to-[#e0f2fe] rounded-2xl border border-gray-100 flex items-center justify-center p-8">
                <div className="text-center p-6 bg-white/60 backdrop-blur-sm rounded-xl border border-white">
                  <div className="flex justify-center mb-3"><Smartphone className="text-[#1f4374] w-8 h-8"/></div>
                  <h3 className="text-lg font-bold text-[#1f4374]">Fleedy App Integration</h3>
                  <p className="text-xs text-gray-600 font-medium">GPS • Google Maps • Real Time Monitoring</p>
                </div>
             </div>
          </div>
          <div className="lg:w-1/2 space-y-6">
            <h2 className="text-[#1f4374] text-2xl font-bold leading-tight">
              Solusi Kendaraan Operasional <br/> Yang Efisien & Terukur
            </h2>
            <p className="text-gray-600 text-sm leading-relaxed">
              <b>Fleedy</b> adalah produk unggulan dari PERMATA untuk pengelolaan kendaraan operasional secara komprehensif. Layanan kami mencakup sewa kendaraan, penyediaan pengemudi tersertifikasi, hingga manajemen BBM dan perawatan.
            </p>
            <div className="grid grid-cols-2 gap-3 pt-2">
              {STATS_DATA.map((stat, idx) => (
                <div key={idx} className="bg-gray-50 p-4 rounded-xl border border-gray-100 hover:border-blue-100 transition-colors">
                  <div className="text-xl font-bold text-[#1f4374]">{stat.value}</div>
                  <div className="text-[10px] uppercase tracking-wide text-gray-500 mt-1 font-medium">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section className="py-12 bg-gray-50">
        <div className="max-w-6xl mx-auto px-6">
          <div className="text-center mb-10">
            <h2 className="text-[#1f4374] text-2xl font-bold mb-2">Layanan Kami</h2>
            <p className="text-gray-500 text-sm max-w-lg mx-auto">Solusi komprehensif untuk kebutuhan mobilitas perusahaan BUMN, Swasta, dan Kementerian.</p>
          </div>
          <div className="grid md:grid-cols-3 gap-6">
            {SERVICES_DATA.map((service, index) => (
              <div key={index} className="bg-[#1f4374] p-6 rounded-xl shadow-md border border-transparent hover:shadow-xl hover:-translate-y-1 transition-all duration-300 group flex flex-col items-start">
                <div className="w-10 h-10 bg-white rounded-lg flex items-center justify-center mb-4 transition-transform duration-300 group-hover:scale-110 shadow-inner">
                  <service.icon size={20} className="text-[#1f4374]" />
                </div>
                <h3 className="text-base font-bold text-white mb-2 leading-tight">{service.title}</h3>
                <p className="text-blue-100 text-xs leading-relaxed flex-grow">{service.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Us Section */}
      <section className="py-12 bg-white relative overflow-hidden">
        <div className="max-w-6xl mx-auto px-6 relative z-10">
          <div className="flex flex-col lg:flex-row gap-10 items-start">
            <div className="lg:w-1/3 sticky top-24">
              <div className="inline-flex items-center gap-2 px-3 py-1 bg-blue-50 rounded-full text-[#1f4374] font-semibold text-[10px] uppercase tracking-wider mb-4 border border-blue-100">
                <span className="w-1.5 h-1.5 bg-[#1f4374] rounded-full animate-pulse"></span> Why Choose Us
              </div>
              <h2 className="text-[#1f4374] text-2xl md:text-3xl font-bold mb-4 leading-tight">Keunggulan <br/> <span className="text-[#67c7ef]">Fleedy</span></h2>
              <p className="text-gray-500 text-sm leading-relaxed mb-6">Kami beradaptasi menuju era transisi energi dengan armada kendaraan listrik (EV) dan Hybrid.</p>
            </div>
            <div className="lg:w-2/3 grid sm:grid-cols-2 gap-5">
              {FEATURES_DATA.map((feature, index) => (
                <div key={index} className="bg-white p-5 rounded-2xl shadow-sm border border-gray-100 hover:border-[#67c7ef] hover:shadow-lg transition-all duration-300 group h-full flex flex-col relative overflow-hidden">
                  <div className="absolute top-0 right-0 w-20 h-20 bg-blue-50 rounded-bl-[50px] -mr-10 -mt-10 transition-all group-hover:bg-[#67c7ef]/10"></div>
                  <div className="w-10 h-10 bg-blue-50 rounded-lg flex items-center justify-center mb-4 group-hover:bg-[#1f4374] transition-colors duration-300 relative z-10">
                    <feature.icon size={20} className="text-[#1f4374] group-hover:text-white transition-colors duration-300" />
                  </div>
                  <h3 className="text-base font-bold text-[#1f4374] mb-2 relative z-10">{feature.title}</h3>
                  <p className="text-xs text-gray-500 leading-relaxed flex-grow relative z-10">{feature.description}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Clients Section */}
      <section className="py-10 bg-gray-50 border-t border-gray-100">
        <div className="max-w-6xl mx-auto px-6 text-center">
          <h2 className="text-[#1f4374] text-lg font-bold mb-8">Dipercaya Oleh Mitra Korporasi</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-4 items-center">
            {CLIENTS_DATA.map((client, index) => (
              <div key={index} className="flex items-center justify-center p-3 bg-white rounded-lg shadow-sm border border-gray-100 hover:shadow-md hover:border-[#1f4374]/30 transition-all duration-300 group h-16">
                <img 
                  src={client.logo} 
                  alt={`${client.name} Logo`} 
                  className="max-h-full max-w-full w-auto object-contain grayscale group-hover:grayscale-0 transition-all duration-300 opacity-60 group-hover:opacity-100" 
                  onError={(e) => { e.target.style.display = 'none'; e.target.nextSibling.style.display = 'block'; }} 
                />
                <span className="hidden text-xs font-bold text-gray-400 uppercase tracking-wide group-hover:text-[#1f4374]">{client.name}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Pre-Footer: App Download - With Background Image */}
      <section className="relative py-20 overflow-hidden">
         {/* Background Image */}
         <div className="absolute inset-0 z-0">
            <img 
              src="bg.png" 
              alt="Fleedy Background" 
              className="w-full object-cover"
            />
            <div className="absolute inset-0 bg-black/"></div>
         </div>

         <div className="relative z-10 max-w-6xl mx-auto px-6 text-center">
             <h2 className="text-xl md:text-3xl font-bold text-white mb-8 drop-shadow-md">Ready to experience Fleedy?</h2>
             <div className="flex flex-col sm:flex-row justify-center gap-4">
                 {/* App Store Button - Gambar Logo */}
                 <a href="https://apps.apple.com/us/app/fleedy/id1605578677" target="_blank" rel="noopener noreferrer" className="hover:opacity-80 transition hover:-translate-y-1">
                    <img 
                      src="https://upload.wikimedia.org/wikipedia/commons/3/3c/Download_on_the_App_Store_Badge.svg" 
                      alt="Download on the App Store" 
                      className="h-12 w-auto"
                    />
                 </a>
                 {/* Google Play Button - Gambar Logo */}
                 <a href="https://play.google.com/store/apps/details?id=com.pgnmas.fleedy&hl=id" target="_blank" rel="noopener noreferrer" className="hover:opacity-80 transition hover:-translate-y-1">
                    <img 
                      src="https://upload.wikimedia.org/wikipedia/commons/7/78/Google_Play_Store_badge_EN.svg" 
                      alt="Get it on Google Play" 
                      className="h-12 w-auto"
                    />
                 </a>
             </div>
         </div>
      </section>
    </div>
  );
};

// --- PAGE: SPATIVM (Full Content) ---
const SpativmPage = () => {
  return (
    <div className="font-sans text-slate-800 bg-white animate-in fade-in slide-in-from-bottom-4 duration-500">
      {/* Hero */}
      <section className="relative pt-20 pb-20 md:pt-32 md:pb-32 overflow-hidden bg-slate-50">
        <div className="absolute top-0 right-0 w-1/2 h-full bg-gradient-to-bl from-blue-50 to-transparent rounded-bl-[100px] -z-10 opacity-60"></div>
        <div className="absolute bottom-0 left-0 w-1/3 h-1/2 bg-gradient-to-tr from-cyan-50 to-transparent rounded-tr-[100px] -z-10 opacity-60"></div>
        <div className="container mx-auto px-6 flex flex-col md:flex-row items-center gap-12">
          <div className="md:w-1/2 space-y-6">
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-blue-100 text-blue-700 rounded-full text-xs font-semibold tracking-wide">
              <Sparkles size={16} /> <span>Unit Bisnis PERMATA</span>
            </div>
            {/* Font reduced to match Fleedy (3xl-5xl) */}
            <h1 className="text-3xl md:text-5xl font-bold text-slate-900 leading-tight">
              Manajemen Fasilitas <br /> <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-500 to-blue-600">Terintegrasi & Profesional</span>
            </h1>
            {/* Text reduced to sm */}
            <p className="text-sm text-slate-600 leading-relaxed max-w-lg">
              Solusi Building Management komprehensif mulai dari Housekeeping, Security, hingga Maintenance Teknis untuk aset vital dan komersial Anda.
            </p>
            <p className="text-base font-medium text-slate-800 italic">"Simplify the Complicated One"</p>
            
            {/* Restored Spativm Hero Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 pt-4">
              <button onClick={() => document.getElementById('layanan').scrollIntoView({ behavior: 'smooth' })} className="flex items-center justify-center gap-2 bg-slate-900 text-white px-8 py-3 rounded-full hover:bg-slate-800 transition-all hover:shadow-xl text-sm font-bold">
                Jelajahi Layanan <ArrowRight size={18} />
              </button>
              <button onClick={() => document.getElementById('footer').scrollIntoView({ behavior: 'smooth' })} className="flex items-center justify-center gap-2 px-8 py-3 rounded-full border border-slate-300 text-slate-700 hover:border-blue-500 hover:text-blue-600 transition-all bg-white text-sm font-bold">
                Hubungi Tim Ahli
              </button>
            </div>
          </div>
          <div className="md:w-1/2 relative">
            <div className="relative z-10 bg-white p-2 rounded-3xl shadow-2xl transform rotate-2 hover:rotate-0 transition-transform duration-500">
               <div className="bg-slate-100 rounded-2xl overflow-hidden h-64 md:h-96 w-full flex items-center justify-center relative">
                  <div className="absolute inset-0 bg-gradient-to-br from-blue-500/10 to-cyan-500/10 z-0"></div>
                  <Building2 size={120} className="text-slate-300 relative z-10" />
                  <div className="absolute bottom-6 left-6 right-6 bg-white/90 backdrop-blur p-4 rounded-xl shadow-sm border border-slate-100">
                    <div className="flex items-center gap-3">
                      <div className="p-2 bg-green-100 text-green-600 rounded-full"><CheckCircle2 size={20} /></div>
                      <div>
                        <p className="text-sm font-bold text-slate-800">Operational Excellence</p>
                        <p className="text-xs text-slate-500">Standar Pengelolaan BUMN</p>
                      </div>
                    </div>
                  </div>
               </div>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-12 bg-slate-900 text-white -mt-10 relative z-20 mx-4 md:mx-12 rounded-3xl shadow-2xl">
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 text-center divide-y md:divide-y-0 md:divide-x divide-slate-700">
            {/* Numbers reduced to 2xl to be closer to Fleedy's xl/2xl look */}
            <div className="p-4"><div className="text-2xl font-bold text-cyan-400 mb-2">419 Ribu+</div><p className="text-[10px] text-slate-300 uppercase tracking-wider">m² Total Luas Dikelola</p></div>
            <div className="p-4"><div className="text-2xl font-bold text-cyan-400 mb-2">20.35%</div><p className="text-[10px] text-slate-300 uppercase tracking-wider">Pertumbuhan Kinerja</p></div>
            <div className="p-4"><div className="text-2xl font-bold text-cyan-400 mb-2">174 M+</div><p className="text-[10px] text-slate-300 uppercase tracking-wider">Pendapatan Gedung</p></div>
            <div className="p-4"><div className="text-2xl font-bold text-cyan-400 mb-2">10+</div><p className="text-[10px] text-slate-300 uppercase tracking-wider">Klien Strategis</p></div>
          </div>
        </div>
      </section>

      {/* Service Section */}
      <section id="layanan" className="py-24 bg-white">
        <div className="container mx-auto px-6">
          <div className="text-center mb-16 max-w-3xl mx-auto">
            <span className="text-blue-600 font-bold tracking-widest text-xs uppercase mb-2 block">Layanan Kami</span>
            {/* Reduced from 4xl to 3xl */}
            <h2 className="text-2xl md:text-3xl font-bold text-slate-900 mb-4">Solusi Pemeliharaan Menyeluruh</h2>
            <p className="text-sm text-slate-600">Kami memastikan setiap sudut aset Anda terawat dengan standar keteknikan dan kebersihan tertinggi.</p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-20">
            {/* S1 */}
            <div className="flex flex-col h-full bg-slate-50 rounded-3xl overflow-hidden group hover:shadow-xl transition-all duration-300 border border-slate-100">
              <div className="h-48 bg-blue-600 relative overflow-hidden flex items-center justify-center">
                <div className="absolute inset-0 bg-gradient-to-br from-blue-600 to-cyan-600 opacity-90"></div>
                <Building2 size={48} className="text-white relative z-10" />
              </div>
              <div className="p-8 flex-1 flex flex-col">
                <h3 className="text-lg font-bold text-slate-800 mb-2">Building Management</h3>
                <p className="text-xs font-medium text-blue-600 mb-4">Gedung, Kawasan & Fasilitas Kantor</p>
                <p className="text-slate-600 mb-6 flex-1 text-xs leading-relaxed">Pengelolaan gedung komersial dan perkantoran yang mencakup perawatan fisik, kebersihan, dan kenyamanan penghuni.</p>
                <ul className="space-y-3 text-xs text-slate-700">
                  <li className="flex items-center gap-3"><CheckCircle2 size={16} className="text-cyan-500" /> Housekeeping & Cleaning</li>
                  <li className="flex items-center gap-3"><CheckCircle2 size={16} className="text-cyan-500" /> Security Management</li>
                </ul>
              </div>
            </div>
            {/* S2 */}
            <div className="flex flex-col h-full bg-slate-900 text-white rounded-3xl overflow-hidden group hover:shadow-xl transition-all duration-300 relative">
              <div className="absolute top-0 right-0 p-4"><span className="bg-yellow-500 text-yellow-950 text-xs font-bold px-3 py-1 rounded-full">Vital Asset</span></div>
              <div className="h-48 bg-slate-800 relative overflow-hidden flex items-center justify-center">
                 <div className="absolute inset-0 bg-gradient-to-br from-slate-800 to-slate-900"></div>
                 <Flame size={48} className="text-yellow-500 relative z-10" />
              </div>
              <div className="p-8 flex-1 flex flex-col">
                <h3 className="text-lg font-bold text-white mb-2">Gas Station Facility</h3>
                <p className="text-xs font-medium text-yellow-500 mb-4">Stasiun Gas & Fasilitas Pendukung</p>
                <p className="text-slate-300 mb-6 flex-1 text-xs leading-relaxed">Pemeliharaan khusus untuk lingkungan aset jaringan gas dengan standar HSSE yang ketat.</p>
                <ul className="space-y-3 text-xs text-slate-300">
                  <li className="flex items-center gap-3"><CheckCircle2 size={16} className="text-yellow-500" /> Maintenance Sipil & Utilitas</li>
                  <li className="flex items-center gap-3"><CheckCircle2 size={16} className="text-yellow-500" /> Fire Alarm System</li>
                </ul>
              </div>
            </div>
            {/* S3 */}
            <div className="flex flex-col h-full bg-slate-50 rounded-3xl overflow-hidden group hover:shadow-xl transition-all duration-300 border border-slate-100">
              <div className="h-48 bg-cyan-600 relative overflow-hidden flex items-center justify-center">
                <div className="absolute inset-0 bg-gradient-to-br from-cyan-600 to-blue-500 opacity-90"></div>
                <Package size={48} className="text-white relative z-10" />
              </div>
              <div className="p-8 flex-1 flex flex-col">
                <h3 className="text-lg font-bold text-slate-800 mb-2">Storage & Logistics</h3>
                <p className="text-xs font-medium text-cyan-600 mb-4">Area Penyimpanan Barang</p>
                <p className="text-slate-600 mb-6 flex-1 text-xs leading-relaxed">Pengelolaan gudang arsip dan logistik untuk memastikan barang terorganisir, aman, dan terjaga kondisinya.</p>
                <ul className="space-y-3 text-xs text-slate-700">
                  <li className="flex items-center gap-3"><CheckCircle2 size={16} className="text-blue-500" /> Kebersihan Gudang</li>
                  <li className="flex items-center gap-3"><CheckCircle2 size={16} className="text-blue-500" /> Kontrol Akses</li>
                </ul>
              </div>
            </div>
          </div>

          <div className="col-span-1 lg:col-span-3 mt-8">
            <div className="bg-slate-50 border border-slate-200 rounded-3xl p-8 lg:p-12">
              <h3 className="text-2xl font-bold text-slate-900 mb-6 text-center">Fasilitas & Layanan Pendukung Lainnya</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                {[
                  "Resepsionis & Operator Telepon", "Pengelolaan Parkir & Valet", "Coworking Space Management", "Meeting Room Services",
                  "Unit Diklat & Rumah Dinas", "Pengelolaan Limbah & Lingkungan", "K3 (Health & Safety) Management", "Penyediaan Aksesoris Gedung"
                ].map((service, idx) => (
                  <div key={idx} className="flex items-center gap-3 p-3 bg-white rounded-xl shadow-sm border border-slate-100 hover:border-cyan-300 transition-colors">
                    <div className="bg-blue-100 p-2 rounded-full text-blue-600"><Sparkles size={14} /></div>
                    <span className="text-xs font-semibold text-slate-700">{service}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Portfolio Section */}
      <section className="py-20 bg-slate-50">
         <div className="container mx-auto px-6">
            <div className="text-center mb-12">
              <span className="text-blue-600 font-bold tracking-widest text-xs uppercase mb-2 block">Portfolio Kami</span>
              <h2 className="text-2xl font-bold text-slate-900">Dipercaya Oleh Industri Vital</h2>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {[
                { category: "Oil & Gas / Energy", items: ["PT Pertamina Hulu Energi", "PT Pertamina EP", "Pertagas"], icon: Flame, color: "text-yellow-500" },
                { category: "Pemerintah & BUMN", items: ["Kementerian BUMN", "BULOG", "ASDP Indonesia Ferry"], icon: Landmark, color: "text-blue-600" },
                { category: "Korporasi & Lainnya", items: ["Bank Mega", "PT Perta Samtan Gas", "PT Pertamina Lubricants"], icon: Briefcase, color: "text-cyan-500" }
              ].map((group, idx) => (
                <div key={idx} className="bg-white p-8 rounded-2xl shadow-sm border border-slate-100 hover:shadow-lg transition-all duration-300">
                  <div className="flex items-center gap-3 mb-6">
                    <group.icon className={group.color} size={24}/>
                    <h3 className="font-bold text-lg text-slate-800">{group.category}</h3>
                  </div>
                  <ul className="space-y-3">
                    {group.items.map((client, cIdx) => (
                      <li key={cIdx} className="flex items-center gap-2 text-slate-600 text-xs">
                        <div className="w-1.5 h-1.5 bg-slate-300 rounded-full"></div>{client}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
            <div className="mt-12 bg-white rounded-2xl p-6 border border-slate-200 flex flex-col md:flex-row items-center justify-between gap-6">
              <div className="flex items-center gap-4">
                <div className="p-3 bg-blue-100 text-blue-600 rounded-full"><Trophy size={24} /></div>
                <div>
                  <h4 className="font-bold text-slate-800">Prestasi Internal PGN Group</h4>
                  <p className="text-xs text-slate-600">Perbaikan utilitas gedung pusat (Ketapang), gedung arsip (Klender), & manajemen aset non-jaringan.</p>
                </div>
              </div>
              <div className="text-right hidden md:block">
                 <span className="text-xl font-bold text-slate-800 block">Rp 425.34 Miliar</span>
                 <span className="text-[10px] text-slate-500 uppercase tracking-wide">Total Pendapatan FM 2024</span>
              </div>
            </div>
         </div>
      </section>

      {/* CTA Banner */}
      <section className="py-24 bg-gradient-to-r from-blue-600 to-cyan-600 text-white text-center">
        <div className="container mx-auto px-6">
          <h2 className="text-2xl md:text-4xl font-bold mb-6">Siap Mengelola Aset Anda?</h2>
          <p className="text-sm text-blue-100 mb-10 max-w-2xl mx-auto">Bergabunglah dengan mitra strategis kami di sektor Migas, Pemerintah, dan BUMN untuk pengelolaan fasilitas yang lebih efisien.</p>
          <button className="bg-white text-blue-600 px-10 py-4 rounded-full font-bold text-base hover:shadow-2xl hover:bg-slate-100 transition-all transform hover:-translate-y-1">Hubungi Spatium Sekarang</button>
        </div>
      </section>
    </div>
  );
};

// --- PAGE: FILEXPERT (Full Content) ---
const FilexpertPage = () => {
  const services = [
    { title: "PENATAAN ARSIP", desc: "Layanan penataan fisik arsip sesuai dengan kaidah kearsipan yang berlaku untuk memudahkan temu balik dokumen." },
    { title: "PENGELOLAAN ARSIP", desc: "Manajemen arsip aktif dan inaktif secara sistematis menggunakan sistem penyimpanan yang aman dan terorganisir." },
    { title: "ALIH MEDIA ARSIP", desc: "Proses digitalisasi dokumen fisik menjadi data digital untuk efisiensi ruang dan aksesibilitas data yang cepat." },
    { title: "APLIKASI ARSIP", desc: "Penyediaan software manajemen arsip berbasis web dan mobile untuk kontrol dokumen secara real-time." }
  ];

  return (
    <div className="font-sans text-slate-800 animate-in fade-in slide-in-from-bottom-4 duration-500">
      {/* Hero */}
      <section className="px-6 md:px-12 py-16 md:py-24 max-w-7xl mx-auto grid md:grid-cols-2 gap-16 items-center">
        <div className="space-y-8">
          <div className="inline-block px-4 py-1.5 bg-green-50 border border-green-100 rounded-full">
            <p className="text-xs font-bold text-green-700 tracking-wider uppercase">Solusi Arsip Digital Terbaik</p>
          </div>
          {/* Reduced Hero Font Size */}
          <h1 className="text-3xl md:text-5xl font-black leading-tight text-green-900">
            Siap membenahi <br/><span className="text-yellow-500 italic">& mengelola</span> arsip anda.
          </h1>
          {/* Reduced Text Size */}
          <p className="text-slate-600 text-sm leading-relaxed max-w-lg">Tenaga profesional tersertifikasi yang didukung oleh aplikasi mobile inovatif. Akses data perusahaan Anda kapanpun dan di manapun dengan aman.</p>
          <button className="bg-green-700 text-white px-9 py-4 rounded-2xl font-black hover:bg-green-800 transition-all shadow-xl shadow-green-100 flex items-center gap-2 group text-sm">
            Lihat Layanan <div className="w-2 h-2 bg-yellow-400 rounded-full group-hover:scale-150 transition-transform"></div>
          </button>
        </div>
        <div className="relative flex justify-center">
          <div className="w-72 h-72 md:w-[450px] md:h-[450px] bg-green-50 rounded-[60px] rotate-6 flex items-center justify-center relative overflow-hidden">
             <span className="text-yellow-400 text-[180px] md:text-[300px] font-black italic opacity-20 select-none -rotate-12">X</span>
          </div>
        </div>
      </section>

      {/* Services */}
      <section className="px-6 md:px-12 py-20">
        <div className="bg-green-800 rounded-[50px] p-8 md:p-20 text-white shadow-2xl shadow-green-900/20">
          <div className="grid md:grid-cols-2 gap-12 mb-20 items-end">
            {/* Reduced Section Header */}
            <div><h2 className="text-2xl md:text-3xl font-black text-yellow-400 leading-tight">Layanan <br/>Profesional Kami</h2></div>
            <p className="text-green-50 text-sm leading-relaxed opacity-80 border-l-4 border-yellow-400 pl-6">Solusi komprehensif untuk digitalisasi dan tata kelola arsip perusahaan guna meningkatkan efisiensi dan keamanan data jangka panjang.</p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {services.map((service, idx) => (
              <div key={idx} className="bg-white p-8 rounded-[32px] text-green-950 space-y-5 hover:-translate-y-3 transition-all duration-300 cursor-pointer shadow-lg">
                <div className="w-12 h-12 bg-yellow-400 rounded-2xl flex items-center justify-center font-black text-xl">{idx + 1}</div>
                {/* Reduced Card Title */}
                <h3 className="font-black text-base leading-tight uppercase tracking-tight">{service.title}</h3>
                {/* Reduced Card Text */}
                <p className="text-xs leading-relaxed font-medium text-slate-500">{service.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* About */}
      <section className="bg-yellow-400 px-6 md:px-12 py-24">
        <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-16 items-center">
          <div className="rounded-[40px] overflow-hidden shadow-2xl border-8 border-white">
             <img src="https://images.unsplash.com/photo-1573497019940-1c28c88b4f3e?auto=format&fit=crop&q=80&w=1000" alt="Tim Profesional" className="w-full h-[450px] object-cover"/>
          </div>
          <div className="space-y-8">
            <h2 className="text-2xl md:text-3xl font-black text-green-900 leading-tight">Kenapa Memilih <br/><span className="bg-white px-4 py-1 rounded-xl text-green-700">FILE EXPERT</span>?</h2>
            <p className="text-green-900 text-sm leading-relaxed font-bold opacity-80">Kami memahami bahwa arsip adalah aset berharga. Fokus kami adalah memastikan setiap dokumen dapat ditemukan dalam hitungan detik.</p>
            <div className="grid gap-4">
               {["Tenaga Ahli Bersertifikat Nasional", "Infrastruktur Digital Berstandar Global", "Jaminan Kerahasiaan & Keamanan Data"].map((item, i) => (
                 <div key={i} className="flex items-center gap-4 bg-white/40 p-4 rounded-2xl backdrop-blur-sm">
                   <div className="bg-green-700 text-white p-1 rounded-full"><X className="w-4 h-4 rotate-45" /></div>
                   <span className="font-black text-sm text-green-900">{item}</span>
                 </div>
               ))}
            </div>
          </div>
        </div>
      </section>

      {/* Map Section */}
      <section className="px-6 md:px-12 py-24 max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row justify-between items-end mb-12 gap-6">
          <h3 className="text-2xl font-black text-green-900">Lokasi Strategis Kami</h3>
          <p className="text-slate-500 font-bold max-w-md text-right hidden md:block text-sm">Kunjungi kantor operasional kami untuk konsultasi langsung mengenai tata kelola arsip Anda.</p>
        </div>
        <a href="https://maps.google.com" target="_blank" rel="noopener noreferrer" className="block w-full h-96 md:h-[500px] rounded-[50px] overflow-hidden border-8 border-green-50 relative group cursor-pointer shadow-xl">
          <img src="https://images.unsplash.com/photo-1526778548025-fa2f459cd5ce?auto=format&fit=crop&q=80&w=2000" alt="Peta Jakarta" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-1000"/>
          <div className="absolute inset-0 bg-green-900/10 group-hover:bg-transparent transition-colors"></div>
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2">
             <div className="bg-green-700 p-4 rounded-full shadow-2xl animate-bounce border-4 border-white"><MapPin className="text-white w-8 h-8" /></div>
          </div>
        </a>
      </section>
    </div>
  );
};

// ==========================================
// 4. MAIN APP (Controller)
// ==========================================

export default function App() {
  const [activePage, setActivePage] = useState('home');

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [activePage]);

  return (
    <div className="min-h-screen bg-white font-sans text-gray-900 flex flex-col">
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700;800&display=swap');
        body { font-family: 'Plus Jakarta Sans', sans-serif; }
      `}</style>
      
      <Navbar activePage={activePage} setPage={setActivePage} />
      
      <main className="flex-grow">
        {activePage === 'home' && <HomePage setPage={setActivePage} />}
        {activePage === 'filexpert' && <FilexpertPage />}
        {activePage === 'fleedy' && <FleedyPage />}
        {activePage === 'spativm' && <SpativmPage />}
      </main>
      
      <Footer activePage={activePage} />
    </div>
  );
}