import { useState, useEffect } from 'react';
import { Languages, Phone, MessageSquare, Clock } from 'lucide-react';

interface HeaderProps {
  lang: 'en' | 'hi';
  setLang: (lang: 'en' | 'hi') => void;
  activeSection: string;
  setActiveSection: (sec: string) => void;
  onBookClick: () => void;
}

export default function Header({
  lang,
  setLang,
  activeSection,
  setActiveSection,
  onBookClick,
}: HeaderProps) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navItems = [
    { id: 'hero', labelEn: 'Home', labelHi: 'होम' },
    { id: 'doctors', labelEn: 'Doctors', labelHi: 'हमारे डॉक्टर' },
    { id: 'services', labelEn: 'Services', labelHi: 'सेवाएं' },
    { id: 'media', labelEn: 'Achievements & Media', labelHi: 'उपलब्धियां' },
    { id: 'reviews', labelEn: 'Patient Reviews', labelHi: 'मरीज समीक्षा' },
    { id: 'contact', labelEn: 'Contact Us', labelHi: 'संपर्क करें' },
  ];

  const toggleLanguage = () => {
    setLang(lang === 'en' ? 'hi' : 'en');
  };

  const currentDay = new Date().getDay();
  const currentHour = new Date().getHours();
  // Open 9-2 (9 to 14) and 5-8 (17 to 20)
  const isClinicOpen =
    currentDay !== 0 && // Not Sunday
    ((currentHour >= 9 && currentHour < 14) || (currentHour >= 17 && currentHour < 20));

  return (
    <header className="fixed top-0 left-0 right-0 z-50 transition-all duration-300">
      {/* Top Banner Notice */}
      <div className="bg-gradient-to-r from-teal-950 via-teal-900 to-slate-900 text-teal-100 text-xs py-2 px-4 shadow-inner">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row justify-between items-center gap-2">
          <div className="flex items-center gap-4 flex-wrap justify-center font-medium font-mono text-[11px] tracking-wide">
            <span className="flex items-center gap-1">
              <Clock className="w-3.5 h-3.5 text-teal-400" />
              {lang === 'en' ? 'Daily: 9AM - 2PM, 5PM - 8PM' : 'दैनिक: सुबह 9-2, शाम 5-8'}
            </span>
            <span className="flex items-center gap-1">
              <div className={`w-1.5 h-1.5 rounded-full ${isClinicOpen ? 'bg-emerald-400 animate-pulse' : 'bg-rose-400'}`} />
              {isClinicOpen
                ? (lang === 'en' ? 'Open Now (Closes 8:00 PM)' : 'क्लीनिक खुला है (रात 8:00 बजे तक)')
                : (lang === 'en' ? 'Closed (Opens 9:00 AM tomorrow)' : 'बंद है (कल सुबह 9:00 बजे खुलेगा)')}
            </span>
          </div>

          <div className="flex items-center gap-4 flex-wrap justify-center text-[11px] font-medium font-mono">
            <a
              href="tel:+916306653799"
              className="flex items-center gap-1 hover:text-white transition-colors text-teal-300 hover:scale-105"
            >
              <Phone className="w-3.5 h-3.5" />
              +91 63066 53799
            </a>
            <a
              href="https://wa.me/916306653799"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-1 bg-emerald-600/40 text-emerald-200 px-2.5 py-0.5 rounded-full hover:bg-emerald-600/65 hover:text-white transition-all transform hover:scale-105"
            >
              <MessageSquare className="w-3.5 h-3.5 text-emerald-400" />
              WhatsApp Specialist
            </a>
          </div>
        </div>
      </div>

      {/* Main Bar */}
      <nav
        id="navbar"
        className={`w-full transition-all duration-300 ${
          isScrolled
            ? 'bg-white/95 backdrop-blur-md shadow-md border-b border-teal-50/50 py-3'
            : 'bg-white/90 backdrop-blur-sm border-b border-slate-100 py-4'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 flex justify-between items-center">
          {/* Logo */}
          <div className="flex items-center gap-2">
            <div className="relative flex items-center justify-center w-10 h-10 rounded-xl bg-gradient-to-tr from-teal-500 to-emerald-400 text-white shadow-md shadow-teal-500/20">
              <span className="font-display font-medium text-xl tracking-tight">S</span>
              <span className="absolute -bottom-1 -right-1 flex h-3 w-3">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-3 w-3 bg-emerald-500"></span>
              </span>
            </div>
            <div className="flex flex-col">
              <span className="font-display font-bold text-slate-950 tracking-tight text-lg leading-tight">
                Sahu Clinic
              </span>
              <span className="font-sans font-medium text-[10px] text-teal-600 tracking-wider uppercase leading-none mt-0.5">
                {lang === 'en' ? 'Healthcare & Surgery' : 'चिकित्सा एवं जोड़ ऑपरेशन'}
              </span>
            </div>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center gap-6">
            <div className="flex items-center gap-1.5 p-1 bg-slate-100/70 border border-slate-200/50 rounded-full">
              {navItems.map((item) => (
                <button
                  key={item.id}
                  onClick={() => {
                    setActiveSection(item.id);
                    document.getElementById(item.id)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
                  }}
                  className={`px-4 py-1.5 rounded-full text-xs font-semibold tracking-wide transition-all ${
                    activeSection === item.id
                      ? 'bg-teal-600 text-white shadow-sm'
                      : 'text-slate-600 hover:text-teal-700 hover:bg-white/80'
                  }`}
                >
                  {lang === 'en' ? item.labelEn : item.labelHi}
                </button>
              ))}
            </div>

            <div className="h-5 w-px bg-slate-200" />

            {/* Language Selector */}
            <button
              onClick={toggleLanguage}
              className="flex items-center gap-1.5 text-xs font-bold text-slate-700 hover:text-teal-600 px-3 py-1.5 rounded-full border border-slate-200 hover:border-teal-250 bg-white shadow-sm transition-all hover:scale-105 active:scale-95"
            >
              <Languages className="w-3.5 h-3.5 text-teal-500" />
              <span>{lang === 'en' ? 'हिन्दी' : 'English'}</span>
            </button>

            {/* Urgent Booking */}
            <button
              onClick={onBookClick}
              className="bg-gradient-to-r from-teal-600 to-emerald-500 hover:from-teal-700 hover:to-emerald-600 text-white px-5 py-2 rounded-full text-xs font-bold tracking-wider shadow-md shadow-teal-600/20 hover:shadow-teal-600/30 transition-all hover:-translate-y-0.5"
            >
              {lang === 'en' ? 'APPOINTMENT' : 'अपॉइंटमेंट लें'}
            </button>
          </div>

          {/* Mobile Right Bar */}
          <div className="flex lg:hidden items-center gap-3">
            {/* Quick Language Toggle Mobile */}
            <button
              onClick={toggleLanguage}
              className="flex items-center justify-center p-2 rounded-xl border border-slate-200 bg-white text-slate-700 text-xs font-bold shadow-sm"
              aria-label="Toggle language"
            >
              <Languages className="w-4 h-4 text-teal-600" />
              <span className="ml-1 text-[11px]">{lang === 'en' ? 'हिन्दी' : 'EN'}</span>
            </button>

            <button
              onClick={onBookClick}
              className="bg-teal-600 text-white px-3.5 py-2 rounded-xl text-xs font-bold shadow-sm"
            >
              {lang === 'en' ? 'Book' : 'बुक करें'}
            </button>

            {/* Mobile Menu Hamburger */}
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="flex flex-col gap-1 items-center justify-center w-10 h-10 rounded-xl bg-slate-100 hover:bg-slate-200 border border-slate-200 text-slate-700 transition"
              aria-label="Toggle menu"
            >
              <div className={`w-5 h-0.5 bg-slate-600 transition-transform ${isMobileMenuOpen ? 'rotate-45 translate-y-1.5' : ''}`} />
              <div className={`w-5 h-0.5 bg-slate-600 transition-opacity ${isMobileMenuOpen ? 'opacity-0' : ''}`} />
              <div className={`w-5 h-0.5 bg-slate-600 transition-transform ${isMobileMenuOpen ? '-rotate-45 -translate-y-1.5' : ''}`} />
            </button>
          </div>
        </div>

        {/* Mobile Flyout */}
        {isMobileMenuOpen && (
          <div className="lg:hidden absolute top-full left-0 right-0 bg-white/95 backdrop-blur-md border-b border-slate-200 py-4 px-4 shadow-xl flex flex-col gap-2 mt-px">
            {navItems.map((item) => (
              <button
                key={item.id}
                onClick={() => {
                  setActiveSection(item.id);
                  setIsMobileMenuOpen(false);
                  document.getElementById(item.id)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
                }}
                className={`text-left w-full px-4 py-3 rounded-xl text-sm font-semibold transition-all ${
                  activeSection === item.id
                    ? 'bg-teal-50 text-teal-700 border-l-4 border-teal-600'
                    : 'text-slate-600 hover:bg-slate-50'
                }`}
              >
                {lang === 'en' ? item.labelEn : item.labelHi}
              </button>
            ))}
          </div>
        )}
      </nav>
    </header>
  );
}
