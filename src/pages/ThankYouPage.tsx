import React from 'react';
import { 
  CheckCircle2, 
  MessageCircle, 
  MapPin, 
  Phone, 
  BookOpen, 
  Home, 
  Sparkles, 
  Clock, 
  Share2, 
  ShieldCheck,
  Calendar,
  Heart
} from 'lucide-react';
import { CLINIC_CONTACT } from '../data/clinicData';

interface ThankYouPageProps {
  onNavigatePage: (pageId: string) => void;
}

export const ThankYouPage: React.FC<ThankYouPageProps> = ({ onNavigatePage }) => {
  const schemaJsonLd = {
    "@context": "https://schema.org",
    "@type": "WebPage",
    "name": "Thank You | Dr. Y.S. Babu Trust Clinic",
    "description": "Your appointment request has been successfully transmitted."
  };

  return (
    <div className="min-h-screen bg-[#FAF8FC] text-[#1F192F] font-sans animate-fade-in flex flex-col justify-between">
      
      {/* Schema JSON-LD */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schemaJsonLd) }}
      />

      <div className="py-16 sm:py-24 max-w-4xl mx-auto px-4 sm:px-8 text-center space-y-10 my-auto">
        
        {/* SUCCESS ICON DECORATION */}
        <div className="relative inline-block">
          <div className="w-24 h-24 sm:w-28 sm:h-28 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center mx-auto shadow-2xl border-4 border-white animate-bounce">
            <CheckCircle2 className="w-14 h-14 sm:w-16 sm:h-16" />
          </div>
          <div className="absolute -top-2 -right-2 bg-amber-400 text-[#1F192F] p-2 rounded-full shadow-lg">
            <Sparkles className="w-5 h-5 fill-current" />
          </div>
        </div>

        {/* CONFIRMATION HEADLINE */}
        <div className="space-y-3 max-w-2xl mx-auto">
          <span className="text-xs font-bold uppercase tracking-wider text-emerald-800 bg-emerald-50 px-4 py-1.5 rounded-full border border-emerald-200">
            Enquiry Received
          </span>

          <h1 className="text-3xl sm:text-4xl font-extrabold text-[#2D2D2D] font-heading leading-tight">
            Thank You for Reaching Out to Dr. Y.S. Babu Trust Clinic
          </h1>

          <p className="text-sm sm:text-base text-gray-600 leading-relaxed font-sans">
            Your consultation request has been securely dispatched to our senior clinic manager. We look forward to supporting your natural fertility journey.
          </p>
        </div>

        {/* WHAT HAPPENS NEXT (4-STEP HORIZONTAL CARD) */}
        <div className="bg-white rounded-3xl p-6 sm:p-8 border border-purple-100 shadow-lg text-left space-y-6">
          <h2 className="text-lg font-extrabold text-[#2D2D2D] font-heading flex items-center gap-2">
            <Clock className="w-5 h-5 text-[#582C83]" />
            <span>What Happens Next? (Next Steps)</span>
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div className="p-4 rounded-2xl bg-purple-50/60 border border-purple-100 space-y-1.5">
              <span className="text-xs font-black text-[#582C83]">STEP 01</span>
              <h3 className="text-xs font-bold text-[#2D2D2D]">Callback Within 30 Mins</h3>
              <p className="text-[11px] text-gray-600 leading-relaxed">
                Our care coordinator will call your phone number to verify token slot & appointment time.
              </p>
            </div>

            <div className="p-4 rounded-2xl bg-purple-50/60 border border-purple-100 space-y-1.5">
              <span className="text-xs font-black text-[#582C83]">STEP 02</span>
              <h3 className="text-xs font-bold text-[#2D2D2D]">Gather Diagnostic Reports</h3>
              <p className="text-[11px] text-gray-600 leading-relaxed">
                Keep your past HSG scans, semen analysis, and hormone blood tests organized.
              </p>
            </div>

            <div className="p-4 rounded-2xl bg-purple-50/60 border border-purple-100 space-y-1.5">
              <span className="text-xs font-black text-[#582C83]">STEP 03</span>
              <h3 className="text-xs font-bold text-[#2D2D2D]">Consultation & Prescription</h3>
              <p className="text-[11px] text-gray-600 leading-relaxed">
                Meet Dr. Y.S. Babu in Vijayawada or connect via high-definition video call.
              </p>
            </div>
          </div>
        </div>

        {/* ACTION BUTTONS */}
        <div className="flex flex-wrap items-center justify-center gap-4 pt-2">
          <a
            href={`https://wa.me/${CLINIC_CONTACT.whatsappNumber}`}
            target="_blank"
            rel="noopener noreferrer"
            className="px-7 py-4 bg-emerald-600 hover:bg-emerald-700 text-white rounded-full font-bold text-xs sm:text-sm flex items-center gap-2 transition-all cursor-pointer shadow-lg shadow-emerald-200 min-h-[48px]"
          >
            <MessageCircle className="w-4 h-4" />
            <span>WhatsApp Care Coordinator</span>
          </a>

          <a
            href={CLINIC_CONTACT.googleMapsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="px-7 py-4 bg-[#582C83] hover:bg-[#48236E] text-white rounded-full font-bold text-xs sm:text-sm flex items-center gap-2 transition-all cursor-pointer shadow-lg shadow-purple-200 min-h-[48px]"
          >
            <MapPin className="w-4 h-4 text-amber-300" />
            <span>Get Directions to Clinic</span>
          </a>

          <button
            onClick={() => onNavigatePage('home')}
            className="px-7 py-4 bg-purple-50 hover:bg-purple-100 text-[#582C83] rounded-full font-bold text-xs sm:text-sm flex items-center gap-2 transition-all cursor-pointer border border-purple-200 min-h-[48px]"
          >
            <Home className="w-4 h-4" />
            <span>Return to Homepage</span>
          </button>
        </div>

        {/* HELPFUL RESOURCES SUGGESTIONS */}
        <div className="pt-6 border-t border-purple-100 space-y-3 max-w-xl mx-auto">
          <div className="text-xs font-bold text-gray-500">Explore Helpful Resources While You Wait:</div>
          <div className="flex flex-wrap justify-center gap-3 text-xs font-bold">
            <a 
              href="https://www.youtube.com/@yakkatihub"
              target="_blank"
              rel="noopener noreferrer" 
              className="text-[#582C83] hover:underline flex items-center gap-1"
            >
              <span>Watch YouTube Channel</span>
            </a>
            <span>•</span>
            <button 
              onClick={() => onNavigatePage('success-stories')} 
              className="text-[#582C83] hover:underline"
            >
              Patient Success Stories
            </button>
            <span>•</span>
            <button 
              onClick={() => onNavigatePage('faqs-page')} 
              className="text-[#582C83] hover:underline"
            >
              Frequently Asked Questions
            </button>
          </div>
        </div>

      </div>

    </div>
  );
};
