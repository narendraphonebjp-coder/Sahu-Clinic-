import { SERVICES } from '../data';
import { Bone, Activity, ShieldAlert, Target, HeartPulse, Check, Sparkles } from 'lucide-react';

interface ServicesPanelProps {
  lang: 'en' | 'hi';
}

const ICON_MAP: Record<string, any> = {
  Bone,
  Activity,
  ShieldAlert,
  Target,
  HeartPulse,
};

export default function ServicesPanel({ lang }: ServicesPanelProps) {
  return (
    <section id="services" className="py-20 bg-slate-50 relative overflow-hidden">
      {/* Decorative elements */}
      <div className="absolute top-0 right-0 w-[300px] h-[300px] bg-teal-50 rounded-full blur-3xl -z-10" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-xs font-bold text-teal-600 uppercase tracking-widest font-mono select-none px-3 py-1 bg-teal-100/60 rounded-full">
            {lang === 'en' ? 'CLINICAL SERVICES' : 'साहू क्लीनिक मुख्य सेवाएं'}
          </span>
          <h2 className="font-display font-extrabold text-slate-900 text-3xl sm:text-4xl mt-3 tracking-tight">
            {lang === 'en'
              ? 'Multi-Specialty Medical & Surgical Expertise'
              : 'सभी प्रमुख हड्डी, सांस एवं सामान्य रोगों का संपूर्ण इलाज'}
          </h2>
          <p className="font-sans text-sm text-slate-500 mt-3 leading-relaxed">
            {lang === 'en'
              ? 'Providing Lalitpur district with state-of-the-art keyhole laser surgery, complete total knee bone transplant alignments, asthma allergen cure steps, and visiting panel guidance.'
              : 'ललितपुर क्षेत्र में अत्याधुनिक जोड़ों के ट्रांसप्लांट ऑपरेशन, दूरबीन विधि से आर्थ्रोस्कोपिक लिगामेंट सर्जरी, अस्थमा नेबुलाइजेशन एवं सहयोगी स्त्री-रोग व कान-नाक-गला सेवाएं।'}
          </p>
        </div>

        {/* Services Bento Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {SERVICES.map((srv) => {
            const IconComponent = ICON_MAP[srv.iconName] || HeartPulse;

            return (
              <div
                key={srv.id}
                className="group relative overflow-hidden rounded-2xl border border-slate-100 bg-white p-6 sm:p-8 hover:shadow-xl hover:border-slate-200/60 transition-all duration-300 flex flex-col justify-between hover:-translate-y-1"
              >
                {/* Visual Accent Circle in Background */}
                <div className="absolute -top-12 -right-12 w-24 h-24 bg-teal-500/5 group-hover:bg-teal-500/10 rounded-full transition duration-350" />

                <div>
                  {/* Service Icon Panel */}
                  <div className="w-12 h-12 rounded-xl bg-teal-50 text-teal-600 flex items-center justify-center mb-6 group-hover:bg-teal-600 group-hover:text-white transition duration-300 shadow-sm">
                    <IconComponent className="w-5 h-5 shrink-0" />
                  </div>

                  {/* Title */}
                  <h3 className="font-display font-extrabold text-slate-900 text-lg sm:text-xl tracking-tight text-left">
                    {lang === 'en' ? srv.title : srv.titleHi}
                  </h3>

                  {/* Description */}
                  <p className="font-sans text-xs text-slate-500 mt-3 leading-relaxed text-left">
                    {lang === 'en' ? srv.description : srv.descriptionHi}
                  </p>

                  <div className="h-px bg-slate-100 my-5" />

                  {/* List of action items */}
                  <div className="text-left">
                    <span className="text-[10px] font-extrabold text-slate-400 uppercase tracking-widest leading-none mb-3 block">
                      {lang === 'en' ? 'TREATMENT FOCUS' : 'इलाज के मुख्य विषय'}
                    </span>
                    <ul className="space-y-2">
                      {(lang === 'en' ? srv.details : srv.detailsHi).map((detail, idx) => (
                        <li key={idx} className="flex gap-2 text-xs text-slate-600 font-medium">
                          <Check className="w-3.5 h-3.5 text-emerald-500 mt-0.5 shrink-0" />
                          <span>{detail}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                {/* Micro CTA Stamp */}
                <div className="mt-6 flex items-center gap-1.5 text-[11px] font-semibold text-teal-600 group-hover:text-teal-700 transition font-display">
                  <Sparkles className="w-3.5 h-3.5 text-amber-500 animate-pulse" />
                  <span>
                    {lang === 'en' ? 'Quality Guaranteed Program' : 'सफल एवं सुनिश्चित इलाज'}
                  </span>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
