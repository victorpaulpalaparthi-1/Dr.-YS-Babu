import React from 'react';
import { 
  AlertTriangle, 
  ShieldAlert, 
  Stethoscope, 
  FileCheck2, 
  Heart, 
  PhoneCall, 
  ArrowLeft,
  Calendar
} from 'lucide-react';

interface MedicalDisclaimerPageProps {
  onNavigatePage: (pageId: string) => void;
  onBookAppointment: (concern?: string) => void;
}

export const MedicalDisclaimerPage: React.FC<MedicalDisclaimerPageProps> = ({
  onNavigatePage,
  onBookAppointment
}) => {
  const schemaJsonLd = {
    "@context": "https://schema.org",
    "@type": "WebPage",
    "name": "Medical Disclaimer | Dr. Y.S. Babu Trust Clinic",
    "description": "Educational purpose disclaimer and natural medical treatment guidance notice."
  };

  return (
    <div className="min-h-screen bg-[#FAF8FC] text-[#1F192F] font-sans animate-fade-in pb-16">
      
      {/* Schema JSON-LD */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schemaJsonLd) }}
      />

      {/* HERO BANNER */}
      <section className="relative py-14 bg-gradient-to-b from-[#1F192F] via-[#2A223E] to-[#1F192F] text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-8 text-center space-y-4">
          <nav className="flex items-center justify-center gap-2 text-xs text-purple-300 font-medium">
            <button onClick={() => onNavigatePage('home')} className="hover:text-white transition-colors cursor-pointer">Home</button>
            <span>/</span>
            <span className="text-amber-300 font-semibold">Medical Disclaimer</span>
          </nav>

          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-purple-900/80 border border-purple-700/60 text-purple-200 text-xs font-bold uppercase tracking-wider">
            <AlertTriangle className="w-4 h-4 text-amber-300" />
            <span>Educational & Clinical Information Notice</span>
          </div>

          <h1 className="text-2xl sm:text-3xl font-extrabold text-white font-display">
            Medical Disclaimer & Transparency Notice
          </h1>
          <p className="text-xs sm:text-sm text-purple-200">
            Dr. Y.S. Babu Trust Clinic • Vijayawada, Andhra Pradesh
          </p>
        </div>
      </section>

      {/* MAIN DISCLAIMER CONTENT */}
      <main className="max-w-4xl mx-auto px-4 sm:px-8 py-12 space-y-8">
        
        {/* CARD 1: EDUCATIONAL PURPOSE */}
        <div className="bg-white rounded-3xl p-6 sm:p-8 border border-purple-100 shadow-sm space-y-4">
          <div className="w-12 h-12 rounded-2xl bg-purple-50 text-[#582C83] flex items-center justify-center">
            <Stethoscope className="w-6 h-6" />
          </div>

          <h2 className="text-lg font-extrabold text-[#2D2D2D] font-heading">
            1. Website Content is Strictly Educational
          </h2>

          <p className="text-xs sm:text-sm text-gray-600 leading-relaxed font-sans">
            All text, medical articles, blog posts, video explainer transcripts, and case studies published on <span className="font-bold text-[#582C83]">drysbabutrustclinic.com</span> are provided exclusively for general patient education and awareness regarding evidence-based allopathic natural fertility care.
          </p>

          <p className="text-xs sm:text-sm text-gray-600 leading-relaxed font-sans">
            The information contained on this website is <span className="font-bold text-red-700">not a substitute for direct clinical examination</span>, formal ultrasound scanning, or personalized medical diagnosis by Dr. Y.S. Babu or another qualified medical professional.
          </p>
        </div>

        {/* CARD 2: NO GUARANTEED MEDICAL OUTCOMES */}
        <div className="bg-white rounded-3xl p-6 sm:p-8 border border-purple-100 shadow-sm space-y-4">
          <div className="w-12 h-12 rounded-2xl bg-amber-50 text-amber-800 flex items-center justify-center">
            <ShieldAlert className="w-6 h-6" />
          </div>

          <h2 className="text-lg font-extrabold text-[#2D2D2D] font-heading">
            2. Physiological Variability & Individual Results
          </h2>

          <p className="text-xs sm:text-sm text-gray-600 leading-relaxed font-sans">
            Reproductive human physiology is complex and unique to every individual couple. While Dr. Y.S. Babu's medical protocols have enabled over 15,000 natural pregnancies across 30 years of practice, <span className="font-bold">treatment outcomes vary based on female age, underlying uterine health, seminal metrics, and adherence to prescription regimens</span>.
          </p>

          <p className="text-xs sm:text-sm text-gray-600 leading-relaxed font-sans">
            Dr. Y.S. Babu Trust Clinic strictly adheres to ethical medical practice and does not offer false guarantees or artificial success percentages.
          </p>
        </div>

        {/* CARD 3: EMERGENCY NOTICE */}
        <div className="bg-red-50/80 rounded-3xl p-6 sm:p-8 border border-red-200 space-y-4">
          <div className="w-12 h-12 rounded-2xl bg-red-100 text-red-700 flex items-center justify-center">
            <PhoneCall className="w-6 h-6" />
          </div>

          <h2 className="text-lg font-extrabold text-red-950 font-heading">
            3. Non-Emergency Medical Notice
          </h2>

          <p className="text-xs sm:text-sm text-red-900 leading-relaxed font-sans">
            This website and online booking forms are not designed for acute medical emergencies (such as sudden severe ectopic pregnancy pain, heavy hemorrhage, or acute pelvic trauma). If you are experiencing a life-threatening medical emergency, please visit the nearest hospital casualty department or call local emergency services immediately.
          </p>
        </div>

        {/* CTA CARD */}
        <div className="bg-gradient-to-br from-[#1F192F] to-[#3B2859] rounded-3xl p-8 text-white text-center space-y-6 shadow-xl">
          <div className="max-w-md mx-auto space-y-2">
            <h3 className="text-xl font-extrabold text-white font-heading">
              Ready for a Personal In-Person or Video Consultation?
            </h3>
            <p className="text-xs text-purple-200">
              Have your diagnostic reports reviewed directly by Dr. Y.S. Babu for personalized medical guidance.
            </p>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-4">
            <button
              onClick={() => onBookAppointment('Consultation from Disclaimer')}
              className="px-8 py-4 bg-[#582C83] hover:bg-[#6D28D9] text-white rounded-full font-bold text-xs sm:text-sm shadow-xl shadow-purple-950/50 flex items-center gap-2 cursor-pointer transition-all min-h-[48px]"
            >
              <Calendar className="w-4 h-4 text-amber-300" />
              <span>Book Priority Consultation</span>
            </button>

            <button
              onClick={() => onNavigatePage('home')}
              className="px-7 py-4 bg-white/10 hover:bg-white/20 text-white rounded-full font-bold text-xs sm:text-sm flex items-center gap-2 transition-all cursor-pointer border border-white/20 min-h-[48px]"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>Back to Homepage</span>
            </button>
          </div>
        </div>

      </main>

    </div>
  );
};
