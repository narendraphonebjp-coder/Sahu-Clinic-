import { useState, FormEvent } from 'react';
import { MapPin, Phone, MessageSquare, Clock, Globe, Navigation, ArrowRight, Check } from 'lucide-react';

interface ContactCardProps {
  lang: 'en' | 'hi';
}

export default function ContactCard({ lang }: ContactCardProps) {
  const [patientLocation, setPatientLocation] = useState('');
  const [calculatedRoute, setCalculatedRoute] = useState<string[] | null>(null);

  const handleRouteSearch = (e: FormEvent) => {
    e.preventDefault();
    if (!patientLocation.trim()) return;

    const loc = patientLocation.toLowerCase().trim();
    let advice: string[] = [];

    if (loc.includes('talbehat') || loc.includes('तालबेहट')) {
      advice = [
        lang === 'en'
          ? 'Take NH-44 South straight from Talbehat towards Lalitpur (Approx 40 km).'
          : 'तालबेहट से राष्ट्रीय राजमार्ग NH-44 दक्षिण दिशा पकड़ें और सीधे ललितपुर बढ़ें।',
        lang === 'en'
          ? 'Enter Lalitpur city via the main bypass crossing.'
          : 'ललितपुर मुख्य बाईपास चौराहे से शहर के भीतर प्रवेश करें।',
        lang === 'en'
          ? 'Proceed towards Civil Lines; Sahu Clinic is located right next to the District Hospital Road.'
          : 'वहां से सिविल लाइंस की तरफ जाएं; साहू क्लीनिक जिला अस्पताल रोड के ठीक बगल में स्थित है।'
      ];
    } else if (loc.includes('jhansi') || loc.includes('झांसी')) {
      advice = [
        lang === 'en'
          ? 'Drive on NH-44 South towards Babina and Talbehat to Lalitpur (Approx 95 km).'
          : 'झांसी से बबीना-तालबेहट होते हुए NH-44 दक्षिण रोड पर ड्राइव करें (लगभग 95 किमी)।',
        lang === 'en'
          ? 'Take the flyover and curve left onto Station Road.'
          : 'रेलवे स्टेशन चौराहे से बाएं मुड़कर स्टेशन रोड पकड़ें।',
        lang === 'en'
          ? 'Sahu Clinic in Civil Lines is immediately accessible past the district hospital entrance.'
          : 'सिविल लाइंस स्थित जिला अस्पताल के प्रवेश द्वार के ठीक पास साहू क्लीनिक बोर्ड दिखाई देगा।'
      ];
    } else if (loc.includes('mehroni') || loc.includes('महरोनी')) {
      advice = [
        lang === 'en'
          ? 'Take State Highway SH-22 West directly towards Lalitpur town (Approx 38 km).'
          : 'महरोनी से राज्य राजमार्ग SH-22 पश्चिम दिशा पकड़ें और सीधे ललितपुर शहर बढ़ें (38 किमी)।',
        lang === 'en'
          ? 'Cross the main train tracks bypass underpass.'
          : 'ललितपुर बाईपास अंडरपास और रेलवे क्रॉसिंग पार करें।',
        lang === 'en'
          ? 'Turn left onto District Hospital Road, Civil Lines; Sahu Clinic is 200m ahead on the left.'
          : 'वहां से जिला अस्पताल रोड (सिविल लाइंस) की ओर मुड़ें; साहू क्लीनिक बाईं ओर 200 मीटर आगे है।'
      ];
    } else {
      // Default general Bundelkhand guide
      advice = [
        lang === 'en'
          ? 'Navigate via intersecting National Highway NH-44 straight to Lalitpur central junction.'
          : 'राष्ट्रीय राजमार्ग NH-44 या मुख्य संपर्क मार्ग से सीधे ललितपुर के केंद्रीय चौराहे की ओर बढ़ें।',
        lang === 'en'
          ? 'Head towards District Hospital Road, Civil Lines.'
          : 'सिविल लाइंस स्थित मुख्य जिला चिकित्सालय सड़क की ओर मुड़ें।',
        lang === 'en'
          ? 'Sahu Clinic is located adjacent to the state hospital main wall boundary.'
          : 'राजकीय अस्पताल की मुख्य दीवार बाउंड्री के बगल में "साहू क्लीनिक" साइनबोर्ड स्थित है।'
      ];
    }

    setCalculatedRoute(advice);
  };

  const getDayName = (dayIndex: number) => {
    const daysEn = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
    const daysHi = ['रविवार', 'सोमवार', 'मंगलवार', 'बुधवार', 'गुरुवार', 'शुक्रवार', 'शनिवार'];
    return lang === 'en' ? daysEn[dayIndex] : daysHi[dayIndex];
  };

  const scheduleDays = [
    { day: 1, hours: '09:00 AM - 02:00 PM, 05:00 PM - 08:00 PM' },
    { day: 2, hours: '09:00 AM - 02:00 PM, 05:00 PM - 08:00 PM' },
    { day: 3, hours: '09:00 AM - 02:00 PM, 05:00 PM - 08:00 PM' },
    { day: 4, hours: '09:00 AM - 02:00 PM, 05:00 PM - 08:00 PM' },
    { day: 5, hours: '09:00 AM - 02:00 PM, 05:00 PM - 08:00 PM' },
    { day: 6, hours: '09:00 AM - 02:00 PM, 05:00 PM - 08:00 PM' },
    { day: 0, hours: 'Emergency Trauma support Only' },
  ];

  return (
    <section id="contact" className="py-20 bg-slate-50 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-xs font-bold text-teal-600 uppercase tracking-widest font-mono select-none px-3 py-1 bg-teal-100/60 rounded-full">
            {lang === 'en' ? 'CONTACT & HOURS' : 'पता एवं संपर्क मार्ग'}
          </span>
          <h2 className="font-display font-extrabold text-slate-900 text-3xl sm:text-4xl mt-3 tracking-tight">
            {lang === 'en' ? 'How to Reach Sahu Clinic, Lalitpur' : 'साहू क्लीनिक का पता एवं चलने का समय'}
          </h2>
          <p className="font-sans text-sm text-slate-500 mt-3 leading-relaxed">
            {lang === 'en'
              ? 'Located in Civil Lines right beside the District Hospital. Find operating hours, phone, WhatsApp and calculate driving route details below.'
              : 'सिविल लाइंस में शासकीय जिला अस्पताल के निकट स्थित। कार्य समय, फोन नंबर, व्हाट्सएप और आसपास के कस्बों से आने का संपर्क मार्ग विवरण।'}
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch max-w-6xl mx-auto text-left">
          {/* Central Directory Contact box */}
          <div className="lg:col-span-4 bg-white rounded-3xl border border-slate-200/80 p-6 sm:p-8 shadow-xl flex flex-col justify-between">
            <div>
              <h3 className="font-display font-extrabold text-slate-900 text-lg mb-6">
                {lang === 'en' ? 'Clinic Contacts' : 'क्लीनिक संपर्क डायरेक्टरी'}
              </h3>

              <div className="space-y-6 text-xs text-slate-600 font-medium font-sans">
                {/* Real physical location details */}
                <div className="flex gap-3">
                  <MapPin className="w-5 h-5 text-teal-600 shrink-0 mt-0.5" />
                  <div>
                    <span className="text-[10px] font-bold text-slate-400 block uppercase tracking-widest mb-1 leading-none">
                      {lang === 'en' ? 'PHYSICAL ADDRESS' : 'क्लीनिक का वास्तविक पता'}
                    </span>
                    <strong className="text-slate-900 font-display">Sahu Clinic (साहू क्लीनिक)</strong>
                    <p className="text-slate-500 mt-1 leading-relaxed">
                      {lang === 'en'
                        ? 'District Hospital Road, Civil Lines, Lalitpur, Uttar Pradesh 284403, India'
                        : 'जिला अस्पताल रोड, सिविल लाइंस, ललितपुर, उत्तर प्रदेश 284403, भारत'}
                    </p>
                  </div>
                </div>

                {/* Primary numbers */}
                <div className="flex gap-3">
                  <Phone className="w-5 h-5 text-teal-600 shrink-0 mt-0.5" />
                  <div>
                    <span className="text-[10px] font-bold text-slate-400 block uppercase tracking-widest mb-1 leading-none">
                      {lang === 'en' ? 'PHONE DIRECTORY' : 'मरीज पूछ-ताछ नंबर'}
                    </span>
                    <a href="tel:+916306653799" className="text-slate-900 hover:text-teal-600 font-bold block text-sm mt-0.5">
                      063066 53799
                    </a>
                    <span className="text-[10px] text-slate-400 font-sans mt-0.5 block">
                      {lang === 'en' ? 'Call for instant registration check-ups' : 'तत्काल अपॉइंटमेंट हेतु कॉल करें'}
                    </span>
                  </div>
                </div>

                {/* WhatsApp */}
                <div className="flex gap-3">
                  <MessageSquare className="w-5 h-5 text-teal-600 shrink-0 mt-0.5" />
                  <div>
                    <span className="text-[10px] font-bold text-slate-400 block uppercase tracking-widest mb-1 leading-none">
                      {lang === 'en' ? 'WHATSAPP INTERACTION' : 'सीधा व्हाट्सएप संदेश'}
                    </span>
                    <a
                      href="https://wa.me/916306653799"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-emerald-700 hover:text-emerald-800 font-bold block text-sm mt-0.5"
                    >
                      +91 63066 53799
                    </a>
                  </div>
                </div>

                {/* Web Domain mention */}
                <div className="flex gap-3">
                  <Globe className="w-5 h-5 text-teal-600 shrink-0 mt-0.5" />
                  <div>
                    <span className="text-[10px] font-bold text-slate-400 block uppercase tracking-widest mb-1 leading-none">
                      {lang === 'en' ? 'OFFICIAL DOMAIN' : 'आधिकारिक डोमेन'}
                    </span>
                    <span className="text-slate-700 block font-bold text-sm mt-0.5">
                      sahuclinic.com
                    </span>
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-8 pt-6 border-t border-slate-100 font-display flex items-center gap-2 text-xs text-teal-600 font-bold">
              <Navigation className="w-4 h-4 text-emerald-500 shrink-0 animate-bounce" />
              <span>{lang === 'en' ? 'Located right next to District Hospital!' : 'शासकीय अस्पताल बाउंड्री के पास स्थित!'}</span>
            </div>
          </div>

          {/* Operating Hours board */}
          <div className="lg:col-span-4 bg-white rounded-3xl border border-slate-200/80 p-6 sm:p-8 shadow-xl">
            <h3 className="font-display font-extrabold text-slate-900 text-lg mb-6">
              {lang === 'en' ? 'Operating Schedule' : 'क्लीनिक कार्य दिवस व समय'}
            </h3>

            <div className="space-y-3.5 text-xs">
              {scheduleDays.map((sched, idx) => {
                const today = new Date().getDay();
                const isToday = today === sched.day;

                return (
                  <div
                    key={idx}
                    className={`flex justify-between items-center p-2.5 rounded-xl transition ${
                      isToday
                        ? 'bg-gradient-to-r from-teal-50 to-emerald-50 border border-teal-500/20 text-teal-950 font-semibold'
                        : 'text-slate-600 border border-transparent'
                    }`}
                  >
                    <span className="font-bold flex items-center gap-1.5 font-sans">
                      {isToday && <div className="w-2 h-2 rounded-full bg-teal-500 animate-pulse" />}
                      {getDayName(sched.day)}
                    </span>
                    <span className={`font-medium ${isToday ? 'text-teal-950 font-bold' : 'text-slate-500'}`}>
                      {sched.day === 0
                        ? (lang === 'en' ? 'Emergency Only' : 'केवल आकस्मिक सेवा')
                        : sched.hours}
                    </span>
                  </div>
                );
              })}
            </div>

            {/* Note about Monthly Chest specialist */}
            <div className="mt-5 p-3.5 bg-indigo-50 border border-indigo-100 rounded-xl text-left">
              <span className="text-[9px] font-extrabold text-indigo-800 uppercase tracking-widest block font-display">
                {lang === 'en' ? 'CHEST SPECIALIST NOTIFICATION' : 'विशेष चेस्ट ओपीडी सूचना'}
              </span>
              <p className="font-sans text-[11px] text-indigo-950 leading-relaxed mt-1">
                {lang === 'en'
                  ? 'Dr. Gaurav Sahus physical consultations are every 1st Sunday. Rest of the days are daily orthopedic-trauma adjustments.'
                  : 'डॉ. गौरव साहू (चेस्ट स्पेशलिस्ट) की शारीरिक जाँच केवल प्रथम रविवार को रहती है। अन्य दिनों में डॉ. सौरभ साहू के हड्डी ऑपरेशन उपलब्ध हैं।'}
              </p>
            </div>
          </div>

          {/* Real Lalitpur Route calculator (Extends visual template & usability for rural patients) */}
          <div className="lg:col-span-4 bg-white rounded-3xl border border-slate-200/80 p-6 sm:p-8 shadow-xl flex flex-col justify-between">
            <div>
              <span className="text-[9px] font-extrabold text-emerald-600 bg-emerald-50 px-2 py-0.5 rounded border border-emerald-100 inline-block font-display leading-none mb-3">
                LALITPUR ROAD PLANNER
              </span>
              <h3 className="font-display font-extrabold text-slate-900 text-lg mb-1 leading-tight">
                {lang === 'en' ? 'District Travel Route Guide' : 'ललितपुर जिला मार्ग खोजक'}
              </h3>
              <p className="font-sans text-xs text-slate-500 mt-1 leading-relaxed">
                {lang === 'en'
                  ? 'Traveling from adjacent areas like Jhansi, Talbehat, or Mehroni? Type your town below for direct driving directions.'
                  : 'तालबेहट, झांसी, महरोनी, मडावरा या बांसी से आ रहे हैं? अपने कस्‍बा/तहसील का नाम लिखकर मार्ग मार्गदर्शिका जानें।'}
              </p>

              <form onSubmit={handleRouteSearch} className="mt-5 flex gap-2">
                <input
                  type="text"
                  required
                  value={patientLocation}
                  onChange={(e) => setPatientLocation(e.target.value)}
                  placeholder={lang === 'en' ? 'e.g., Talbehat or Jhansi' : 'जैसे: ताल्बेहत या झाँसी'}
                  className="flex-grow text-xs p-2.5 rounded-xl border border-slate-200 focus:border-teal-500 focus:ring-1 focus:ring-teal-500 bg-slate-50"
                />
                <button
                  type="submit"
                  className="bg-teal-600 hover:bg-teal-700 text-white font-bold text-xs p-3 rounded-xl transition flex items-center justify-center cursor-pointer"
                  aria-label="Search Route"
                >
                  <ArrowRight className="w-4 h-4 shrink-0" />
                </button>
              </form>

              {/* Calculated Steps output */}
              {calculatedRoute && (
                <div className="mt-5 space-y-3 bg-slate-50 border border-slate-200 p-4 rounded-xl text-[11px] leading-relaxed">
                  <span className="text-[9px] font-extrabold text-slate-400 block uppercase tracking-wider mb-2 font-display">
                    Calculated Ingress Instructions:
                  </span>
                  {calculatedRoute.map((step, idx) => (
                    <div key={idx} className="flex gap-2">
                      <span className="font-mono font-bold text-teal-600">{idx + 1}.</span>
                      <p className="text-slate-700 font-medium">{step}</p>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* Simulated Clean interactive Google Map Mockup card (Replaces lagging frame widgets) */}
            <div className="mt-6 p-4 rounded-2xl bg-gradient-to-tr from-slate-900 to-slate-800 text-slate-300 relative overflow-hidden h-[120px] flex flex-col justify-between select-none">
              <div className="absolute inset-0 opacity-10 bg-[radial-gradient(#ffffff_1px,transparent_1px)] bg-[size:10px_10px]" />
              <div className="absolute -bottom-10 -right-10 w-28 h-28 border border-white/5 bg-white/5 rounded-full" />

              <div className="text-left relative z-10">
                <span className="text-[8px] font-mono font-extrabold text-teal-400 tracking-widest uppercase">
                  SIMULATED HIGHWAY MAP
                </span>
                <p className="font-display font-extrabold text-white text-xs mt-1">
                  Civil Lines, adj. District Hospital Civil Lines Crossing, Lalitpur (UP)
                </p>
              </div>

              <div className="flex justify-between items-center relative z-10">
                <span className="text-[10px] text-teal-400 font-bold flex items-center gap-1">
                  <MapPin className="w-3 h-3 text-emerald-500 fill-emerald-500" />
                  Sahu Clinic Active PIN
                </span>

                <a
                  href="https://maps.google.com/?q=Sahu+Clinic+Civil+Lines+Lalitpur+Uttar+Pradesh"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="bg-teal-600 hover:bg-teal-500 text-white font-bold text-[10px] px-2.5 py-1 rounded-lg flex items-center gap-1 transition"
                >
                  <span>Open Maps</span>
                  <Navigation className="w-2.5 h-2.5" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
