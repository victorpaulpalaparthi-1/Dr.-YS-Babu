import React, { useState } from 'react';
import { 
  ShieldCheck, 
  Lock, 
  FileText, 
  UserCheck, 
  Database, 
  PhoneCall, 
  ArrowUp,
  ChevronRight,
  Info
} from 'lucide-react';

interface LegalPageProps {
  onNavigatePage: (pageId: string) => void;
}

export const PrivacyPolicyPage: React.FC<LegalPageProps> = ({ onNavigatePage }) => {
  const [activeSection, setActiveSection] = useState('data-collection');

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
    "name": "Privacy Policy | Dr. Y.S. Babu Trust Clinic",
    "description": "Patient medical record confidentiality and tele-consultation data protection policy."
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
            <span className="text-amber-300 font-semibold">Privacy Policy</span>
          </nav>

          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-purple-900/80 border border-purple-700/60 text-purple-200 text-xs font-bold uppercase tracking-wider">
            <ShieldCheck className="w-4 h-4 text-emerald-400" />
            <span>Patient Confidentiality Guarantee</span>
          </div>

          <h1 className="text-2xl sm:text-3xl font-extrabold text-white font-display">
            Patient Data Privacy Policy
          </h1>
          <p className="text-xs sm:text-sm text-purple-200">
            Last Updated: July 2026 • Strict Indian Medical Council & IT Act Compliance
          </p>
        </div>
      </section>

      {/* CONTENT WITH STICKY NAV */}
      <div className="max-w-5xl mx-auto px-4 sm:px-8 py-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          
          {/* STICKY SIDEBAR NAV (4 COLS) */}
          <div className="lg:col-span-4 hidden lg:block">
            <div className="bg-white rounded-3xl p-5 border border-purple-100 shadow-sm sticky top-24 space-y-2 text-xs font-bold">
              <div className="text-[10px] uppercase text-purple-700 tracking-wider p-2">Policy Navigation</div>
              
              <button 
                onClick={() => scrollToSection('data-collection')}
                className={`w-full text-left p-3 rounded-2xl transition-colors flex items-center justify-between cursor-pointer ${
                  activeSection === 'data-collection' ? 'bg-[#582C83] text-white' : 'text-gray-700 hover:bg-purple-50'
                }`}
              >
                <span>1. Medical Data Collection</span>
                <ChevronRight className="w-4 h-4 opacity-70" />
              </button>

              <button 
                onClick={() => scrollToSection('teleconsult-privacy')}
                className={`w-full text-left p-3 rounded-2xl transition-colors flex items-center justify-between cursor-pointer ${
                  activeSection === 'teleconsult-privacy' ? 'bg-[#582C83] text-white' : 'text-gray-700 hover:bg-purple-50'
                }`}
              >
                <span>2. Tele-Consultation Privacy</span>
                <ChevronRight className="w-4 h-4 opacity-70" />
              </button>

              <button 
                onClick={() => scrollToSection('record-security')}
                className={`w-full text-left p-3 rounded-2xl transition-colors flex items-center justify-between cursor-pointer ${
                  activeSection === 'record-security' ? 'bg-[#582C83] text-white' : 'text-gray-700 hover:bg-purple-50'
                }`}
              >
                <span>3. Report & Scan Storage</span>
                <ChevronRight className="w-4 h-4 opacity-70" />
              </button>

              <button 
                onClick={() => scrollToSection('third-parties')}
                className={`w-full text-left p-3 rounded-2xl transition-colors flex items-center justify-between cursor-pointer ${
                  activeSection === 'third-parties' ? 'bg-[#582C83] text-white' : 'text-gray-700 hover:bg-purple-50'
                }`}
              >
                <span>4. No Third-Party Sales</span>
                <ChevronRight className="w-4 h-4 opacity-70" />
              </button>

              <button 
                onClick={() => scrollToSection('patient-rights')}
                className={`w-full text-left p-3 rounded-2xl transition-colors flex items-center justify-between cursor-pointer ${
                  activeSection === 'patient-rights' ? 'bg-[#582C83] text-white' : 'text-gray-700 hover:bg-purple-50'
                }`}
              >
                <span>5. Patient Rights & Controls</span>
                <ChevronRight className="w-4 h-4 opacity-70" />
              </button>
            </div>
          </div>

          {/* POLICY BODY (8 COLS) */}
          <div className="lg:col-span-8 space-y-8">
            
            <div id="data-collection" className="bg-white rounded-3xl p-6 sm:p-8 border border-purple-100 shadow-sm space-y-4">
              <div className="w-10 h-10 rounded-2xl bg-purple-50 text-[#582C83] flex items-center justify-center">
                <FileText className="w-5 h-5" />
              </div>
              <h2 className="text-lg font-extrabold text-[#2D2D2D] font-heading">
                1. Collection of Medical & Personal Information
              </h2>
              <p className="text-xs text-gray-600 leading-relaxed font-sans">
                Dr. Y.S. Babu Trust Clinic collects personal health parameters (including medical histories, diagnostic ultrasound scans, hormone blood tests, semen analysis reports, and contact credentials) solely for the purpose of formulating accurate allopathic natural fertility treatments.
              </p>
            </div>

            <div id="teleconsult-privacy" className="bg-white rounded-3xl p-6 sm:p-8 border border-purple-100 shadow-sm space-y-4">
              <div className="w-10 h-10 rounded-2xl bg-emerald-50 text-emerald-700 flex items-center justify-center">
                <Lock className="w-5 h-5" />
              </div>
              <h2 className="text-lg font-extrabold text-[#2D2D2D] font-heading">
                2. Video Tele-Consultation & WhatsApp Privacy
              </h2>
              <p className="text-xs text-gray-600 leading-relaxed font-sans">
                All video tele-consultations conducted via encrypted channels and reports transmitted over WhatsApp (+91 70953 46063) are strictly accessible only by Dr. Y.S. Babu and authorized senior medical staff. Video sessions are never recorded or stored on public servers.
              </p>
            </div>

            <div id="record-security" className="bg-white rounded-3xl p-6 sm:p-8 border border-purple-100 shadow-sm space-y-4">
              <div className="w-10 h-10 rounded-2xl bg-purple-50 text-[#582C83] flex items-center justify-center">
                <Database className="w-5 h-5" />
              </div>
              <h2 className="text-lg font-extrabold text-[#2D2D2D] font-heading">
                3. Secure Medical Record Storage
              </h2>
              <p className="text-xs text-gray-600 leading-relaxed font-sans">
                Physical medical files at our Vijayawada OPD and digital electronic health records (EHR) are secured behind multi-factor authentication systems adhering strictly to the Information Technology Act, 2000 and Telemedicine Practice Guidelines of India.
              </p>
            </div>

            <div id="third-parties" className="bg-white rounded-3xl p-6 sm:p-8 border border-purple-100 shadow-sm space-y-4">
              <div className="w-10 h-10 rounded-2xl bg-amber-50 text-amber-800 flex items-center justify-center">
                <UserCheck className="w-5 h-5" />
              </div>
              <h2 className="text-lg font-extrabold text-[#2D2D2D] font-heading">
                4. Zero Commercial Data Sharing or Sales
              </h2>
              <p className="text-xs text-gray-600 leading-relaxed font-sans">
                We maintain an absolute zero-tolerance policy against selling, renting, or sharing patient contact details or medical diagnoses with third-party pharmaceutical advertisers, insurance aggregators, or marketing firms.
              </p>
            </div>

            <div id="patient-rights" className="bg-white rounded-3xl p-6 sm:p-8 border border-purple-100 shadow-sm space-y-4">
              <div className="w-10 h-10 rounded-2xl bg-purple-50 text-[#582C83] flex items-center justify-center">
                <PhoneCall className="w-5 h-5" />
              </div>
              <h2 className="text-lg font-extrabold text-[#2D2D2D] font-heading">
                5. Patient Data Access & Deletion Rights
              </h2>
              <p className="text-xs text-gray-600 leading-relaxed font-sans">
                Patients retain full rights to request copies of their clinic consultation histories or request complete deletion of digital records upon treatment conclusion by writing to <span className="font-bold text-[#582C83]">drysbabutrustclinic@gmail.com</span>.
              </p>
            </div>

          </div>

        </div>
      </div>

      {/* BACK TO TOP FLOATING BUTTON */}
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
