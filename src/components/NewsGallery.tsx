import { useState } from 'react';
import { MEDIA_ARTICLES, GALLERY_IMAGES } from '../data';
import { Award, FileText, X, ExternalLink, Calendar, Search, Sparkles } from 'lucide-react';

interface NewsGalleryProps {
  lang: 'en' | 'hi';
}

export default function NewsGallery({ lang }: NewsGalleryProps) {
  const [selectedArticleId, setSelectedArticleId] = useState<string | null>(null);
  const [filterTag, setFilterTag] = useState<string>('all');
  const [showCertificateModel, setShowCertificateModel] = useState(false);

  // Filter tags derived from articles
  const availableTags = ['all', 'Joint Replacement', 'Trauma Care', 'Arthroscopy', 'France'];

  const filteredArticles = filterTag === 'all'
    ? MEDIA_ARTICLES
    : MEDIA_ARTICLES.filter(art =>
        art.tags.some(t => t.toLowerCase().includes(filterTag.toLowerCase())) ||
        art.title.toLowerCase().includes(filterTag.toLowerCase())
      );

  const selectedArticle = MEDIA_ARTICLES.find(art => art.id === selectedArticleId);

  return (
    <section id="media" className="py-20 bg-white relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-xs font-bold text-teal-600 uppercase tracking-widest font-mono select-none px-3 py-1 bg-teal-50 rounded-full">
            {lang === 'en' ? 'Achievements & Press' : 'चिकित्सा जगत की उपलब्धियां'}
          </span>
          <h2 className="font-display font-extrabold text-slate-900 text-3xl sm:text-4xl mt-3 tracking-tight">
            {lang === 'en'
              ? 'Our Proven Results & Media Coverage'
              : 'दैनिक अख़बारों और प्रमाण-पत्रों में हमारी सफलताएं'}
          </h2>
          <p className="font-sans text-sm text-slate-500 mt-3 leading-relaxed">
            {lang === 'en'
              ? 'Explore our actual medical surgery results, French certificate of proficiency, and Hindi press clipping summaries covering complex hip/knee transformations in Lalitpur.'
              : 'अख़बारों की सुर्खियों में छाए हमारे सफल इलाज, रूएन (फ्रांस) का प्रमाण-पत्र और ललितपुर में स्वास्थ्य जगत से जुड़े विशेष कीर्तिमान।'}
          </p>
        </div>

        {/* Categories Bar */}
        <div className="flex flex-wrap justify-center gap-2 mb-10">
          {availableTags.map((tag) => (
            <button
              key={tag}
              onClick={() => setFilterTag(tag)}
              className={`px-4 py-1.5 rounded-full text-xs font-bold transition-all ${
                filterTag === tag
                  ? 'bg-teal-600 text-white shadow-md'
                  : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
              }`}
            >
              {tag === 'all'
                ? (lang === 'en' ? 'Show All' : 'सभी दिखाएं')
                : (tag === 'France' ? (lang === 'en' ? 'France fellowship' : 'फ्रांस ट्रेनिंग') : tag)}
            </button>
          ))}
        </div>

        {/* Media & Certificates Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {/* Certificate Special Card (Always visible or matches France tag) */}
          {(filterTag === 'all' || filterTag === 'France') && (
            <div
              className="relative overflow-hidden rounded-2xl border-2 border-amber-600/30 bg-[#fafafa] p-1.5 shadow-lg hover:-translate-y-1 transition duration-300 flex flex-col justify-between"
            >
              <div className="border-4 border-double border-amber-800/40 p-5 bg-white relative text-slate-900 h-full flex flex-col justify-between text-center select-none">
                {/* Background watermark */}
                <div className="absolute inset-0 bg-[radial-gradient(#b4530904_2px,transparent_2px)] bg-[size:12px_12px]" />
                <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-32 h-32 border border-amber-600/5 rounded-full flex items-center justify-center">
                  <span className="text-amber-800/5 font-display text-5xl font-bold">EVO</span>
                </div>

                {/* Certificate content */}
                <div className="relative z-10 text-center font-serif text-amber-950 flex-1 flex flex-col justify-between gap-4">
                  <div>
                    <span className="text-[9px] tracking-widest uppercase font-sans font-bold text-amber-700 block">
                      Evolutis EVO LAB France
                    </span>
                    <h4 className="text-xs font-bold uppercase tracking-wider font-sans text-slate-950 mt-1">
                      {lang === 'en' ? 'Training Certification' : 'अंतरराष्ट्रीय प्रमाण-पत्र'}
                    </h4>
                    <div className="h-px w-16 bg-amber-600/40 mx-auto my-2" />
                  </div>

                  <div>
                    <p className="text-[10px] leading-relaxed italic text-slate-500">
                      This is to certify that
                    </p>
                    <h3 className="text-base sm:text-lg font-bold tracking-wide text-slate-950 font-sans my-1">
                      Dr. Saurabh Sahu, MD
                    </h3>
                    <p className="text-[9px] leading-relaxed text-slate-600 max-w-md mx-auto">
                      has successfully completed course on
                    </p>
                    <h4 className="text-[11px] font-bold text-slate-900 tracking-wide font-sans mt-1 px-2.5 py-1 bg-slate-50 rounded border border-slate-100 inline-block">
                      VOLUTIS SHOULDER SYSTEM
                    </h4>
                  </div>

                  <div className="text-[10px] text-slate-600 leading-normal">
                    <p>
                      at <span className="font-semibold text-slate-900">MTC School of Surgery in Rouen, France</span>
                    </p>
                    <span className="text-[9px] font-mono text-slate-400 block mt-1">
                      January 12th, 2024
                    </span>
                  </div>

                  {/* Signatures */}
                  <div className="grid grid-cols-2 gap-4 pt-3 border-t border-amber-600/10 text-[9px] font-sans">
                    <div className="text-left">
                      <span className="text-[8px] text-slate-400 block uppercase tracking-wider">
                        President
                      </span>
                      <span className="text-slate-800 font-bold block mt-0.5 italic text-[10px]">
                        J.M. PEGUET
                      </span>
                    </div>
                    <div className="text-right">
                      <span className="text-[8px] text-slate-400 block uppercase tracking-wider">
                        Teaching Surgeon
                      </span>
                      <span className="text-slate-800 font-bold block mt-0.5 italic text-[10px]">
                        Dr. J.N. MARTIN
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Newspaper Clippings Cards */}
          {filteredArticles.map((art) => (
            <div
              key={art.id}
              className="relative overflow-hidden rounded-2xl border border-stone-200/60 bg-[#fcfbf9] p-5 font-sans text-left shadow-md hover:-translate-y-1 transition duration-300 flex flex-col justify-between border-y-4 border-stone-800"
            >
              <div className="text-center border-b border-stone-300 pb-2.5 mb-3.5">
                <h4 className="font-display font-black text-lg uppercase tracking-tight text-stone-900 leading-none">
                  {lang === 'en' ? art.source : art.sourceHi}
                </h4>
                <div className="text-[9px] font-bold text-stone-500 font-mono flex justify-between uppercase tracking-wide mt-1.5">
                  <span>{lang === 'en' ? 'Lalitpur Edition' : 'ललितपुर ब्यूरो'}</span>
                  <span>{art.date}</span>
                  <span>{lang === 'en' ? 'Medical Page' : 'स्वास्थ्य जगत'}</span>
                </div>
              </div>

              {/* Newspaper main headline */}
              <h3 className="font-display font-extrabold text-stone-900 text-sm sm:text-base tracking-tight leading-snug mb-3.5">
                {lang === 'hi' ? art.titleHi : art.title}
              </h3>

              {/* Column layout mimicking actual page inside the card */}
              <div className="flex-1 flex flex-col justify-between text-xs font-serif text-stone-800 leading-relaxed">
                <div>
                  <p className="font-bold first-letter:text-2xl first-letter:font-black first-letter:float-left first-letter:mr-1.5 text-stone-950 italic bg-amber-500/5 p-2 rounded border border-amber-500/15 mb-2.5">
                    {art.originalHindiSnippet || art.summaryHi}
                  </p>
                  <p className="text-stone-700 text-[11px] leading-relaxed">
                    {lang === 'en' ? art.summary : art.summaryHi}
                  </p>
                </div>

                <div className="mt-4 pt-2 border-t border-stone-300/80 flex items-center justify-between">
                  <div className="flex items-center gap-1 text-[9px] font-bold text-stone-500 uppercase tracking-wider">
                    <Sparkles className="w-3.5 h-3.5 text-amber-600" />
                    <span>{lang === 'en' ? 'Verified Press Release' : 'अख़बार मुख्य समाचार'}</span>
                  </div>
                  <span className="text-[9px] font-mono text-slate-400 font-bold border border-slate-200 px-1.5 py-0.5 rounded bg-white">
                    {art.date}
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Photos grid from Owner (Brings realism directly to user preview matching original images) */}
        <div className="mt-20 pt-16 border-t border-slate-100">
          <div className="text-center max-w-3xl mx-auto mb-12">
            <span className="text-xs font-bold text-teal-600 uppercase tracking-widest font-mono select-none px-3 py-1 bg-teal-50 rounded-full">
              {lang === 'en' ? 'CLINICAL GALLERY' : 'क्लीनिक फोटो गैलरी'}
            </span>
            <h3 className="font-display font-extrabold text-slate-900 text-2xl sm:text-3xl mt-3 tracking-tight">
              {lang === 'en' ? 'Photos from Our Practice' : 'क्लीनिक एवं ऑपरेशन थियेटर की झलकियां'}
            </h3>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
            {GALLERY_IMAGES.map((img) => (
              <div
                key={img.id}
                className="group relative overflow-hidden rounded-xl border border-slate-200/60 bg-slate-900 aspect-square cursor-zoom-in"
                onClick={() => {
                  if (img.id === 'gal-3') {
                    setShowCertificateModel(true);
                  } else {
                    // Create mock action for modal or find equivalent article
                    const matchedArt = MEDIA_ARTICLES[img.id === 'gal-1' ? 1 : img.id === 'gal-5' ? 3 : 0];
                    if (matchedArt) setSelectedArticleId(matchedArt.id);
                  }
                }}
              >
                {/* Simulated visual image based on original pictures */}
                <div className="absolute inset-0 flex flex-col justify-between p-4 z-10 text-left bg-gradient-to-t from-slate-950 via-slate-950/20 to-transparent">
                  <div />
                  <div>
                    <span className="text-[9px] uppercase font-mono font-bold px-1.5 py-0.5 bg-teal-600 text-white rounded">
                      {img.category}
                    </span>
                    <h4 className="font-display font-extrabold text-white text-[11px] leading-tight mt-2 group-hover:text-teal-300 transition">
                      {lang === 'en' ? img.title : img.titleHi}
                    </h4>
                  </div>
                </div>

                {/* Simulated Photo Visual Frame representing Sahu Clinic */}
                <div className="absolute inset-0 bg-slate-800 flex items-center justify-center font-mono text-[10px] text-slate-500 font-bold group-hover:scale-105 transition duration-300 select-none">
                  {img.imageType === 'surgeon' && (
                    <div className="flex flex-col items-center">
                      <div className="w-12 h-12 rounded-full border-2 border-teal-500/40 bg-teal-900 flex items-center justify-center text-teal-400">
                        👨‍⚕️
                      </div>
                      <span className="text-teal-400/70 mt-1">Surgeon scrubs</span>
                    </div>
                  )}
                  {img.imageType === 'entrance' && (
                    <div className="flex flex-col items-center">
                      <div className="w-12 h-12 rounded-full border-2 border-slate-500/40 bg-slate-700 flex items-center justify-center text-slate-300">
                        🏥
                      </div>
                      <span className="text-slate-400 mt-1">Sahu clinic gate</span>
                    </div>
                  )}
                  {img.imageType === 'certificate' && (
                    <div className="flex flex-col items-center">
                      <div className="w-12 h-12 rounded-full border-2 border-amber-500/40 bg-slate-900 flex items-center justify-center text-amber-400">
                        📜
                      </div>
                      <span className="text-amber-400 mt-1">Evolutis Certificate</span>
                    </div>
                  )}
                  {img.imageType === 'team' && (
                    <div className="flex flex-col items-center">
                      <div className="w-12 h-12 rounded-full border-2 border-sky-500/40 bg-emerald-950 flex items-center justify-center text-emerald-400">
                        👨‍⚕️👨‍⚕️
                      </div>
                      <span className="text-emerald-400/70 mt-1">SMC surgery team</span>
                    </div>
                  )}
                  {img.imageType === 'honor' && (
                    <div className="flex flex-col items-center">
                      <div className="w-12 h-12 rounded-full border-2 border-indigo-500/40 bg-indigo-950 flex items-center justify-center text-indigo-400">
                        💐
                      </div>
                      <span className="text-indigo-400/70 mt-1">Honor recipient</span>
                    </div>
                  )}
                  {img.imageType === 'xray' && (
                    <div className="flex flex-col items-center">
                      <div className="w-12 h-12 rounded-full border-2 border-slate-500/40 bg-slate-950 flex items-center justify-center text-sky-400">
                        🦴
                      </div>
                      <span className="text-sky-400/70 mt-1">Precise alignment</span>
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Newspaper Article Modal Viewer */}
      {selectedArticleId && selectedArticle && (
        <div className="fixed inset-0 z-50 overflow-y-auto flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-sm">
          <div className="relative w-full max-w-2xl bg-white rounded-3xl border border-slate-200 shadow-2xl p-6 sm:p-8 overflow-hidden">
            {/* Background design */}
            <div className="absolute top-0 left-0 w-32 h-32 bg-slate-50 rounded-full blur-2xl -z-10" />

            {/* Header */}
            <div className="flex justify-between items-start gap-4 pb-4 border-b border-slate-200">
              <div className="text-left">
                <span className="inline-flex items-center gap-1 text-[10px] font-extrabold px-3 py-1 bg-teal-50 text-teal-800 rounded-full border border-teal-100 uppercase tracking-widest font-mono">
                  {selectedArticle.source}
                </span>
                <span className="text-xs font-semibold text-slate-400 font-mono ml-3">
                  {selectedArticle.date}
                </span>
              </div>
              <button
                onClick={() => setSelectedArticleId(null)}
                className="p-1.5 rounded-full bg-slate-100 hover:bg-slate-200 text-slate-500 hover:text-slate-700 transition"
                aria-label="Close modal"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Simulated Printed Newspaper Look */}
            <div className="my-6 max-h-[60vh] overflow-y-auto pr-2 scrollbar-thin scrollbar-thumb-teal-200">
              <div className="bg-[#fcfbf9] border-y-4 border-stone-800 p-5 font-sans md:p-6 text-left shadow-inner border border-stone-200/50">
                <div className="text-center border-b border-stone-300 pb-3 mb-4">
                  <h4 className="font-display font-black text-2xl uppercase tracking-tight text-stone-900 leading-none">
                    {selectedArticle.sourceHi}
                  </h4>
                  <div className="text-[10px] font-bold text-stone-500 font-mono flex justify-between uppercase tracking-wide mt-2">
                    <span>{lang === 'en' ? 'Lalitpur Edition' : 'ललितपुर ब्यूरो'}</span>
                    <span>{selectedArticle.date}</span>
                    <span>{lang === 'en' ? 'Medical page' : 'स्वास्थ्य जगत'}</span>
                  </div>
                </div>

                {/* Newspaper main headline */}
                <h3 className="font-display font-extrabold text-stone-900 text-xl sm:text-2xl tracking-tight leading-snug mb-4">
                  {lang === 'hi' ? selectedArticle.titleHi : selectedArticle.title}
                </h3>

                {/* Column layout mimicking actual page */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs font-serif text-stone-800 leading-relaxed">
                  {/* Left Column (Main Clip / Quote) */}
                  <div className="border-r md:border-r border-stone-300/60 pr-2">
                    <p className="font-bold first-letter:text-3xl first-letter:font-black first-letter:float-left first-letter:mr-2 text-stone-900 italic bg-amber-500/5 p-2 rounded border border-amber-500/10 mb-3">
                      {selectedArticle.originalHindiSnippet || selectedArticle.summaryHi}
                    </p>
                    <p className="text-stone-700">
                      {lang === 'en'
                        ? 'Under the guidance of the medical college orthopedic wing, senior operations have successfully avoided the need to shift critical pelvis fractures and total joint damage cases outside Bundelkhand zone.'
                        : 'मेडिकल कॉलेज के हड्डी रोग विंग के मार्गदर्शन में जटिल ऑपरेशन स्थानीयस्तर पर किए जा रहे हैं, जिससे एक्सीडेंट और जोड़ों के दर्द से परेशान मरीजों को महानगरों में जाने से बचाया जा रहा है।'}
                    </p>
                  </div>

                  {/* Right Column (Details) */}
                  <div className="pl-1">
                    <p className="mb-2">
                      <strong className="text-stone-900 uppercase tracking-widest text-[9px] block mb-1">
                        {lang === 'en' ? 'ENGLISH SUMMARY REPORT' : 'मुख्य विवरण अनुवाद'}
                      </strong>
                      {selectedArticle.summary}
                    </p>
                    <div className="h-px bg-stone-300 my-3" />
                    <div className="flex items-center gap-1 text-[10px] font-bold text-stone-500 uppercase tracking-wider">
                      <Sparkles className="w-3.5 h-3.5 text-yellow-600" />
                      <span>{lang === 'en' ? 'Trained France Surgeon' : 'विशेषज्ञ ऑर्थोपेडिक सर्जन'}</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Modal Footer */}
            <div className="flex justify-end gap-3 pt-4 border-t border-slate-200">
              <button
                onClick={() => setSelectedArticleId(null)}
                className="bg-slate-900 text-white font-bold text-xs px-5 py-2.5 rounded-xl hover:bg-slate-800 transition"
              >
                {lang === 'en' ? 'Close Gazette' : 'बंद करें'}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Evolutis France Certificate Modal Viewer */}
      {showCertificateModel && (
        <div className="fixed inset-0 z-50 overflow-y-auto flex items-center justify-center p-4 bg-slate-950/85 backdrop-blur-sm">
          <div className="relative w-full max-w-2xl bg-[#fafafa] rounded-3xl border border-slate-350 shadow-2xl p-6 sm:p-10 overflow-hidden text-center">
            {/* Elegant luxury certificate feel */}
            <div className="absolute top-0 left-0 w-full h-3 bg-gradient-to-r from-amber-500 via-amber-200 to-amber-500" />

            <div className="flex justify-end mb-4">
              <button
                onClick={() => setShowCertificateModel(false)}
                className="p-1.5 rounded-full bg-slate-100 hover:bg-slate-200 text-slate-500 hover:text-slate-700 transition"
                aria-label="Close certificate"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Simulated certificate frame */}
            <div className="border-4 border-double border-amber-800/40 p-6 md:p-10 bg-white shadow-md relative text-slate-900 select-none">
              {/* Background watermark */}
              <div className="absolute inset-0 bg-[radial-gradient(#b4530904_2px,transparent_2px)] bg-[size:16px_16px]" />
              <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-48 h-48 border border-amber-600/5 rounded-full flex items-center justify-center">
                <span className="text-amber-800/5 font-display text-8xl font-bold">EVO</span>
              </div>

              {/* Certificate content */}
              <div className="relative z-10 text-center font-serif text-amber-950">
                <span className="text-xs tracking-widest uppercase font-sans font-bold text-amber-700">
                  On Behalf of Evolutis EVO LAB
                </span>
                <h4 className="text-xl font-bold uppercase tracking-wider font-sans text-slate-950 mt-1">
                  Training Institute Certification
                </h4>

                <div className="h-px w-24 bg-amber-600/40 mx-auto my-4" />

                <p className="text-xs leading-loose italic text-slate-600">
                  I, Jean-Michel PEGUET, the undersigned President of Evolutis, hereby certify that
                </p>

                <h3 className="text-2xl sm:text-3xl font-bold tracking-wide text-slate-950 font-sans my-4">
                  Dr. Saurabh Sahu, MD
                </h3>

                <p className="text-xs leading-loose text-slate-600 max-w-md mx-auto">
                  has successfully completed the complete theoretical and practical instructional course on
                </p>

                <h4 className="text-md sm:text-lg font-bold text-slate-900 tracking-wide font-sans mt-3 px-4 py-2 bg-slate-50 rounded-lg inline-block border border-slate-100">
                  VOLUTIS SHOULDER SYSTEM BIOMECHANICS
                </h4>

                <p className="text-xs leading-loose text-slate-600 max-w-md mx-auto mt-3">
                  delivered at the{' '}
                  <span className="font-semibold text-slate-900">MTC School of Surgery in Rouen, France</span>,<br />
                  on <span className="font-semibold text-slate-900">January 12th, 2024</span>.
                </p>

                {/* Signatures */}
                <div className="grid grid-cols-2 gap-8 mt-10 pt-6 border-t border-amber-600/10 text-xs">
                  <div className="text-left font-sans">
                    <span className="text-[10px] text-slate-400 block uppercase tracking-wider">
                      The President of Evolutis
                    </span>
                    <span className="text-slate-800 font-bold block mt-2 font-serif italic text-sm">
                      Jean-Michel PEGUET
                    </span>
                  </div>
                  <div className="text-right font-sans">
                    <span className="text-[10px] text-slate-400 block uppercase tracking-wider">
                      The Teaching Surgeon
                    </span>
                    <span className="text-slate-800 font-bold block mt-2 font-serif italic text-sm">
                      Dr. Jean Noel MARTIN
                    </span>
                  </div>
                </div>
              </div>
            </div>

            {/* Certificate modal footer */}
            <div className="flex justify-center gap-3 mt-6">
              <button
                onClick={() => setShowCertificateModel(false)}
                className="bg-amber-800 text-white font-bold text-xs px-6 py-2.5 rounded-xl hover:bg-amber-900 transition flex items-center gap-1.5"
              >
                <span>{lang === 'en' ? 'Dismiss View' : 'वापस जाएँ'}</span>
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
