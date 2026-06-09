import { Sparkles, Calendar, ArrowRight, Star, Award, ShieldAlert, HeartPulse } from 'lucide-react';

interface HeroProps {
  lang: 'en' | 'hi';
  onBookClick: () => void;
  onExploreClick: (sectionId: string) => void;
}

export default function Hero({ lang, onBookClick, onExploreClick }: HeroProps) {
  return (
    <section
      id="hero"
      className="relative pt-32 pb-20 md:pt-40 md:pb-28 overflow-hidden bg-gradient-to-b from-teal-50/70 via-white to-slate-50"
    >
      {/* Decorative Grid and Ambient Lights */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#0f766e06_1px,transparent_1px),linear-gradient(to_bottom,#0f766e06_1px,transparent_1px)] bg-[size:32px_32px]" />
      <div className="absolute top-24 left-[10%] w-[350px] h-[350px] bg-teal-100/40 rounded-full blur-3xl -z-10" />
      <div className="absolute bottom-10 right-[5%] w-[450px] h-[450px] bg-emerald-50/60 rounded-full blur-3xl -z-10" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 relative">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Main Content Info */}
          <div className="lg:col-span-7 flex flex-col items-start gap-6 text-left">
            {/* Trust Stamp Badge */}
            <div className="inline-flex items-center gap-1.5 px-3 py-1 bg-teal-50 border border-teal-100 rounded-full text-xs font-bold text-teal-800 shadow-sm animate-fade-in">
              <Sparkles className="w-3.5 h-3.5 text-teal-600 fill-teal-600/20" />
              <span>
                {lang === 'en'
                  ? 'Premium Orthopedic & Advanced Pulmonology Clinic'
                  : 'सर्वश्रेष्ठ जोड़ एवं फेफड़ा रोग चिकित्सा केंद्र'}
              </span>
            </div>

            {/* Title Display */}
            <h1 className="font-display font-extrabold text-slate-900 tracking-tight leading-none text-4xl sm:text-5xl lg:text-6xl max-w-2xl">
              {lang === 'en' ? (
                <>
                  Trust Sahu Clinic for{' '}
                  <span className="text-transparent bg-clip-text bg-gradient-to-r from-teal-600 to-emerald-500">
                    World-Class Surgery
                  </span>{' '}
                  in Lalitpur
                </>
              ) : (
                <>
                  ललितपुर में{' '}
                  <span className="text-transparent bg-clip-text bg-gradient-to-r from-teal-600 to-emerald-500">
                    विश्वस्तरीय ऑपरेशन
                  </span>{' '}
                  एवं अनुभवी इलाज
                </>
              )}
            </h1>

            {/* Sub-text summary */}
            <p className="font-sans text-[14px] sm:text-base text-slate-600 max-w-xl leading-relaxed">
              {lang === 'en'
                ? 'Under internationally trained Dr. Saurabh Sahu (Rouen, France fellowship) and senior Specialist Dr. Gaurav Sahu (DNB, New Delhi). Dedicated to providing zero-compromise joint replacement, trauma recovery, and master pulmonary care locally.'
                : 'फ्रांस से अत्याधुनिक ट्रेनिंग प्राप्त डॉ. सौरभ साहू एवं नई दिल्ली के अनुभवी फेफड़ा रोग विशेषज्ञ डॉ. गौरव साहू की अगुवाई में। हमारा संकल्प बुंदेलखंड के मरीजों को उच्च-सटीक जोड़ प्रत्यारोपण, एक्सीडेंट ट्रॉमा इलाज एवं सुगम श्वास रोग उपचार स्थानीय स्तर पर प्रदान करना है।'}
            </p>

            {/* Quick trust metrics */}
            <div className="grid grid-cols-3 gap-4 sm:gap-6 w-full max-w-lg py-2 border-y border-slate-200/60 my-2 font-display">
              <div className="flex flex-col">
                <span className="text-2xl sm:text-3xl font-extrabold text-slate-900 flex items-center">
                  5.0<span className="text-teal-500 text-lg sm:text-xl ml-0.5">★</span>
                </span>
                <span className="text-[10px] sm:text-xs font-bold text-slate-500 uppercase tracking-wider mt-1">
                  {lang === 'en' ? 'Google Reviews' : 'गूगल समीक्षाएं'}
                </span>
              </div>
              <div className="flex flex-col">
                <span className="text-2xl sm:text-3xl font-extrabold text-slate-900">
                  100%
                </span>
                <span className="text-[10px] sm:text-xs font-bold text-slate-500 uppercase tracking-wider mt-1">
                  {lang === 'en' ? 'Success Rate' : 'सफल ऑपरेशन्स'}
                </span>
              </div>
              <div className="flex flex-col">
                <span className="text-2xl sm:text-3xl font-extrabold text-slate-900">
                  {lang === 'en' ? 'Rouen' : 'रूएन'}
                </span>
                <span className="text-[10px] sm:text-xs font-bold text-slate-500 uppercase tracking-wider mt-1">
                  {lang === 'en' ? 'France fellowship' : 'फ्रांस फेलोशिप'}
                </span>
              </div>
            </div>

            {/* Call to action buttons */}
            <div className="flex flex-col sm:flex-row gap-4 w-full sm:w-auto">
              <button
                onClick={onBookClick}
                className="inline-flex items-center justify-center gap-2 bg-gradient-to-r from-teal-600 to-emerald-500 hover:from-teal-700 hover:to-emerald-600 text-white font-bold text-sm px-7 py-4 rounded-2xl shadow-lg shadow-teal-600/20 hover:shadow-teal-600/30 transition-all hover:-translate-y-0.5"
              >
                <Calendar className="w-4 h-4" />
                <span>{lang === 'en' ? 'BOOK COMPASSIONATE CARE' : 'अपॉइंटमेंट तय करें'}</span>
                <ArrowRight className="w-4 h-4 ml-1" />
              </button>

              <button
                onClick={() => onExploreClick('doctors')}
                className="inline-flex items-center justify-center gap-2 bg-white hover:bg-slate-50 border border-slate-200 text-slate-700 font-bold text-sm px-6 py-4 rounded-2xl shadow-sm transition-all text-center"
              >
                <span>{lang === 'en' ? 'Meet the Doctors' : 'हमारे डॉक्टरों से मिलें'}</span>
              </button>
            </div>
          </div>

          {/* Interactive Bento Showcase (Brings visual balance to standard template) */}
          <div className="lg:col-span-5 relative w-full flex flex-col gap-4">
            {/* Sahu Doctor Badge Card 1 */}
            <div className="relative group overflow-hidden bg-white/95 backdrop-blur rounded-2xl border border-slate-100 p-5 shadow-xl shadow-slate-100/70 hover:shadow-2xl transition duration-300">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-full bg-teal-500 flex items-center justify-center text-white text-lg font-display font-medium shadow-md shadow-teal-500/10">
                  SS
                </div>
                <div>
                  <h3 className="font-display font-extrabold text-slate-900 text-base leading-tight">
                    Dr. Saurabh Sahu
                  </h3>
                  <p className="font-sans text-[11px] font-semibold text-teal-600 uppercase tracking-widest mt-0.5">
                    {lang === 'en' ? 'Orthopedic & Joint Surgeon' : 'जोड़ एवं हड्डी प्रत्यारोपण स्पेशलिस्ट'}
                  </p>
                </div>
              </div>
              <p className="font-sans text-xs text-slate-500 mt-3 leading-relaxed">
                {lang === 'en'
                  ? 'Ex-Resident Scholar with exclusive credentials from French surgery schools. Performs Daily surgical procedures in Knee replacement, Pelvis Alignment, and ACL Repair.'
                  : 'मरीजों को संपूर्ण घुटना प्रत्यारोपण, कूल्हा बदलने, जटिल फीमर-पेल्विस फ्रैक्चर व स्पोर्ट्स लिगामेंट का उपचार देने हेतु हर दिन उपलब्ध।'}
              </p>
              <div className="flex flex-wrap items-center gap-2 mt-4">
                <span className="inline-flex items-center gap-1 text-[10px] font-bold px-2 py-0.5 bg-sky-50 text-sky-700 rounded-md border border-sky-100">
                  <Award className="w-3 h-3" />
                  {lang === 'en' ? 'France Fellowship' : 'फ्रांस फेलोशिप 2024'}
                </span>
                <span className="inline-flex items-center gap-1 text-[10px] font-bold px-2 py-0.5 bg-teal-50 text-teal-700 rounded-md border border-teal-100">
                  {lang === 'en' ? 'Gold Medalist Level' : 'असिस्टेंट प्रोफेसर'}
                </span>
              </div>
            </div>

            {/* Sahu Doctor Badge Card 2 */}
            <div className="relative group overflow-hidden bg-white/95 backdrop-blur rounded-2xl border border-slate-100 p-5 shadow-xl shadow-slate-100/70 hover:shadow-2xl transition duration-300">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-full bg-indigo-600 flex items-center justify-center text-white text-lg font-display font-medium shadow-md shadow-indigo-600/10">
                  GS
                </div>
                <div>
                  <h3 className="font-display font-extrabold text-slate-900 text-base leading-tight">
                    Dr. Gaurav Sahu
                  </h3>
                  <p className="font-sans text-[11px] font-semibold text-indigo-600 uppercase tracking-widest mt-0.5">
                    {lang === 'en' ? 'Pulmonary Medicine Expert' : 'फेफड़ा, श्वास एवं एलर्जी विशेषज्ञ'}
                  </p>
                </div>
              </div>
              <p className="font-sans text-xs text-slate-500 mt-3 leading-relaxed">
                {lang === 'en'
                  ? 'MBBS, DTCD, DNB (Respiratory, New Delhi). Specialized in high-end chest diseases, asthma inhalation therapy, sleep tests, and bronchoscopy diagnostics.'
                  : 'एमबीबीएस, डीटीसीडी, डीएनबी (नई दिल्ली)। अस्थमा एलर्जी, फेफड़े की विकृति, टीबी और गंभीर खांसी की डायग्नोस्टिक्स ट्रीटमेंट में विशेषज्ञता।'}
              </p>
              <div className="flex flex-wrap items-center gap-2 mt-4">
                <span className="inline-flex items-center gap-1 text-[10px] font-bold px-2 py-0.5 bg-indigo-50 text-indigo-700 rounded-md border border-indigo-100">
                  <HeartPulse className="w-3 h-3" />
                  {lang === 'en' ? 'DNB Respiratory' : 'डीएनबी (नई दिल्ली)'}
                </span>
                <span className="inline-flex items-center gap-1 text-[10px] font-bold px-2 py-0.5 bg-emerald-50 text-emerald-700 rounded-md border border-emerald-100">
                  {lang === 'en' ? 'First Sunday Visit' : 'प्रथम रविवार ओपीडी'}
                </span>
              </div>
            </div>

            {/* Embedded Live Notice box */}
            <div className="bg-gradient-to-r from-amber-50 to-amber-100/80 border border-amber-200/70 rounded-2xl p-4 shadow-sm flex items-start gap-3">
              <ShieldAlert className="w-5 h-5 text-amber-700 shrink-0 mt-0.5" />
              <div className="text-left">
                <h4 className="font-display font-extrabold text-amber-950 text-xs uppercase tracking-wider">
                  {lang === 'en' ? 'Urgent Patient Information' : 'मरीजों के लिए आवश्यक सूचना'}
                </h4>
                <p className="font-sans text-xs text-amber-800 leading-relaxed mt-1">
                  {lang === 'en'
                    ? 'Our surgical unit performs daily trauma and emergency bone adjustments. Dr. Gaurav Sahu meets patients on the 1st Sunday of each month. Advance registration is highly recommended.'
                    : 'हमारी सर्जिकल यूनिट हड्डी चोटों के लिए प्रतिदिन उपलब्ध है। डॉ. गौरव साहू (चेस्ट स्पेशलिस्ट) प्रत्येक माह के प्रथम रविवार को सुबह 10 से शाम 4 बजे क्लीनिक पर उपस्थित रहते हैं। पहले बुकिंग कराएं।'}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
