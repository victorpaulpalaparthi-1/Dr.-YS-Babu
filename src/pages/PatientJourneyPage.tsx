import React, { useState } from 'react';
import { 
  Calendar, 
  Search, 
  Pill, 
  Activity, 
  Baby, 
  CheckCircle2, 
  FileText, 
  Clock, 
  HeartHandshake, 
  HelpCircle, 
  ChevronDown, 
  ChevronUp, 
  ShieldCheck, 
  Sparkles,
  UserCheck
} from 'lucide-react';
import { STEP_JOURNEY, CLINIC_CONTACT } from '../data/clinicData';

interface PatientJourneyPageProps {
  onBookAppointment: (concern?: string) => void;
  onNavigatePage: (pageId: string) => void;
}

export const PatientJourneyPage: React.FC<PatientJourneyPageProps> = ({
  onBookAppointment,
  onNavigatePage
}) => {
  const [activeStep, setActiveStep] = useState(0);
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);

  const toggleFaq = (idx: number) => {
    setOpenFaqIndex(openFaqIndex === idx ? null : idx);
  };

  const journeyFaqs = [
    {
      q: "Do both husband and wife need to come for the first consultation?",
      a: "Yes, we strongly recommend both partners attend together whenever possible. Infertility is a joint physical and emotional journey, and evaluating both partners simultaneously ensures no time or resources are wasted."
    },
    {
      q: "What medical reports should we bring to our OPD visit?",
      a: "Please bring all prior blood test reports (FSH, LH, AMH, Prolactin, Thyroid), previous pelvic ultrasound scans, HSG (fallopian tubal X-ray) reports, semen analysis reports, and details of any prior treatments or failed IVF cycles."
    },
    {
      q: "How often will we need to visit the clinic during treatment?",
      a: "Typically, local patients visit 2 to 3 times per menstrual cycle for brief follicular tracking scans. For outstation patients, scans can be conducted locally in your hometown and reports shared via WhatsApp with Dr. Y.S. Babu."
    },
    {
      q: "What happens after we get a positive pregnancy test?",
      a: "Dr. Y.S. Babu provides continuous antenatal surveillance, early trimester progesterone support, and routine ultrasound monitoring to safeguard your pregnancy through full term and delivery."
    }
  ];

  const schemaJsonLd = {
    "@context": "https://schema.org",
    "@type": "MedicalWebPage",
    "name": "Natural Fertility Treatment Journey | Dr. Y.S. Babu Vijayawada",
    "description": "Step-by-step clinical pathway of natural pregnancy treatment at Dr. Y.S. Babu Trust Clinic, from consultation to healthy birth.",
    "url": "https://drysbabutrustclinic.com/#patient-journey"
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
            <span className="text-amber-300 font-semibold">Patient Journey</span>
          </nav>

          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-purple-900/80 border border-purple-700/60 text-purple-200 text-xs font-bold uppercase tracking-wider">
            <Sparkles className="w-4 h-4 text-amber-300" />
            <span>5-Step Evidence-Based Clinical Pathway</span>
          </div>

          <h1 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-white tracking-tight font-display leading-tight">
            Your Step-by-Step Natural Pregnancy Journey
          </h1>

          <p className="text-base sm:text-lg text-purple-100/90 leading-relaxed font-sans max-w-2xl mx-auto">
            From your very first compassionate consultation to holding your newborn in your arms—experience transparent, stress-free, non-surgical allopathic care.
          </p>

          <div className="pt-4 flex justify-center gap-4">
            <button
              onClick={() => onBookAppointment('Patient Journey First Step')}
              className="px-8 py-4 bg-[#582C83] hover:bg-[#6D28D9] text-white rounded-full font-bold text-xs sm:text-sm shadow-xl shadow-purple-950/50 cursor-pointer min-h-[48px]"
            >
              Book Step 1 Consultation
            </button>
          </div>

        </div>
      </section>

      {/* 2. INTERACTIVE 5-STEP JOURNEY TIMELINE */}
      <section className="py-16 bg-white border-b border-purple-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-8 space-y-12">
          
          <div className="text-center max-w-2xl mx-auto space-y-2">
            <span className="text-xs font-bold uppercase tracking-wider text-purple-700 bg-purple-50 px-3.5 py-1 rounded-full border border-purple-100">
              The Clinical Roadmap
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-[#2D2D2D] font-heading">
              How Your Treatment Progresses
            </h2>
          </div>

          {/* Stepper Tabs */}
          <div className="grid grid-cols-2 sm:grid-cols-5 gap-3">
            {STEP_JOURNEY.map((step, idx) => (
              <button
                key={idx}
                onClick={() => setActiveStep(idx)}
                className={`p-4 rounded-2xl border text-left transition-all cursor-pointer min-h-[80px] flex flex-col justify-between ${
                  activeStep === idx
                    ? 'bg-[#582C83] text-white border-[#582C83] shadow-lg shadow-purple-200'
                    : 'bg-[#FDFCFB] text-gray-700 border-purple-100 hover:bg-purple-50'
                }`}
              >
                <span className={`text-xs font-extrabold ${activeStep === idx ? 'text-amber-300' : 'text-purple-700'}`}>
                  Step {step.stepNumber}
                </span>
                <span className="text-xs font-bold leading-snug line-clamp-2">
                  {step.title}
                </span>
              </button>
            ))}
          </div>

          {/* Active Step Details Card */}
          <div className="bg-[#FDFCFB] rounded-3xl p-6 sm:p-10 border border-purple-100 shadow-md grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-8 space-y-4">
              <span className="text-xs font-bold text-purple-700 bg-purple-50 px-3 py-1 rounded-full border border-purple-100">
                {STEP_JOURNEY[activeStep].subtitle}
              </span>

              <h3 className="text-2xl font-extrabold text-[#2D2D2D] font-heading">
                Step {STEP_JOURNEY[activeStep].stepNumber}: {STEP_JOURNEY[activeStep].title}
              </h3>

              <p className="text-sm text-gray-700 leading-relaxed font-sans">
                {STEP_JOURNEY[activeStep].description}
              </p>

              <div className="pt-4 flex items-center gap-3">
                <button
                  onClick={() => onBookAppointment(`Consultation for Step ${STEP_JOURNEY[activeStep].stepNumber}`)}
                  className="px-6 py-3 bg-[#582C83] text-white rounded-full text-xs font-bold hover:bg-[#48236E] transition-all cursor-pointer min-h-[44px]"
                >
                  Schedule This Step
                </button>
              </div>
            </div>

            <div className="lg:col-span-4 rounded-2xl bg-purple-50/60 p-6 border border-purple-100 space-y-4 text-center">
              <div className="w-16 h-16 rounded-full bg-[#582C83] text-white flex items-center justify-center mx-auto text-2xl font-extrabold font-display">
                {STEP_JOURNEY[activeStep].stepNumber}
              </div>
              <h4 className="font-extrabold text-sm text-[#2D2D2D] font-heading">
                Key Milestone
              </h4>
              <p className="text-xs text-gray-600 leading-relaxed">
                Every protocol is tailored to individual physiology—never generic or automated.
              </p>
            </div>
          </div>

        </div>
      </section>

      {/* 3. WHAT TO EXPECT AT YOUR FIRST VISIT */}
      <section className="py-16 bg-[#FDFCFB] border-b border-purple-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-8 space-y-12">
          
          <div className="text-center max-w-2xl mx-auto space-y-2">
            <span className="text-xs font-bold uppercase tracking-wider text-purple-700 bg-purple-50 px-3.5 py-1 rounded-full border border-purple-100">
              First OPD Visit Guide
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-[#2D2D2D] font-heading">
              What to Expect at Dr. Y.S. Babu Clinic
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-white rounded-3xl p-6 border border-purple-100 shadow-sm space-y-3">
              <div className="w-12 h-12 rounded-2xl bg-purple-50 text-[#582C83] flex items-center justify-center">
                <FileText className="w-6 h-6" />
              </div>
              <h3 className="font-extrabold text-base text-[#2D2D2D] font-heading">1. Reports Review</h3>
              <p className="text-xs text-gray-600 leading-relaxed">
                Dr. Babu meticulously scrutinizes every past report, previous scans, and medical prescriptions without rushing.
              </p>
            </div>

            <div className="bg-white rounded-3xl p-6 border border-purple-100 shadow-sm space-y-3">
              <div className="w-12 h-12 rounded-2xl bg-purple-50 text-[#582C83] flex items-center justify-center">
                <UserCheck className="w-6 h-6" />
              </div>
              <h3 className="font-extrabold text-base text-[#2D2D2D] font-heading">2. Joint Couple Assessment</h3>
              <p className="text-xs text-gray-600 leading-relaxed">
                Both husband and wife are listened to with warmth and respect, addressing physical factors and emotional stress equally.
              </p>
            </div>

            <div className="bg-white rounded-3xl p-6 border border-purple-100 shadow-sm space-y-3">
              <div className="w-12 h-12 rounded-2xl bg-purple-50 text-[#582C83] flex items-center justify-center">
                <ShieldCheck className="w-6 h-6" />
              </div>
              <h3 className="font-extrabold text-base text-[#2D2D2D] font-heading">3. Honest Medical Plan</h3>
              <p className="text-xs text-gray-600 leading-relaxed">
                You receive a transparent, written medical protocol with zero hidden diagnostic fees or unnecessary procedures.
              </p>
            </div>
          </div>

        </div>
      </section>

      {/* 4. PATIENT JOURNEY FAQS */}
      <section className="py-16 bg-white border-b border-purple-50">
        <div className="max-w-4xl mx-auto px-4 sm:px-8 space-y-8">
          <div className="text-center space-y-2">
            <span className="text-xs font-bold uppercase tracking-wider text-purple-700 bg-purple-50 px-3.5 py-1 rounded-full border border-purple-100">
              Clear Answers
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-[#2D2D2D] font-heading">
              Frequently Asked Questions About the Clinical Journey
            </h2>
          </div>

          <div className="space-y-4">
            {journeyFaqs.map((faq, idx) => (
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
            Begin Step 1 Today
          </h2>
          <p className="text-xs sm:text-sm text-gray-600">
            Book your OPD visit at Vijayawada or schedule a Video Tele-Consultation.
          </p>
          <button
            onClick={() => onBookAppointment()}
            className="px-8 py-4 bg-[#582C83] hover:bg-[#48236E] text-white rounded-full font-bold text-xs sm:text-sm shadow-xl shadow-purple-200 cursor-pointer min-h-[48px]"
          >
            Book Appointment
          </button>
        </div>
      </section>

    </div>
  );
};
