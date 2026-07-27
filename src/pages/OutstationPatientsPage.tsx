import React, { useState } from 'react';
import { 
  Plane, 
  Train, 
  Bus, 
  MapPin, 
  PackageCheck, 
  Video, 
  MessageCircle, 
  Phone, 
  CheckCircle2, 
  Building2, 
  Clock, 
  HelpCircle, 
  ChevronDown, 
  ChevronUp, 
  ShieldCheck, 
  Truck,
  Globe
} from 'lucide-react';
import { BATCH2_OUTSTATION } from '../data/batch2Data';
import { CLINIC_CONTACT } from '../data/clinicData';

interface OutstationPatientsPageProps {
  onBookAppointment: (concern?: string) => void;
  onNavigatePage: (pageId: string) => void;
}

export const OutstationPatientsPage: React.FC<OutstationPatientsPageProps> = ({
  onBookAppointment,
  onNavigatePage
}) => {
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);

  const toggleFaq = (idx: number) => {
    setOpenFaqIndex(openFaqIndex === idx ? null : idx);
  };

  const outstationFaqs = [
    {
      q: "Can I complete all my medical scans and consultation in 1 day in Vijayawada?",
      a: "Yes! Our OPD is streamlined for outstation patients. If you arrive early morning, we conduct your consultation, necessary blood assays, and ultrasound follicular tracking in a single day, allowing you to return home that same evening."
    },
    {
      q: "How does the Courier Medicine Support work for patients outside Andhra Pradesh?",
      a: "After your Video Tele-Consultation with Dr. Y.S. Babu, our licensed in-house pharmacy packs sealed genuine allopathic medications with clear daily dosage instructions and dispatches them via express courier (BlueDart/DTDC/SpeedPost) with real-time tracking."
    },
    {
      q: "Are the courier medications authentic and safe in transit?",
      a: "Yes, 100%. All medicines are sourced directly from WHO-GMP certified pharmaceutical manufacturers, sealed in moisture-proof and tamper-evident packaging, and sent with an official clinic invoice."
    },
    {
      q: "What should NRI or overseas patients do?",
      a: "Overseas patients can schedule a Video Tele-Consultation via WhatsApp (+91 70953 46063) considering their local time zone. Medical prescriptions are provided digitally and medications can be shipped to an Indian address or fulfilled through local international pharmacies."
    }
  ];

  const schemaJsonLd = {
    "@context": "https://schema.org",
    "@type": "MedicalWebPage",
    "name": "Outstation Patients & Courier Medicine Support | Dr. Y.S. Babu Clinic",
    "description": "Comprehensive guide for patients travelling to Vijayawada or receiving natural fertility medicine via courier and video tele-consultation across India.",
    "url": "https://drysbabutrustclinic.com/#outstation-patients"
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

        <div className="max-w-7xl mx-auto px-4 sm:px-8 relative z-10 text-center max-w-4xl space-y-6">
          
          <nav className="flex items-center justify-center gap-2 text-xs text-purple-300 mb-4 font-medium">
            <button onClick={() => onNavigatePage('home')} className="hover:text-white transition-colors cursor-pointer">Home</button>
            <span>/</span>
            <span className="text-amber-300 font-semibold">Outstation Patients</span>
          </nav>

          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-purple-900/80 border border-purple-700/60 text-purple-200 text-xs font-bold uppercase tracking-wider">
            <Truck className="w-4 h-4 text-emerald-400" />
            <span>Pan-India Courier & Express Vijayawada OPD</span>
          </div>

          <h1 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-white tracking-tight font-display leading-tight">
            {BATCH2_OUTSTATION.hero.title}
          </h1>

          <p className="text-base sm:text-lg text-purple-100/90 leading-relaxed font-sans max-w-2xl mx-auto">
            {BATCH2_OUTSTATION.hero.subtitle}
          </p>

          {/* Stats Bar */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-4 max-w-3xl mx-auto">
            {BATCH2_OUTSTATION.hero.stats.map((st, i) => (
              <div key={i} className="bg-white/10 backdrop-blur-md rounded-2xl p-3 border border-white/10 text-center">
                <div className="text-xl font-extrabold text-amber-300 font-display">{st.value}</div>
                <div className="text-[11px] font-semibold text-purple-200">{st.label}</div>
              </div>
            ))}
          </div>

          <div className="pt-4 flex flex-wrap items-center justify-center gap-4">
            <button
              onClick={() => onBookAppointment('Video Tele-Consultation Request')}
              className="px-8 py-4 bg-[#582C83] hover:bg-[#6D28D9] text-white rounded-full font-bold text-xs sm:text-sm shadow-xl shadow-purple-950/50 flex items-center gap-2 transition-all cursor-pointer min-h-[48px]"
            >
              <Video className="w-4 h-4 text-amber-300" />
              <span>Book Video Tele-Consultation</span>
            </button>

            <a
              href={`https://wa.me/${CLINIC_CONTACT.whatsappNumber}`}
              target="_blank"
              rel="noopener noreferrer"
              className="px-7 py-4 bg-emerald-600 hover:bg-emerald-700 text-white rounded-full font-bold text-xs sm:text-sm flex items-center gap-2 transition-all cursor-pointer min-h-[48px]"
            >
              <MessageCircle className="w-4 h-4" />
              <span>WhatsApp Courier Team</span>
            </a>
          </div>

        </div>
      </section>

      {/* 2. DUAL PATHWAY CHOICES */}
      <section className="py-16 bg-white border-b border-purple-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-8 space-y-12">
          
          <div className="text-center max-w-2xl mx-auto space-y-2">
            <span className="text-xs font-bold uppercase tracking-wider text-purple-700 bg-purple-50 px-3.5 py-1 rounded-full border border-purple-100">
              Flexible Care Options
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-[#2D2D2D] font-heading">
              Choose the Care Method That Fits You Best
            </h2>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            
            {/* Option A: In-Person Visit */}
            <div className="bg-[#FDFCFB] rounded-3xl p-6 sm:p-8 border border-purple-100 shadow-md space-y-6 flex flex-col justify-between">
              <div className="space-y-4">
                <div className="w-12 h-12 rounded-2xl bg-purple-50 text-[#582C83] flex items-center justify-center">
                  <MapPin className="w-6 h-6" />
                </div>

                <h3 className="text-xl font-extrabold text-[#2D2D2D] font-heading">
                  {BATCH2_OUTSTATION.pathways.inPerson.title}
                </h3>

                <p className="text-xs sm:text-sm text-gray-600 leading-relaxed font-sans">
                  {BATCH2_OUTSTATION.pathways.inPerson.description}
                </p>

                <div className="space-y-2.5 pt-2">
                  {BATCH2_OUTSTATION.pathways.inPerson.highlights.map((h, i) => (
                    <div key={i} className="flex items-start gap-2.5 text-xs text-gray-700">
                      <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                      <span>{h}</span>
                    </div>
                  ))}
                </div>
              </div>

              <button
                onClick={() => onBookAppointment('In-Person Vijayawada OPD Visit')}
                className="w-full py-3.5 bg-[#582C83] hover:bg-[#48236E] text-white rounded-2xl text-xs font-bold transition-all text-center cursor-pointer min-h-[44px]"
              >
                Plan OPD Visit to Vijayawada
              </button>
            </div>

            {/* Option B: Video Tele-Consult & Courier */}
            <div className="bg-[#FDFCFB] rounded-3xl p-6 sm:p-8 border border-purple-100 shadow-md space-y-6 flex flex-col justify-between">
              <div className="space-y-4">
                <div className="w-12 h-12 rounded-2xl bg-emerald-50 text-emerald-700 flex items-center justify-center">
                  <Truck className="w-6 h-6" />
                </div>

                <h3 className="text-xl font-extrabold text-[#2D2D2D] font-heading">
                  {BATCH2_OUTSTATION.pathways.teleConsult.title}
                </h3>

                <p className="text-xs sm:text-sm text-gray-600 leading-relaxed font-sans">
                  {BATCH2_OUTSTATION.pathways.teleConsult.description}
                </p>

                {/* 4 Steps Timeline */}
                <div className="space-y-3 pt-2">
                  {BATCH2_OUTSTATION.pathways.teleConsult.steps.map((st) => (
                    <div key={st.step} className="p-3.5 rounded-2xl bg-white border border-purple-100 space-y-1">
                      <div className="flex items-center gap-2 text-xs font-extrabold text-[#582C83]">
                        <span className="w-5 h-5 rounded-full bg-purple-100 text-[#582C83] flex items-center justify-center text-[11px]">
                          {st.step}
                        </span>
                        <span>{st.title}</span>
                      </div>
                      <p className="text-[11px] text-gray-600 leading-relaxed pl-7">{st.desc}</p>
                    </div>
                  ))}
                </div>
              </div>

              <button
                onClick={() => onBookAppointment('Online Video Tele-Consultation')}
                className="w-full py-3.5 bg-emerald-600 hover:bg-emerald-700 text-white rounded-2xl text-xs font-bold transition-all text-center cursor-pointer min-h-[44px]"
              >
                Book Video Tele-Consultation
              </button>
            </div>

          </div>

        </div>
      </section>

      {/* 3. TRAVEL & NEARBY HOTELS GUIDE */}
      <section className="py-16 bg-[#FDFCFB] border-b border-purple-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-8 space-y-12">
          
          <div className="text-center max-w-2xl mx-auto space-y-2">
            <span className="text-xs font-bold uppercase tracking-wider text-purple-700 bg-purple-50 px-3.5 py-1 rounded-full border border-purple-100">
              Vijayawada Travel & Stay
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-[#2D2D2D] font-heading">
              Connectivity & Partner Hotel Stay Guide
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="p-6 rounded-3xl bg-white border border-purple-100 space-y-2">
              <Train className="w-8 h-8 text-[#582C83]" />
              <h3 className="font-extrabold text-base text-[#2D2D2D] font-heading">By Train</h3>
              <p className="text-xs text-gray-600 leading-relaxed">
                Vijayawada Junction (BZA) is one of India's largest railway hubs. Clinic is just 4 km (10 mins by auto/cab).
              </p>
            </div>

            <div className="p-6 rounded-3xl bg-white border border-purple-100 space-y-2">
              <Bus className="w-8 h-8 text-[#582C83]" />
              <h3 className="font-extrabold text-base text-[#2D2D2D] font-heading">By Bus</h3>
              <p className="text-xs text-gray-600 leading-relaxed">
                Pandit Nehru Bus Station (PNBS) is 5 km away. Frequent city buses and cabs run directly to Prasadampadu.
              </p>
            </div>

            <div className="p-6 rounded-3xl bg-white border border-purple-100 space-y-2">
              <Plane className="w-8 h-8 text-[#582C83]" />
              <h3 className="font-extrabold text-base text-[#2D2D2D] font-heading">By Flight</h3>
              <p className="text-xs text-gray-600 leading-relaxed">
                Vijayawada International Airport (VGA) at Gannavaram is 18 km (30 mins drive via NH-16).
              </p>
            </div>
          </div>

          {/* Nearby Hotels Table */}
          <div className="bg-white rounded-3xl p-6 sm:p-8 border border-purple-100 space-y-4">
            <h3 className="text-lg font-extrabold text-[#2D2D2D] font-heading flex items-center gap-2">
              <Building2 className="w-5 h-5 text-[#582C83]" />
              Recommended Family Stay Options Near Clinic
            </h3>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 pt-2">
              {BATCH2_OUTSTATION.nearbyHotels.map((h, idx) => (
                <div key={idx} className="p-4 rounded-2xl bg-purple-50/50 border border-purple-100 space-y-1">
                  <span className="text-[10px] font-extrabold uppercase text-purple-700 bg-white px-2 py-0.5 rounded-full border border-purple-100">
                    {h.budget}
                  </span>
                  <h4 className="font-extrabold text-xs text-[#2D2D2D] pt-1">{h.name}</h4>
                  <p className="text-[11px] text-gray-500 font-medium">{h.distance} from clinic</p>
                </div>
              ))}
            </div>
          </div>

        </div>
      </section>

      {/* 4. OUTSTATION FAQS */}
      <section className="py-16 bg-white border-b border-purple-50">
        <div className="max-w-4xl mx-auto px-4 sm:px-8 space-y-8">
          <div className="text-center space-y-2">
            <span className="text-xs font-bold uppercase tracking-wider text-purple-700 bg-purple-50 px-3.5 py-1 rounded-full border border-purple-100">
              Outstation FAQ
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-[#2D2D2D] font-heading">
              Frequently Asked Questions for Travel & Courier
            </h2>
          </div>

          <div className="space-y-4">
            {outstationFaqs.map((faq, idx) => (
              <div
                key={idx}
                className="border border-purple-100 rounded-2xl overflow-hidden bg-[#FDFCFB]"
              >
                <button
                  onClick={() => toggleFaq(idx)}
                  className="w-full p-5 text-left font-extrabold text-sm sm:text-base text-[#2D2D2D] flex items-center justify-between gap-4 cursor-pointer hover:bg-purple-50/50 transition-colors min-h-[48px]"
                >
                  <span className="flex items-center gap-2">
                    <HelpCircle className="w-4 h-4 text-[#582C83]" />
                    {faq.q}
                  </span>
                  {openFaqIndex === idx ? <ChevronUp className="w-5 h-5 text-[#582C83]" /> : <ChevronDown className="w-5 h-5 text-gray-400" />}
                </button>

                {openFaqIndex === idx && (
                  <div className="px-5 pb-5 pt-1 text-xs sm:text-sm text-gray-600 leading-relaxed border-t border-purple-100/60 bg-white">
                    {faq.a}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. CTA SECTION */}
      <section className="py-16 bg-[#FAF8FC]">
        <div className="max-w-4xl mx-auto px-4 sm:px-8 text-center space-y-6">
          <h2 className="text-2xl sm:text-3xl font-extrabold text-[#2D2D2D] font-heading">
            Distance is No Barrier to Natural Motherhood
          </h2>
          <p className="text-xs sm:text-sm text-gray-600">
            Schedule your video call with Dr. Y.S. Babu or plan your visit to Vijayawada today.
          </p>
          <button
            onClick={() => onBookAppointment()}
            className="px-8 py-4 bg-[#582C83] hover:bg-[#48236E] text-white rounded-full font-bold text-xs sm:text-sm shadow-xl shadow-purple-200 cursor-pointer min-h-[48px]"
          >
            Book Outstation Appointment
          </button>
        </div>
      </section>

    </div>
  );
};
