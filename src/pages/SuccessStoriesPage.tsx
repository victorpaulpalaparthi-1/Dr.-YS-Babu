import React, { useState } from 'react';
import { 
  Sparkles, 
  Heart, 
  Star, 
  Calendar, 
  MessageCircle, 
  Play, 
  CheckCircle2, 
  ChevronDown, 
  ChevronUp, 
  HelpCircle, 
  ShieldCheck, 
  Award, 
  Baby, 
  Users,
  X
} from 'lucide-react';
import { BATCH2_SUCCESS_STORIES, VideoTestimonial } from '../data/batch2Data';
import { CLINIC_CONTACT, DOCTOR_PROFILE } from '../data/clinicData';

interface SuccessStoriesPageProps {
  onBookAppointment: (concern?: string) => void;
  onNavigatePage: (pageId: string) => void;
}

export const SuccessStoriesPage: React.FC<SuccessStoriesPageProps> = ({
  onBookAppointment,
  onNavigatePage
}) => {
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);
  const [selectedVideo, setSelectedVideo] = useState<VideoTestimonial | null>(null);

  const toggleFaq = (idx: number) => {
    setOpenFaqIndex(openFaqIndex === idx ? null : idx);
  };

  const schemaJsonLd = {
    "@context": "https://schema.org",
    "@type": "MedicalWebPage",
    "name": "Natural Conception Patient Success Stories | Dr. Y.S. Babu Vijayawada",
    "description": "Read inspiring real-life success stories and watch video testimonials of couples who achieved natural pregnancy at Dr. Y.S. Babu Trust Clinic without IVF or surgery.",
    "url": "https://drysbabutrustclinic.com/#success-stories"
  };

  return (
    <div className="min-h-screen bg-[#FAF8FC] text-[#1F192F] font-sans animate-fade-in">
      
      {/* Schema JSON-LD */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schemaJsonLd) }}
      />

      {/* 1. HERO BANNER */}
      <section className="relative py-16 sm:py-20 lg:py-24 bg-gradient-to-b from-[#1F192F] via-[#2A223E] to-[#1F192F] text-white overflow-hidden">
        <div className="absolute top-0 right-0 w-96 h-96 bg-[#582C83]/30 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute bottom-0 left-10 w-80 h-80 bg-amber-500/10 rounded-full blur-3xl pointer-events-none" />

        <div className="max-w-7xl mx-auto px-4 sm:px-8 relative z-10 text-center max-w-4xl space-y-6">
          
          <nav className="flex items-center justify-center gap-2 text-xs text-purple-300 mb-4 font-medium">
            <button onClick={() => onNavigatePage('home')} className="hover:text-white transition-colors cursor-pointer">Home</button>
            <span>/</span>
            <span className="text-amber-300 font-semibold">Success Stories</span>
          </nav>

          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-purple-900/80 border border-purple-700/60 text-purple-200 text-xs font-bold uppercase tracking-wider">
            <Heart className="w-4 h-4 text-rose-400 fill-rose-400" />
            <span>15,000+ Spontaneous Conceives</span>
          </div>

          <h1 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-white tracking-tight font-display leading-tight">
            {BATCH2_SUCCESS_STORIES.hero.title}
          </h1>

          <p className="text-base sm:text-lg text-purple-100/90 leading-relaxed font-sans max-w-2xl mx-auto">
            {BATCH2_SUCCESS_STORIES.hero.subtitle}
          </p>

          {/* Key Stats Badges */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-4 max-w-3xl mx-auto">
            {BATCH2_SUCCESS_STORIES.hero.stats.map((st, i) => (
              <div key={i} className="bg-white/10 backdrop-blur-md rounded-2xl p-3 border border-white/10 text-center">
                <div className="text-xl font-extrabold text-amber-300 font-display">{st.value}</div>
                <div className="text-[11px] font-semibold text-purple-200">{st.label}</div>
              </div>
            ))}
          </div>

          <div className="flex flex-wrap items-center justify-center gap-4 pt-4">
            <button
              onClick={() => onBookAppointment('Success Story Consultation')}
              className="px-8 py-4 bg-[#582C83] hover:bg-[#6D28D9] text-white rounded-full font-bold text-xs sm:text-sm shadow-xl shadow-purple-950/50 flex items-center gap-2.5 transition-all hover:scale-105 cursor-pointer min-h-[48px]"
            >
              <Calendar className="w-4 h-4 text-amber-300" />
              <span>Start Your Natural Journey</span>
            </button>

            <a
              href={`https://wa.me/${CLINIC_CONTACT.whatsappNumber}`}
              target="_blank"
              rel="noopener noreferrer"
              className="px-7 py-4 bg-white/10 hover:bg-white/20 border border-white/20 text-white rounded-full font-bold text-xs sm:text-sm flex items-center gap-2.5 transition-all backdrop-blur-md min-h-[48px]"
            >
              <MessageCircle className="w-4 h-4 text-emerald-400" />
              <span>WhatsApp OPD</span>
            </a>
          </div>

        </div>
      </section>

      {/* 2. VIDEO TESTIMONIALS GALLERY */}
      <section className="py-16 bg-white border-b border-purple-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-8 space-y-12">
          
          <div className="text-center max-w-2xl mx-auto space-y-2">
            <span className="text-xs font-bold uppercase tracking-wider text-purple-700 bg-purple-50 px-3.5 py-1 rounded-full border border-purple-100">
              Video Testimonials
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-[#2D2D2D] font-heading">
              Watch Real Patients Share Their Journey
            </h2>
            <p className="text-xs sm:text-sm text-gray-600">
              Listen to heartfelt experiences from mothers and fathers who conceived naturally after years of waiting.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {BATCH2_SUCCESS_STORIES.videoTestimonials.map((vt) => (
              <div
                key={vt.id}
                className="bg-[#FDFCFB] rounded-3xl overflow-hidden border border-purple-100 shadow-sm hover:shadow-xl transition-all group flex flex-col justify-between"
              >
                <div>
                  {/* Thumbnail with Play Icon */}
                  <div
                    onClick={() => setSelectedVideo(vt)}
                    className="relative h-52 bg-gray-900 cursor-pointer overflow-hidden group"
                  >
                    <img
                      src={vt.thumbnail}
                      alt={vt.patientNames}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 opacity-90"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />
                    
                    {/* Play Button Overlay */}
                    <div className="absolute inset-0 flex items-center justify-center">
                      <div className="w-14 h-14 rounded-full bg-[#582C83] text-white flex items-center justify-center shadow-2xl group-hover:scale-110 transition-transform">
                        <Play className="w-6 h-6 fill-white ml-1" />
                      </div>
                    </div>

                    <div className="absolute bottom-3 left-3 text-[10px] font-bold bg-black/60 text-white px-2.5 py-1 rounded-full backdrop-blur-md">
                      {vt.videoDuration}
                    </div>

                    <div className="absolute top-3 right-3 text-[10px] font-bold bg-amber-400 text-[#1F192F] px-2.5 py-1 rounded-full shadow-sm flex items-center gap-1">
                      <Star className="w-3 h-3 fill-current" /> Verified Story
                    </div>
                  </div>

                  {/* Card Info */}
                  <div className="p-6 space-y-3">
                    <div className="flex items-center justify-between text-xs text-purple-700 font-bold">
                      <span>{vt.patientNames}</span>
                      <span className="text-gray-500 font-normal">{vt.location}</span>
                    </div>

                    <span className="inline-block text-[10px] font-bold bg-purple-50 text-[#582C83] px-2.5 py-0.5 rounded-full border border-purple-100">
                      {vt.condition}
                    </span>

                    <p className="text-xs text-gray-700 italic leading-relaxed font-sans">
                      "{vt.quote}"
                    </p>
                  </div>
                </div>

                <div className="p-6 pt-0 border-t border-purple-50/60 flex items-center justify-between text-xs font-bold text-emerald-700 pt-3">
                  <span className="flex items-center gap-1.5"><Baby className="w-4 h-4 text-emerald-600" /> {vt.babyName}</span>
                  <button
                    onClick={() => setSelectedVideo(vt)}
                    className="text-[#582C83] hover:underline cursor-pointer"
                  >
                    Watch Video →
                  </button>
                </div>
              </div>
            ))}
          </div>

        </div>
      </section>

      {/* 3. FEATURED DETAILED PATIENT JOURNEY CARDS */}
      <section className="py-16 bg-[#FDFCFB] border-b border-purple-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-8 space-y-12">
          
          <div className="text-center max-w-2xl mx-auto space-y-2">
            <span className="text-xs font-bold uppercase tracking-wider text-purple-700 bg-purple-50 px-3.5 py-1 rounded-full border border-purple-100">
              Detailed Case Histories
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-[#2D2D2D] font-heading">
              From Diagnosis to Natural Motherhood
            </h2>
          </div>

          <div className="space-y-8">
            {BATCH2_SUCCESS_STORIES.featuredStories.map((fs) => (
              <div
                key={fs.id}
                className="bg-white rounded-3xl p-6 sm:p-8 border border-purple-100 shadow-md grid grid-cols-1 lg:grid-cols-12 gap-8 items-center"
              >
                <div className="lg:col-span-4 rounded-2xl overflow-hidden h-64 sm:h-72 border border-purple-100 shadow-sm relative">
                  <img
                    src={fs.image}
                    alt={fs.names}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute bottom-3 left-3 right-3 bg-white/95 backdrop-blur-md p-3 rounded-xl border border-purple-100 text-center">
                    <span className="text-xs font-extrabold text-[#582C83]">{fs.babyName}</span>
                  </div>
                </div>

                <div className="lg:col-span-8 space-y-4">
                  <div className="flex flex-wrap items-center justify-between gap-2 border-b border-purple-50 pb-3">
                    <div>
                      <h3 className="text-xl font-extrabold text-[#2D2D2D] font-heading">{fs.names}</h3>
                      <p className="text-xs text-gray-500 font-medium">{fs.location} • {fs.duration}</p>
                    </div>
                    <span className="text-xs font-bold bg-purple-50 text-[#582C83] px-3 py-1 rounded-full border border-purple-100">
                      {fs.condition}
                    </span>
                  </div>

                  {/* Before vs After Grid */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-1">
                    <div className="p-4 rounded-2xl bg-rose-50/50 border border-rose-100 space-y-1">
                      <span className="text-[10px] font-bold text-rose-800 uppercase tracking-wider">Before Treatment</span>
                      <p className="text-xs text-gray-700 leading-relaxed">{fs.storyBefore}</p>
                    </div>

                    <div className="p-4 rounded-2xl bg-emerald-50/50 border border-emerald-100 space-y-1">
                      <span className="text-[10px] font-bold text-emerald-800 uppercase tracking-wider">After Medical Protocol</span>
                      <p className="text-xs text-gray-700 leading-relaxed">{fs.storyAfter}</p>
                    </div>
                  </div>

                  <div className="pt-2 flex items-center justify-between text-xs font-bold">
                    <div className="flex items-center gap-1 text-amber-500">
                      {[...Array(5)].map((_, i) => (
                        <Star key={i} className="w-4 h-4 fill-amber-400" />
                      ))}
                      <span className="text-gray-600 text-xs ml-2">100% Verified Spontaneous Conception</span>
                    </div>

                    <button
                      onClick={() => onBookAppointment(fs.condition)}
                      className="px-5 py-2.5 bg-[#582C83] hover:bg-[#48236E] text-white rounded-full text-xs font-bold transition-all cursor-pointer min-h-[40px]"
                    >
                      Book Similar Case OPD
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>

        </div>
      </section>

      {/* 4. BABY WALL GALLERY */}
      <section className="py-16 bg-white border-b border-purple-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-8 space-y-8">
          
          <div className="text-center max-w-2xl mx-auto space-y-2">
            <span className="text-xs font-bold uppercase tracking-wider text-purple-700 bg-purple-50 px-3.5 py-1 rounded-full border border-purple-100">
              The Wall of Joy
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-[#2D2D2D] font-heading">
              Our Growing Family of Natural Babies
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {BATCH2_SUCCESS_STORIES.babyWall.map((baby, idx) => (
              <div
                key={idx}
                className="bg-[#FDFCFB] rounded-3xl overflow-hidden border border-purple-100 shadow-sm group hover:shadow-md transition-all"
              >
                <div className="h-48 overflow-hidden relative">
                  <img
                    src={baby.image}
                    alt={baby.babyName}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <span className="absolute top-3 right-3 text-[10px] font-bold bg-white/90 backdrop-blur-md text-[#582C83] px-2.5 py-0.5 rounded-full border border-purple-100">
                    Born {baby.year}
                  </span>
                </div>
                <div className="p-4 text-center space-y-1">
                  <h4 className="font-extrabold text-sm text-[#2D2D2D] font-heading">{baby.babyName}</h4>
                  <p className="text-xs text-gray-500 font-medium">Parents: {baby.parents}</p>
                  <span className="text-[11px] text-purple-700 font-semibold">{baby.location}, AP</span>
                </div>
              </div>
            ))}
          </div>

        </div>
      </section>

      {/* 5. SUCCESS STORIES FAQ */}
      <section className="py-16 bg-[#FDFCFB] border-b border-purple-50">
        <div className="max-w-4xl mx-auto px-4 sm:px-8 space-y-8">
          <div className="text-center space-y-2">
            <span className="text-xs font-bold uppercase tracking-wider text-purple-700 bg-purple-50 px-3.5 py-1 rounded-full border border-purple-100">
              Verification & Guidance
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-[#2D2D2D] font-heading">
              Frequently Asked Questions About Our Success Rates
            </h2>
          </div>

          <div className="space-y-4">
            {BATCH2_SUCCESS_STORIES.faqs.map((faq, idx) => (
              <div
                key={idx}
                className="border border-purple-100 rounded-2xl overflow-hidden transition-all bg-white"
              >
                <button
                  onClick={() => toggleFaq(idx)}
                  className="w-full p-5 text-left font-extrabold text-sm sm:text-base text-[#2D2D2D] flex items-center justify-between gap-4 cursor-pointer hover:bg-purple-50/50 transition-colors min-h-[48px]"
                >
                  <span className="flex items-center gap-2">
                    <HelpCircle className="w-4 h-4 text-[#582C83]" />
                    {faq.question}
                  </span>
                  {openFaqIndex === idx ? <ChevronUp className="w-5 h-5 text-[#582C83]" /> : <ChevronDown className="w-5 h-5 text-gray-400" />}
                </button>

                {openFaqIndex === idx && (
                  <div className="px-5 pb-5 pt-1 text-xs sm:text-sm text-gray-600 leading-relaxed border-t border-purple-100/60 bg-[#FDFCFB]">
                    {faq.answer}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 6. FINAL BOOK APPOINTMENT BANNER */}
      <section className="py-16 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-8 text-center space-y-6">
          <h2 className="text-2xl sm:text-3xl font-extrabold text-[#2D2D2D] font-heading">
            Your Success Story Could Be Next
          </h2>
          <p className="text-xs sm:text-sm text-gray-600 max-w-xl mx-auto">
            Book a 1-on-1 OPD consultation with Dr. Y.S. Babu in Vijayawada or start your treatment via Video Tele-Consultation & Courier Medicine.
          </p>
          <button
            onClick={() => onBookAppointment()}
            className="px-8 py-4 bg-[#582C83] hover:bg-[#48236E] text-white rounded-full font-bold text-xs sm:text-sm shadow-xl shadow-purple-200 cursor-pointer min-h-[48px]"
          >
            Book Consultation
          </button>
        </div>
      </section>

      {/* Video Modal Popup */}
      {selectedVideo && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex items-center justify-center p-4 animate-fade-in">
          <div className="bg-white rounded-3xl max-w-3xl w-full overflow-hidden shadow-2xl relative">
            <div className="p-4 bg-[#1F192F] text-white flex items-center justify-between">
              <div>
                <h3 className="text-sm font-bold text-white">{selectedVideo.patientNames}</h3>
                <p className="text-[11px] text-purple-200">{selectedVideo.condition} • {selectedVideo.location}</p>
              </div>
              <button
                onClick={() => setSelectedVideo(null)}
                className="w-8 h-8 rounded-full bg-white/10 hover:bg-white/20 text-white flex items-center justify-center cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="relative aspect-video bg-black">
              <iframe
                src={`${selectedVideo.youtubeUrl}?autoplay=1`}
                title={selectedVideo.patientNames}
                className="w-full h-full border-0"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
              />
            </div>
            <div className="p-4 bg-purple-50 text-xs text-gray-700 italic border-t border-purple-100">
              "{selectedVideo.quote}"
            </div>
          </div>
        </div>
      )}

    </div>
  );
};
