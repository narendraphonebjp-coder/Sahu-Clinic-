import { useState } from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import DoctorProfile from './components/DoctorProfile';
import ServicesPanel from './components/ServicesPanel';
import NewsGallery from './components/NewsGallery';
import ReviewHub from './components/ReviewHub';
import BookingForm from './components/BookingForm';
import ContactCard from './components/ContactCard';
import { Calendar, Phone, Heart, Award, ShieldAlert, ChevronRight, MessageSquare, MapPin } from 'lucide-react';

export default function App() {
  const [lang, setLang] = useState<'en' | 'hi'>('en');
  const [activeSection, setActiveSection] = useState('hero');
  const [preselectedDoctorId, setPreselectedDoctorId] = useState<string | null>(null);

  const triggerScrollToBooking = (doctorId?: string) => {
    if (doctorId) {
      setPreselectedDoctorId(doctorId);
    }
    setActiveSection('booking-hub');
    const target = document.getElementById('booking-hub');
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleExploreClick = (secId: string) => {
    setActiveSection(secId);
    const target = document.getElementById(secId);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-800 selection:bg-teal-500 selection:text-white">
      {/* Persistent Header */}
      <Header
        lang={lang}
        setLang={setLang}
        activeSection={activeSection}
        setActiveSection={setActiveSection}
        onBookClick={() => triggerScrollToBooking()}
      />

      {/* Main Sections layout */}
      <main className="relative">
        <Hero
          lang={lang}
          onBookClick={() => triggerScrollToBooking()}
          onExploreClick={handleExploreClick}
        />

        <DoctorProfile
          lang={lang}
          onBookClick={(docId) => triggerScrollToBooking(docId)}
        />

        <ServicesPanel
          lang={lang}
        />

        <NewsGallery
          lang={lang}
        />

        <ReviewHub
          lang={lang}
        />

        <BookingForm
          lang={lang}
          preselectedDoctorId={preselectedDoctorId}
          clearPreselectedDoctor={() => setPreselectedDoctorId(null)}
        />

        <ContactCard
          lang={lang}
        />
      </main>

      {/* Footer Branding Design */}
      <footer className="bg-slate-900 text-slate-300 pt-16 pb-12 border-t border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-10 mb-12 text-left">
            {/* Left brand column */}
            <div className="md:col-span-5 flex flex-col gap-4">
              <div className="flex items-center gap-2">
                <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-teal-500 to-emerald-400 text-white flex items-center justify-center font-display shadow-md shadow-teal-500/10">
                  <span className="font-bold text-xl">S</span>
                </div>
                <div>
                  <h3 className="font-display font-bold text-white text-lg tracking-tight">Sahu Clinic</h3>
                  <span className="text-[10px] uppercase font-bold tracking-widest text-teal-400 font-mono">
                    {lang === 'en' ? 'Quality Trauma & Joint Operations' : 'गुणवत्ता जोड़ एवं फेफड़ा रोग ओपीडी'}
                  </span>
                </div>
              </div>

              <p className="font-sans text-xs text-slate-400 max-w-sm leading-relaxed">
                {lang === 'en'
                  ? 'Sahu Clinic, Lalitpur is dedicated to providing high-accuracy joint reconstructions, knee replacements, asthma inhaled allergen cures, and trauma fracture surgery support locally.'
                  : 'साहू क्लीनिक, ललितपुर बुंदेलखंड वासियों को बिना किसी जटिलता के घुटने और कूल्हे के प्रत्यारोपण, अस्थमा एलर्जी दवाएं व दुर्घटना ट्रॉमा सर्जरी प्रदान करने के लिए पूरी तरह समर्पित है।'}
              </p>

              <div className="flex items-center gap-3">
                <a
                  href="tel:+916306653799"
                  className="w-8 h-8 rounded-full bg-slate-800 hover:bg-slate-700 hover:text-white transition flex items-center justify-center text-teal-400"
                  aria-label="Call Sahu Clinic"
                >
                  <Phone className="w-4 h-4" />
                </a>
                <a
                  href="https://wa.me/916306653799"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-8 h-8 rounded-full bg-slate-800 hover:bg-slate-700 hover:text-white transition flex items-center justify-center text-teal-400"
                  aria-label="WhatsApp Sahu Clinic"
                >
                  <MessageSquare className="w-4 h-4" />
                </a>
              </div>
            </div>

            {/* Quick sections column */}
            <div className="md:col-span-3 flex flex-col gap-3">
              <h4 className="font-display font-extrabold text-white text-xs uppercase tracking-widest mb-2">
                {lang === 'en' ? 'Clinic Segments' : 'क्लीनिक अनुभाग'}
              </h4>
              <ul className="space-y-2 text-xs font-medium text-slate-400 font-sans">
                <li>
                  <button
                    onClick={() => handleExploreClick('doctors')}
                    className="hover:text-teal-400 transition flex items-center gap-1 group bg-transparent border-0 p-0 cursor-pointer"
                  >
                    <ChevronRight className="w-3 h-3 text-slate-600 group-hover:text-teal-500 transition" />
                    <span>{lang === 'en' ? 'Practitioner Profiles' : 'डॉक्टर प्रोफाइल'}</span>
                  </button>
                </li>
                <li>
                  <button
                    onClick={() => handleExploreClick('services')}
                    className="hover:text-teal-400 transition flex items-center gap-1 group bg-transparent border-0 p-0 cursor-pointer"
                  >
                    <ChevronRight className="w-3 h-3 text-slate-600 group-hover:text-teal-500 transition" />
                    <span>{lang === 'en' ? 'Clinical Services' : 'मुख्य सेवाएं'}</span>
                  </button>
                </li>
                <li>
                  <button
                    onClick={() => handleExploreClick('media')}
                    className="hover:text-teal-400 transition flex items-center gap-1 group bg-transparent border-0 p-0 cursor-pointer"
                  >
                    <ChevronRight className="w-3 h-3 text-slate-600 group-hover:text-teal-500 transition" />
                    <span>{lang === 'en' ? 'Achievements & Press' : 'समाचार उपलब्धियां'}</span>
                  </button>
                </li>
                <li>
                  <button
                    onClick={() => handleExploreClick('booking-hub')}
                    className="hover:text-teal-400 transition flex items-center gap-1 group bg-transparent border-0 p-0 cursor-pointer"
                  >
                    <ChevronRight className="w-3 h-3 text-slate-600 group-hover:text-teal-500 transition" />
                    <span>{lang === 'en' ? 'Schedule OPD Visit' : 'अपॉइंटमेंट पर्ची'}</span>
                  </button>
                </li>
              </ul>
            </div>

            {/* Contact quick summaries */}
            <div className="md:col-span-4 flex flex-col gap-3">
              <h4 className="font-display font-extrabold text-white text-xs uppercase tracking-widest mb-2">
                {lang === 'en' ? 'Primary Location' : 'मुख्य स्थान'}
              </h4>
              <p className="text-xs text-slate-400 leading-relaxed">
                {lang === 'en'
                  ? 'Sahu Clinic, District Hospital Road, Civil Lines, Lalitpur, Uttar Pradesh 284403, India.'
                  : 'साहू क्लीनिक, शासकीय जिला अस्पताल रोड, सिविल लाइंस, ललितपुर, उत्तर प्रदेश 284403, भारत।'}
              </p>
              <div className="mt-2 text-xs font-mono text-teal-400 flex items-center gap-1">
                <MapPin className="w-4 h-4 text-emerald-500 shrink-0" />
                <span>{lang === 'en' ? 'Civil Lines, Lalitpur' : 'सिविल लाइंस, ललितपुर'}</span>
              </div>
            </div>
          </div>

          <div className="h-px bg-slate-800 my-8" />

          {/* Copyright row */}
          <div className="flex flex-col sm:flex-row justify-between items-center gap-4 text-xs text-slate-500 font-sans font-medium">
            <span>
              &copy; {new Date().getFullYear()} Sahu Clinic, Lalitpur. All rights reserved.
            </span>
            <div className="flex items-center gap-1">
              <span>{lang === 'en' ? 'Crafted with' : 'समर्पित भाव से'}</span>
              <Heart className="w-3.5 h-3.5 text-rose-500 fill-rose-500" />
              <span>{lang === 'en' ? 'for Patients of Bundelkhand' : 'बुंदेलखंड के मरीजों के लिए'}</span>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
