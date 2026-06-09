import { Doctor } from '../types';
import { DOCTORS } from '../data';
import { Award, GraduationCap, ChevronRight, Check, Calendar, Clock } from 'lucide-react';

interface DoctorProfileProps {
  lang: 'en' | 'hi';
  onBookClick: (doctorId: string) => void;
}

export default function DoctorProfile({ lang, onBookClick }: DoctorProfileProps) {
  return (
    <section id="doctors" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-xs font-bold text-teal-600 uppercase tracking-widest font-mono select-none px-3 py-1 bg-teal-50 rounded-full">
            {lang === 'en' ? 'OUR MEDICAL TEAM' : 'हमारे चिकित्सक विशेषज्ञ'}
          </span>
          <h2 className="font-display font-extrabold text-slate-900 text-3xl sm:text-4xl mt-3 tracking-tight">
            {lang === 'en'
              ? 'Meet Our Highly Trained Practitioners'
              : 'मिलिए हमारे शीर्ष व अनुभवी डॉक्टरों से'}
          </h2>
          <p className="font-sans text-sm text-slate-500 mt-3 leading-relaxed">
            {lang === 'en'
              ? 'Expert doctors specializing in Joint Replacement operations, Arthroscopy knee repairs, and Comprehensive Respiratory diagnostics under global standard care.'
              : 'जोड़ प्रत्यारोपण ऑपरेशन, दूरबीन लिगामेंट सुधार और व्यापक श्वास रोगों के उपचार में महारत रखने वाले प्रमाणित चिकित्सक।'}
          </p>
        </div>

        {/* Doctor Grid (Adaptive Bento Layout) */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
          {DOCTORS.map((doc) => (
            <div
              key={doc.id}
              className="group overflow-hidden rounded-3xl border border-slate-100 bg-slate-50/50 hover:bg-slate-50 transition-all duration-300 shadow-lg hover:shadow-xl relative flex flex-col justify-between"
            >
              {/* Doctor Header Color Highlight */}
              <div className="h-2 bg-gradient-to-r from-teal-500 to-emerald-400" />

              <div className="p-6 sm:p-8 flex-grow">
                <div className="flex flex-col sm:flex-row gap-6 items-start">
                  {/* Styled Avatar Placeholder */}
                  <div className="flex-shrink-0 relative">
                    <div className="w-20 h-20 rounded-2xl bg-gradient-to-tr from-slate-900 to-slate-800 text-slate-100 flex flex-col items-center justify-center font-display shadow-lg relative select-none">
                      <span className="text-2xl font-bold tracking-tight">
                        {doc.id === 'dr-saurabh' ? 'Dr. S' : 'Dr. G'}
                      </span>
                      <span className="text-[9px] uppercase tracking-wider font-extrabold text-teal-400 mt-1">
                        {lang === 'en' ? 'SURGEON' : 'विशेषज्ञ'}
                      </span>
                    </div>

                    {/* Verified stamp icon */}
                    <span className="absolute -bottom-1 -right-1 flex h-5 w-5 items-center justify-center rounded-full bg-emerald-500 text-white border-2 border-slate-100 shadow-sm">
                      <Check className="w-3 h-3 stroke-[3]" />
                    </span>
                  </div>

                  {/* Identification */}
                  <div className="text-left flex-1">
                    <span className="inline-flex items-center gap-1 text-[11px] font-bold px-2.5 py-0.5 bg-teal-55/70 text-teal-800 rounded-full border border-teal-100/50 mb-1">
                      {lang === 'en' ? doc.experience + ' Experience' : doc.experienceHi + ' अनुभव'}
                    </span>
                    <h3 className="font-display font-extrabold text-slate-900 text-xl sm:text-2xl mt-1 tracking-tight">
                      {lang === 'en' ? doc.name : doc.nameHi}
                    </h3>
                    <p className="font-sans text-xs font-semibold text-slate-500 tracking-wider uppercase mt-0.5">
                      {lang === 'en' ? doc.title : doc.titleHi}
                    </p>
                  </div>
                </div>

                <div className="h-px bg-slate-200/60 my-6" />

                {/* Info block columns */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-left">
                  {/* Education & Qualifications */}
                  <div>
                    <h4 className="font-display font-extrabold text-slate-800 text-xs uppercase tracking-wider flex items-center gap-1.5 mb-3">
                      <GraduationCap className="w-4 h-4 text-teal-600 shrink-0" />
                      {lang === 'en' ? 'Education & Credentials' : 'शैक्षणिक योग्यता विवरण'}
                    </h4>
                    <ul className="space-y-2">
                      {(lang === 'en' ? doc.education : doc.educationHi).map((edu, idx) => (
                        <li key={idx} className="flex gap-2 text-xs text-slate-600 font-medium leading-relaxed">
                          <Check className="w-3.5 h-3.5 text-emerald-500 shrink-0 mt-0.5" />
                          <span>{edu}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Core Clinical Procedures */}
                  <div>
                    <h4 className="font-display font-extrabold text-slate-800 text-xs uppercase tracking-wider flex items-center gap-1.5 mb-3">
                      <Award className="w-4 h-4 text-teal-600 shrink-0" />
                      {lang === 'en' ? 'Expert Clinical Actions' : 'चिकित्सा के मुख्य कार्यक्षेत्र'}
                    </h4>
                    <ul className="space-y-2">
                      {(lang === 'en' ? doc.specialties : doc.specialtiesHi).map((spec, idx) => (
                        <li key={idx} className="flex gap-2 text-xs text-slate-600 font-medium leading-relaxed">
                          <div className="w-1.5 h-1.5 rounded-full bg-teal-500 shrink-0 mt-1.5" />
                          <span>{spec}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                {/* Short Biography bio */}
                <div className="mt-6 bg-slate-100/50 rounded-2xl p-4 text-left border border-slate-200/40">
                  <p className="font-sans text-xs text-slate-500 leading-relaxed italic">
                    "{lang === 'en' ? doc.about : doc.aboutHi}"
                  </p>
                </div>
              </div>

              {/* Bottom Schedule Bar & Action button */}
              <div className="bg-slate-100/80 px-6 sm:px-8 py-4 flex flex-col sm:flex-row justify-between items-center gap-4 text-left border-t border-slate-200/40">
                <div className="flex items-center gap-2">
                  <Clock className="w-4 h-4 text-teal-600 shrink-0" />
                  <div className="flex flex-col">
                    <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest leading-none">
                      {lang === 'en' ? 'CONSULTATION HOURS' : 'परामर्श समय सारणी'}
                    </span>
                    <span className="text-xs font-bold text-slate-700 mt-1 leading-snug">
                      {lang === 'en' ? doc.schedule : doc.scheduleHi}
                    </span>
                  </div>
                </div>

                <button
                  onClick={() => onBookClick(doc.id)}
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-1.5 bg-teal-600 hover:bg-teal-700 text-white text-xs font-bold px-4 py-2.5 rounded-xl shadow-sm hover:shadow-md transition-all active:scale-95"
                >
                  <Calendar className="w-3.5 h-3.5" />
                  <span>{lang === 'en' ? 'Book Appointment' : 'समय बुक करें'}</span>
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
