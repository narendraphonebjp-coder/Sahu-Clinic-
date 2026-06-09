import { useState, useEffect, FormEvent } from 'react';
import { Appointment, Doctor } from '../types';
import { DOCTORS } from '../data';
import { Calendar, Clock, User, Phone, CheckCircle2, Award, ArrowUpRight, MessageSquare, Printer, Download, Bookmark } from 'lucide-react';

interface BookingFormProps {
  lang: 'en' | 'hi';
  preselectedDoctorId?: string | null;
  clearPreselectedDoctor?: () => void;
}

export default function BookingForm({
  lang,
  preselectedDoctorId,
  clearPreselectedDoctor,
}: BookingFormProps) {
  const [selectedDocId, setSelectedDocId] = useState<string>('dr-saurabh');
  const [patientName, setPatientName] = useState('');
  const [phoneNumber, setPhoneNumber] = useState('');
  const [bookingDate, setBookingDate] = useState('');
  const [selectedSlot, setSelectedSlot] = useState('');
  const [specialtyType, setSpecialtyType] = useState('Orthopedics / Joint');
  const [additionalNotes, setAdditionalNotes] = useState('');

  // Built appointment status
  const [generatedPass, setGeneratedPass] = useState<Appointment | null>(null);
  const [myAppointments, setMyAppointments] = useState<Appointment[]>([]);

  // Selected schedule warning
  const [warningMessage, setWarningMessage] = useState<string | null>(null);

  // Load bookings from local persistence
  useEffect(() => {
    const saved = localStorage.getItem('sahu_clinic_bookings');
    if (saved) {
      try {
        setMyAppointments(JSON.parse(saved));
      } catch (e) {
        // ignore
      }
    }
  }, []);

  // Sync preselected doctor
  useEffect(() => {
    if (preselectedDoctorId) {
      setSelectedDocId(preselectedDoctorId);
      if (preselectedDoctorId === 'dr-gaurav') {
        setSpecialtyType('Pulmonary / Chest Medicine');
      } else {
        setSpecialtyType('Orthopedics / Joint');
      }
    }
  }, [preselectedDoctorId]);

  // Handle selected slot validation
  useEffect(() => {
    if (selectedDocId === 'dr-gaurav' && bookingDate) {
      const dateObj = new Date(bookingDate);
      const isFirstSunday = dateObj.getDay() === 0 && dateObj.getDate() <= 7;
      if (!isFirstSunday) {
        setWarningMessage(
          lang === 'en'
            ? 'Note: Dr. Gaurav Sahu primarily visits Sahu Clinic for physical Consultation on the 1st Sunday of every month. Booking on other days will register as an Advance Tele-health or query consult.'
            : 'विशेष: डॉ. गौरव साहू मुख्य रूप से प्रत्येक माह के प्रथम रविवार को ही क्लीनिक पर उपस्थित रहते हैं। अन्य दिनों की बुकिंग को अग्रिम टेली-परामर्श या पूछताछ के रूप में दर्ज किया जाएगा।'
        );
      } else {
        setWarningMessage(null);
      }
    } else {
      setWarningMessage(null);
    }
  }, [selectedDocId, bookingDate, lang]);

  const timeSlots = [
    '09:30 AM - 10:30 AM',
    '10:30 AM - 11:30 AM',
    '11:30 AM - 12:30 PM',
    '12:30 PM - 02:00 PM',
    '05:30 PM - 06:30 PM',
    '06:30 PM - 07:30 PM',
    '07:30 PM - 08:00 PM',
  ];

  const handleBookingSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!patientName.trim() || !phoneNumber.trim() || !bookingDate || !selectedSlot) return;

    const newBooking: Appointment = {
      id: 'OPD-' + Math.floor(100000 + Math.random() * 900000),
      patientName,
      phoneNumber,
      doctorId: selectedDocId,
      date: bookingDate,
      timeSlot: selectedSlot,
      specialty: specialtyType,
      notes: additionalNotes,
      status: 'confirmed',
      createdAt: new Date().toLocaleDateString(),
    };

    const updated = [newBooking, ...myAppointments];
    setMyAppointments(updated);
    localStorage.setItem('sahu_clinic_bookings', JSON.stringify(updated));

    // Display Pass
    setGeneratedPass(newBooking);

    // Reset Form fields
    setPatientName('');
    setPhoneNumber('');
    setBookingDate('');
    setSelectedSlot('');
    setAdditionalNotes('');
    if (clearPreselectedDoctor) clearPreselectedDoctor();
  };

  const handlePrint = () => {
    window.print();
  };

  const handleShareWhatsApp = (app: Appointment) => {
    const docName = DOCTORS.find(d => d.id === app.doctorId)?.name || 'Doctor';
    const textStr = `Hello Sahu Clinic, I want to confirm my booking with Slot Spec. Pass ID: ${app.id}, Patient: ${app.patientName}, Phone: ${app.phoneNumber}, Doctor: ${docName}, Date: ${app.date}, Time: ${app.timeSlot}. Thank you.`;
    const waUrl = `https://wa.me/916306653799?text=${encodeURIComponent(textStr)}`;
    window.open(waUrl, '_blank');
  };

  const activeDoc = DOCTORS.find(d => d.id === selectedDocId) || DOCTORS[0];

  return (
    <section id="booking-hub" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-xs font-bold text-teal-600 uppercase tracking-widest font-mono select-none px-3 py-1 bg-teal-50 rounded-full">
            {lang === 'en' ? 'SCHEDULING DESK' : 'बुकिंग स्वागत कक्ष'}
          </span>
          <h2 className="font-display font-extrabold text-slate-900 text-3xl sm:text-4xl mt-3 tracking-tight">
            {lang === 'en' ? 'OPD Appointment Scheduler Desk' : 'ओपीडी परामर्श टोकन बुकिंग'}
          </h2>
          <p className="font-sans text-sm text-slate-500 mt-3 leading-relaxed">
            {lang === 'en'
              ? 'Schedule your clinic visit instantly. Select your primary expert doctor, date and preferred hour slot to receive an active printable patient pass.'
              : 'क्लिनिक में परामर्श के लिए तत्काल अपना समय तय करें। अपनी पसंद के डॉक्टर, तारीख और समय का चयन करके सक्रिय प्रिंट करने योग्य डिजिटल पर्ची प्राप्त करें।'}
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start max-w-6xl mx-auto">
          {/* Booking Form Card (left-side) */}
          <div className="lg:col-span-7 bg-slate-50 rounded-3xl border border-slate-200/60 p-6 sm:p-8 shadow-xl text-left">
            <h3 className="font-display font-extrabold text-slate-800 text-lg mb-6 flex items-center gap-2">
              <Calendar className="w-5 h-5 text-teal-600 shrink-0" />
              {lang === 'en' ? 'Fill Appointment Details' : 'परामर्श हेतु जानकारी भरें'}
            </h3>

            <form onSubmit={handleBookingSubmit} className="space-y-5">
              {/* Doctor Selector Tabs */}
              <div>
                <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-2">
                  {lang === 'en' ? 'Select Specialist Doctor' : 'विशेषज्ञ डॉक्टर का चयन करें'}
                </label>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {DOCTORS.map((doc) => (
                    <button
                      key={doc.id}
                      type="button"
                      onClick={() => {
                        setSelectedDocId(doc.id);
                        setSpecialtyType(doc.id === 'dr-gaurav' ? 'Pulmonary / Chest Medicine' : 'Orthopedics / Joint');
                      }}
                      className={`p-4 rounded-xl text-left border flex flex-col justify-between transition-all ${
                        selectedDocId === doc.id
                          ? 'bg-teal-50 border-teal-500 text-teal-950 shadow-sm ring-1 ring-teal-500'
                          : 'bg-white border-slate-200 text-slate-700 hover:bg-slate-50'
                      }`}
                    >
                      <span className="font-display font-bold text-sm">
                        {lang === 'en' ? doc.name : doc.nameHi}
                      </span>
                      <span className="text-[10px] text-slate-400 font-semibold mt-1 uppercase tracking-wider block">
                        {lang === 'en' ? doc.title : doc.titleHi}
                      </span>
                    </button>
                  ))}
                </div>
              </div>

              {/* Department Option */}
              <div>
                <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-1.5">
                  {lang === 'en' ? 'Department / Specialty Option' : 'विभाग / विशेषता का वर्गीकरण'}
                </label>
                <select
                  value={specialtyType}
                  onChange={(e) => setSpecialtyType(e.target.value)}
                  className="w-full text-xs p-3.5 rounded-xl border border-slate-200 focus:border-teal-500 focus:ring-1 focus:ring-teal-500 bg-white"
                >
                  <option value="Orthopedics / Joint">Orthopedics & Joint Replacement (हड्डी और जोड़ रोग)</option>
                  <option value="Pulmonary / Chest Medicine">Pulmonary & Allergy Medicine (फेफड़ा व सांस रोग)</option>
                  <option value="Trauma fracture Care">Trauma Fracture Surgery (इमरजेंसी फ्रैक्चर सर्जरी)</option>
                  <option value="Maternal Gynecology">Maternal Care & Gynecology (स्त्री-रोग व मातृत्व परामर्श)</option>
                  <option value="ENT Consultation">Ear Nose Throat (ENT) Consultation (कान-नाक-गला परामर्श)</option>
                </select>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {/* Patient Name */}
                <div>
                  <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-1.5">
                    {lang === 'en' ? 'Patient Full Name' : 'मरीज का पूरा नाम'} *
                  </label>
                  <div className="relative">
                    <User className="absolute left-3.5 top-3.5 text-slate-400 w-4 h-4" />
                    <input
                      type="text"
                      required
                      value={patientName}
                      onChange={(e) => setPatientName(e.target.value)}
                      placeholder={lang === 'en' ? 'e.g., Ramesh Kumar' : 'जैसे: रमेश कुमार'}
                      className="w-full text-xs pl-10 pr-4 py-3 rounded-xl border border-slate-200 focus:border-teal-500 focus:ring-1 focus:ring-teal-500 bg-white"
                    />
                  </div>
                </div>

                {/* Contact Phone */}
                <div>
                  <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-1.5">
                    {lang === 'en' ? 'Contact Phone Number' : 'मोबाइल फोन नंबर'} *
                  </label>
                  <div className="relative">
                    <Phone className="absolute left-3.5 top-3.5 text-slate-400 w-4 h-4" />
                    <input
                      type="tel"
                      required
                      value={phoneNumber}
                      onChange={(e) => setPhoneNumber(e.target.value)}
                      placeholder="e.g., 6306653799"
                      className="w-full text-xs pl-10 pr-4 py-3 rounded-xl border border-slate-200 focus:border-teal-500 focus:ring-1 focus:ring-teal-500 bg-white"
                    />
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {/* Schedule Day Selector */}
                <div>
                  <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-1.5">
                    {lang === 'en' ? 'Consultation Date' : 'परामर्श की तिथि'} *
                  </label>
                  <input
                    type="date"
                    required
                    value={bookingDate}
                    onChange={(e) => setBookingDate(e.target.value)}
                    className="w-full text-xs p-3 rounded-xl border border-slate-200 focus:border-teal-500 focus:ring-1 focus:ring-teal-500 bg-white"
                  />
                </div>

                {/* Preferred Hour Slot Selector */}
                <div>
                  <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-1.5">
                    {lang === 'en' ? 'Preferred Hour Slot' : 'पसंदीदा समय अंतराल'} *
                  </label>
                  <select
                    required
                    value={selectedSlot}
                    onChange={(e) => setSelectedSlot(e.target.value)}
                    className="w-full text-xs p-3 rounded-xl border border-slate-200 focus:border-teal-500 focus:ring-1 focus:ring-teal-500 bg-white"
                  >
                    <option value="">-- {lang === 'en' ? 'Choose time' : 'समय चुनें'} --</option>
                    {timeSlots.map((slot, idx) => (
                      <option key={idx} value={slot}>
                        {slot}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              {/* Warnings and Notes */}
              {warningMessage && (
                <div className="p-3 bg-amber-50 border border-amber-200 text-amber-900 rounded-xl text-left text-xs leading-relaxed font-semibold">
                  {warningMessage}
                </div>
              )}

              {/* Extra Symptoms notes */}
              <div>
                <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-1.5">
                  {lang === 'en' ? 'Symptoms / Medical Notes (Optional)' : 'मुख्य लक्षण / पूर्व बीमारी विवरण (वैकल्पिक)'}
                </label>
                <textarea
                  rows={2}
                  value={additionalNotes}
                  onChange={(e) => setAdditionalNotes(e.target.value)}
                  placeholder={lang === 'en' ? 'Briefly write joint stiffness level, chronic cough, asthma etc...' : 'संक्षेप में जोड़ों के दर्द, अस्थमा, पुरानी खांसी या अन्य समस्या के बारे में लिखें...'}
                  className="w-full text-xs p-3 rounded-xl border border-slate-200 focus:border-teal-500 focus:ring-1 focus:ring-teal-500 bg-white"
                />
              </div>

              <button
                type="submit"
                className="w-full bg-gradient-to-r from-teal-600 to-emerald-500 hover:from-teal-700 hover:to-emerald-600 text-white font-bold text-sm px-6 py-3.5 rounded-xl shadow-md transition duration-200 cursor-pointer text-center"
              >
                {lang === 'en' ? 'CONFIRM AND GENERATE PATIENT SLIP' : 'कन्फर्म करें और मरीज पर्ची तैयार करें'}
              </button>
            </form>
          </div>

          {/* OPD Digital Pass Display (right-side) */}
          <div className="lg:col-span-5 relative">
            {generatedPass ? (
              <div className="bg-[#fcfbf9] border-2 border-stone-300 rounded-3xl p-6 sm:p-8 shadow-xl text-stone-900 relative border-dashed-custom">
                {/* Thread Header decoration */}
                <div className="text-center font-sans tracking-wide uppercase font-bold text-xs text-stone-500 border-b-2 border-stone-400 pb-3 mb-5">
                  <span>SAHU CLINICAL DESK SLIP</span>
                </div>

                <div className="text-left font-mono text-xs text-stone-800 space-y-3">
                  <div className="flex justify-between items-center bg-stone-100 p-2 rounded">
                    <span>TOKEN ID:</span>
                    <strong className="text-sm font-extrabold text-stone-950 font-sans tracking-wider">
                      {generatedPass.id}
                    </strong>
                  </div>

                  <div className="flex justify-between">
                    <span>DATE GENERATED:</span>
                    <span className="font-bold">{generatedPass.createdAt}</span>
                  </div>

                  <div className="flex justify-between">
                    <span>PATIENT NAME:</span>
                    <span className="font-bold text-stone-950 font-sans">
                      {generatedPass.patientName}
                    </span>
                  </div>

                  <div className="flex justify-between">
                    <span>CONTACT PHONE:</span>
                    <span className="font-bold">{generatedPass.phoneNumber}</span>
                  </div>

                  <div className="h-px bg-stone-300 my-2" />

                  <div className="flex justify-between">
                    <span>DOCTOR UNIT:</span>
                    <span className="font-bold text-stone-950 font-sans text-right">
                      {DOCTORS.find(d => d.id === generatedPass.doctorId)?.name || 'Dr. Sahu'}
                    </span>
                  </div>

                  <div className="flex justify-between">
                    <span>APPOINTMENT DATE:</span>
                    <span className="font-bold text-teal-900 font-sans">
                      {generatedPass.date}
                    </span>
                  </div>

                  <div className="flex justify-between">
                    <span>HOUR RANGE:</span>
                    <span className="font-bold text-teal-900 font-sans">
                      {generatedPass.timeSlot}
                    </span>
                  </div>

                  <div className="flex justify-between">
                    <span>SPECIALIZED TYPE:</span>
                    <span className="font-bold text-right font-sans">{generatedPass.specialty}</span>
                  </div>

                  {generatedPass.notes && (
                    <div className="bg-stone-100/60 p-2.5 rounded border border-stone-200 mt-2 text-[11px] leading-relaxed italic text-stone-600">
                      <strong>* Notes:</strong> {generatedPass.notes}
                    </div>
                  )}

                  {/* QR code mock */}
                  <div className="pt-4 flex flex-col items-center justify-center border-t border-stone-300 mt-4 gap-2">
                    <div className="w-24 h-24 bg-stone-300 rounded border border-stone-400 flex items-center justify-center font-mono text-[9px] text-stone-600 p-2 select-none">
                      <div className="grid grid-cols-4 gap-1 w-full h-full opacity-60">
                        {Array.from({ length: 16 }).map((_, i) => (
                          <div
                            key={i}
                            className={`rounded-[2px] ${
                              (i * 7 + 13) % 4 === 0 || i % 3 === 0 ? 'bg-stone-900' : 'bg-transparent'
                            }`}
                          />
                        ))}
                      </div>
                    </div>
                    <span className="text-[9px] font-bold text-stone-400 uppercase tracking-widest font-mono">
                      VALID CLINIC INGRESS QR
                    </span>
                  </div>
                </div>

                {/* Actions for Pass */}
                <div className="mt-6 flex flex-col gap-2 relative z-10">
                  <button
                    onClick={() => handleShareWhatsApp(generatedPass)}
                    className="w-full bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs py-2.5 rounded-xl transition flex items-center justify-center gap-1.5"
                  >
                    <MessageSquare className="w-3.5 h-3.5" />
                    <span>WhatsApp Pass to Clinic</span>
                  </button>

                  <div className="grid grid-cols-2 gap-2">
                    <button
                      onClick={handlePrint}
                      className="bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold text-xs py-2 rounded-xl transition flex items-center justify-center gap-1.5 border border-slate-250"
                    >
                      <Printer className="w-3.5 h-3.5" />
                      <span>{lang === 'en' ? 'Print Pass' : 'प्रिंट पर्ची'}</span>
                    </button>

                    <button
                      onClick={() => setGeneratedPass(null)}
                      className="bg-slate-900 hover:bg-slate-800 text-white font-bold text-xs py-2 rounded-xl transition"
                    >
                      <span>{lang === 'en' ? 'Book Another' : 'नयी बुकिंग'}</span>
                    </button>
                  </div>
                </div>
              </div>
            ) : (
              /* No Active Booking pass, show welcome clinic details */
              <div className="bg-slate-50 border border-slate-200/60 rounded-3xl p-6 sm:p-8 shadow-md text-left flex flex-col justify-between min-h-[400px]">
                <div>
                  <span className="text-[10px] font-extrabold text-teal-600 uppercase tracking-widest block font-display leading-none mb-3">
                    {lang === 'en' ? 'OPD INSTRUCTIONS' : 'ओपीडी परामर्श निर्देशिका'}
                  </span>
                  <h4 className="font-display font-extrabold text-slate-900 text-lg leading-snug">
                    {lang === 'en'
                      ? 'Why complete advance registration?'
                      : 'अग्रिम पंजीकरण क्यों करें?'}
                  </h4>

                  <ul className="space-y-4 mt-6 text-xs text-slate-600 font-medium">
                    <li className="flex gap-2.5">
                      <CheckCircle2 className="w-5 h-5 text-emerald-500 shrink-0 mt-0.5" />
                      <div>
                        <strong>{lang === 'en' ? 'Zero Queue Waiting:' : 'शून्य कतार समय:'}</strong>
                        <p className="text-slate-500 mt-0.5">
                          {lang === 'en'
                            ? 'Get priority check-ups as soon as you enter. Reduce time exposure to surrounding cold/flu patients.'
                            : 'प्रवेश करते ही प्राथमिकता से जांच की सुविधा प्राप्त करें। कतार में भीड़ और संक्रमण के खतरों से बचें।'}
                        </p>
                      </div>
                    </li>

                    <li className="flex gap-2.5">
                      <CheckCircle2 className="w-5 h-5 text-emerald-500 shrink-0 mt-0.5" />
                      <div>
                        <strong>{lang === 'en' ? 'Bilingual Ingress Pass:' : 'प्रिंट करने योग्य पर्ची:'}</strong>
                        <p className="text-slate-500 mt-0.5">
                          {lang === 'en'
                            ? 'Brings clear printables for both English & Hindi, recording treatment symptoms accurately.'
                            : 'अंग्रेजी और हिंदी अनुवाद में लक्षणों को सटीक रूप से सहेजती है, आपातकाल में सहायता देती है।'}
                        </p>
                      </div>
                    </li>

                    <li className="flex gap-2.5">
                      <CheckCircle2 className="w-5 h-5 text-emerald-500 shrink-0 mt-0.5" />
                      <div>
                        <strong>{lang === 'en' ? 'WhatsApp Confirmation Link:' : 'सीधा व्हाट्सएप संपर्क:'}</strong>
                        <p className="text-slate-500 mt-0.5">
                          {lang === 'en'
                            ? 'Seamlessly transfer your Booking ID straight to our front-desk for verification.'
                            : 'टोकन विवरण सीधे साहू क्लीनिक के फ्रंट-डेस्क नंबर पर व्हाट्सएप द्वारा सत्यापित कराने की सुविधा।'}
                        </p>
                      </div>
                    </li>
                  </ul>
                </div>

                {/* Display list of cached bookings */}
                {myAppointments.length > 0 && (
                  <div className="mt-6 pt-4 border-t border-slate-200">
                    <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block mb-2">
                      {lang === 'en' ? 'Your Recent Appointments' : 'आपकी हालिया नियुक्तियां'}
                    </span>
                    <div className="space-y-2 max-h-[120px] overflow-y-auto">
                      {myAppointments.slice(0, 2).map((app) => (
                        <div
                          key={app.id}
                          className="flex justify-between items-center p-2.5 bg-white border border-slate-150 rounded-xl cursor-all-scroll"
                          onClick={() => setGeneratedPass(app)}
                        >
                          <div className="text-left">
                            <span className="text-[11px] font-bold text-slate-700 block leading-none">
                              {app.patientName} ({app.id})
                            </span>
                            <span className="text-[10px] text-teal-600 font-medium">
                              {app.date} | {app.timeSlot}
                            </span>
                          </div>
                          <span className="text-[9px] font-bold text-emerald-700 bg-emerald-50 px-1.5 py-0.5 rounded border border-emerald-100">
                            View Pass
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
