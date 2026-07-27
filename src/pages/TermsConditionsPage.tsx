import React, { useState } from 'react';
import { 
  FileCheck2, 
  Building2, 
  Truck, 
  CreditCard, 
  Clock, 
  ArrowUp, 
  ChevronRight,
  ShieldCheck
} from 'lucide-react';

interface TermsConditionsPageProps {
  onNavigatePage: (pageId: string) => void;
}

export const TermsConditionsPage: React.FC<TermsConditionsPageProps> = ({ onNavigatePage }) => {
  const [activeSection, setActiveSection] = useState('opd-terms');

  const scrollToSection = (id: string) => {
    setActiveSection(id);
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const schemaJsonLd = {
    "@context": "https://schema.org",
    "@type": "WebPage",
    "name": "Terms & Conditions | Dr. Y.S. Babu Trust Clinic",
    "description": "General consultation and medical service terms for Vijayawada OPD and courier medicine support."
  };

  return (
    <div className="min-h-screen bg-[#FAF8FC] text-[#1F192F] font-sans animate-fade-in relative pb-16">
      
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
            <span className="text-amber-300 font-semibold">Terms & Conditions</span>
          </nav>

          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-purple-900/80 border border-purple-700/60 text-purple-200 text-xs font-bold uppercase tracking-wider">
            <FileCheck2 className="w-4 h-4 text-emerald-400" />
            <span>Official Clinic Service Terms</span>
          </div>

          <h1 className="text-2xl sm:text-3xl font-extrabold text-white font-display">
            Terms & Conditions of Service
          </h1>
          <p className="text-xs sm:text-sm text-purple-200">
            Last Updated: July 2026 • Dr. Y.S. Babu Trust Clinic
          </p>
        </div>
      </section>

      {/* CONTENT WITH STICKY NAV */}
      <div className="max-w-5xl mx-auto px-4 sm:px-8 py-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          
          {/* STICKY SIDEBAR NAV (4 COLS) */}
          <div className="lg:col-span-4 hidden lg:block">
            <div className="bg-white rounded-3xl p-5 border border-purple-100 shadow-sm sticky top-24 space-y-2 text-xs font-bold">
              <div className="text-[10px] uppercase text-purple-700 tracking-wider p-2">Terms Navigation</div>
              
              <button 
                onClick={() => scrollToSection('opd-terms')}
                className={`w-full text-left p-3 rounded-2xl transition-colors flex items-center justify-between cursor-pointer ${
                  activeSection === 'opd-terms' ? 'bg-[#582C83] text-white' : 'text-gray-700 hover:bg-purple-50'
                }`}
              >
                <span>1. Vijayawada OPD Terms</span>
                <ChevronRight className="w-4 h-4 opacity-70" />
              </button>

              <button 
                onClick={() => scrollToSection('teleconsult-terms')}
                className={`w-full text-left p-3 rounded-2xl transition-colors flex items-center justify-between cursor-pointer ${
                  activeSection === 'teleconsult-terms' ? 'bg-[#582C83] text-white' : 'text-gray-700 hover:bg-purple-50'
                }`}
              >
                <span>2. Video Tele-Consult Rules</span>
                <ChevronRight className="w-4 h-4 opacity-70" />
              </button>

              <button 
                onClick={() => scrollToSection('courier-terms')}
                className={`w-full text-left p-3 rounded-2xl transition-colors flex items-center justify-between cursor-pointer ${
                  activeSection === 'courier-terms' ? 'bg-[#582C83] text-white' : 'text-gray-700 hover:bg-purple-50'
                }`}
              >
                <span>3. Pharmaceutical Courier Policy</span>
                <ChevronRight className="w-4 h-4 opacity-70" />
              </button>

              <button 
                onClick={() => scrollToSection('fee-refunds')}
                className={`w-full text-left p-3 rounded-2xl transition-colors flex items-center justify-between cursor-pointer ${
                  activeSection === 'fee-refunds' ? 'bg-[#582C83] text-white' : 'text-gray-700 hover:bg-purple-50'
                }`}
              >
                <span>4. Fee Payment & Cancellations</span>
                <ChevronRight className="w-4 h-4 opacity-70" />
              </button>
            </div>
          </div>

          {/* TERMS BODY (8 COLS) */}
          <div className="lg:col-span-8 space-y-8">
            
            <div id="opd-terms" className="bg-white rounded-3xl p-6 sm:p-8 border border-purple-100 shadow-sm space-y-4">
              <div className="w-10 h-10 rounded-2xl bg-purple-50 text-[#582C83] flex items-center justify-center">
                <Building2 className="w-5 h-5" />
              </div>
              <h2 className="text-lg font-extrabold text-[#2D2D2D] font-heading">
                1. Vijayawada OPD Consultation Guidelines
              </h2>
              <p className="text-xs text-gray-600 leading-relaxed font-sans">
                Patients visiting our Prasadampadu OPD are requested to bring all previous medical reports. Token numbers are issued on a first-come, first-served basis, though pre-booked online appointments receive priority scheduling.
              </p>
            </div>

            <div id="teleconsult-terms" className="bg-white rounded-3xl p-6 sm:p-8 border border-purple-100 shadow-sm space-y-4">
              <div className="w-10 h-10 rounded-2xl bg-emerald-50 text-emerald-700 flex items-center justify-center">
                <Clock className="w-5 h-5" />
              </div>
              <h2 className="text-lg font-extrabold text-[#2D2D2D] font-heading">
                2. Video Tele-Consultation Regulations
              </h2>
              <p className="text-xs text-gray-600 leading-relaxed font-sans">
                Online video consults serve as a clinical evaluation tool based on patient-provided diagnostic reports. Digital prescriptions are issued by Dr. Y.S. Babu under the Telemedicine Practice Guidelines of India.
              </p>
            </div>

            <div id="courier-terms" className="bg-white rounded-3xl p-6 sm:p-8 border border-purple-100 shadow-sm space-y-4">
              <div className="w-10 h-10 rounded-2xl bg-purple-50 text-[#582C83] flex items-center justify-center">
                <Truck className="w-5 h-5" />
              </div>
              <h2 className="text-lg font-extrabold text-[#2D2D2D] font-heading">
                3. Sealed Pharmaceutical Courier Dispatch Terms
              </h2>
              <p className="text-xs text-gray-600 leading-relaxed font-sans">
                Medications are sourced from our licensed in-house pharmacy, sealed in tamper-proof packages, and dispatched via express logistics partners (BlueDart/DTDC). Tracking details are shared on WhatsApp upon dispatch.
              </p>
            </div>

            <div id="fee-refunds" className="bg-white rounded-3xl p-6 sm:p-8 border border-purple-100 shadow-sm space-y-4">
              <div className="w-10 h-10 rounded-2xl bg-amber-50 text-amber-800 flex items-center justify-center">
                <CreditCard className="w-5 h-5" />
              </div>
              <h2 className="text-lg font-extrabold text-[#2D2D2D] font-heading">
                4. Consultation Fees & Rescheduling Policy
              </h2>
              <p className="text-xs text-gray-600 leading-relaxed font-sans">
                Consultation fees are non-refundable once the clinical consultation has taken place. If an appointment needs to be rescheduled due to emergency, patients can adjust their time slot free of charge by notifying us 4 hours in advance.
              </p>
            </div>

          </div>

        </div>
      </div>

      {/* BACK TO TOP BUTTON */}
      <button
        onClick={scrollToTop}
        className="fixed bottom-24 right-6 p-3 bg-[#582C83] text-white rounded-full shadow-2xl hover:bg-[#48236E] transition-all cursor-pointer z-30 min-w-[44px] min-h-[44px] flex items-center justify-center"
        title="Back to Top"
      >
        <ArrowUp className="w-5 h-5" />
      </button>

    </div>
  );
};
