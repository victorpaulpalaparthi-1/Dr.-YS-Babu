import React, { useState } from 'react';
import { 
  Home, 
  Search, 
  Calendar, 
  HelpCircle, 
  ArrowLeft, 
  Sparkles, 
  MapPin, 
  Phone,
  FileText
} from 'lucide-react';

interface NotFoundPageProps {
  onNavigatePage: (pageId: string) => void;
  onBookAppointment: (concern?: string) => void;
}

export const NotFoundPage: React.FC<NotFoundPageProps> = ({
  onNavigatePage,
  onBookAppointment
}) => {
  const [searchQuery, setSearchQuery] = useState('');

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      onNavigatePage('treatments-overview');
    }
  };

  const schemaJsonLd = {
    "@context": "https://schema.org",
    "@type": "WebPage",
    "name": "404 Page Not Found | Dr. Y.S. Babu Clinic",
    "description": "The page you are looking for might have been moved or updated."
  };

  return (
    <div className="min-h-screen bg-[#FAF8FC] text-[#1F192F] font-sans animate-fade-in flex flex-col justify-center py-16">
      
      {/* Schema JSON-LD */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schemaJsonLd) }}
      />

      <div className="max-w-3xl mx-auto px-4 sm:px-8 text-center space-y-8 my-auto">
        
        {/* 404 GRAPHIC / BADGE */}
        <div className="space-y-2">
          <div className="text-7xl sm:text-8xl font-black text-[#582C83]/20 font-display tracking-widest">
            404
          </div>
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-purple-100 text-[#582C83] text-xs font-bold uppercase tracking-wider">
            <HelpCircle className="w-4 h-4" />
            <span>Page Not Found</span>
          </div>
        </div>

        {/* EMPATHETIC MESSAGE */}
        <div className="space-y-3 max-w-xl mx-auto">
          <h1 className="text-2xl sm:text-3xl font-extrabold text-[#2D2D2D] font-heading">
            Oops! The Page You Are Looking For Seems to Have Moved
          </h1>
          <p className="text-xs sm:text-sm text-gray-600 leading-relaxed font-sans">
            Don't worry, all our natural fertility guides, appointment booking portals, and clinic contacts are easily accessible below.
          </p>
        </div>

        {/* SEARCH BOX */}
        <form onSubmit={handleSearch} className="max-w-md mx-auto relative">
          <input
            type="text"
            placeholder="Search e.g. PCOS, Tubal Block, Doctor Profile..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-10 pr-24 py-3.5 rounded-2xl bg-white border border-purple-200 text-xs font-medium focus:outline-none focus:ring-2 focus:ring-[#582C83] shadow-md min-h-[48px]"
          />
          <button
            type="submit"
            className="absolute right-2 top-2 px-4 py-2 bg-[#582C83] hover:bg-[#48236E] text-white rounded-xl text-xs font-bold cursor-pointer transition-colors"
          >
            Search
          </button>
          <Search className="w-4 h-4 text-gray-400 absolute left-3.5 top-4 pointer-events-none" />
        </form>

        {/* POPULAR QUICK LINKS */}
        <div className="bg-white rounded-3xl p-6 border border-purple-100 shadow-sm space-y-4 max-w-xl mx-auto">
          <div className="text-xs font-bold uppercase tracking-wider text-purple-700">
            Popular Clinic Destinations
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 gap-2 text-xs font-bold">
            <button 
              onClick={() => onNavigatePage('home')}
              className="p-3 rounded-2xl bg-purple-50 hover:bg-purple-100 text-[#582C83] transition-colors cursor-pointer text-left"
            >
              • Homepage
            </button>

            <button 
              onClick={() => onNavigatePage('treatments-overview')}
              className="p-3 rounded-2xl bg-purple-50 hover:bg-purple-100 text-[#582C83] transition-colors cursor-pointer text-left"
            >
              • Treatments
            </button>

            <button 
              onClick={() => onNavigatePage('success-stories')}
              className="p-3 rounded-2xl bg-purple-50 hover:bg-purple-100 text-[#582C83] transition-colors cursor-pointer text-left"
            >
              • Success Stories
            </button>

            <button 
              onClick={() => onNavigatePage('outstation-patients')}
              className="p-3 rounded-2xl bg-purple-50 hover:bg-purple-100 text-[#582C83] transition-colors cursor-pointer text-left"
            >
              • Outstation Patients
            </button>

            <button 
              onClick={() => onNavigatePage('faqs-page')}
              className="p-3 rounded-2xl bg-purple-50 hover:bg-purple-100 text-[#582C83] transition-colors cursor-pointer text-left"
            >
              • Patient FAQs
            </button>

            <button 
              onClick={() => onNavigatePage('contact-us')}
              className="p-3 rounded-2xl bg-purple-50 hover:bg-purple-100 text-[#582C83] transition-colors cursor-pointer text-left"
            >
              • Contact Us
            </button>
          </div>
        </div>

        {/* PRIMARY CTA BUTTONS */}
        <div className="flex flex-wrap items-center justify-center gap-4 pt-2">
          <button
            onClick={() => onNavigatePage('home')}
            className="px-8 py-4 bg-purple-50 hover:bg-purple-100 text-[#582C83] rounded-full font-bold text-xs sm:text-sm border border-purple-200 transition-all cursor-pointer flex items-center gap-2 min-h-[48px]"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Return to Homepage</span>
          </button>

          <button
            onClick={() => onBookAppointment()}
            className="px-8 py-4 bg-[#582C83] hover:bg-[#48236E] text-white rounded-full font-bold text-xs sm:text-sm shadow-xl shadow-purple-200 transition-all cursor-pointer flex items-center gap-2 min-h-[48px]"
          >
            <Calendar className="w-4 h-4 text-amber-300" />
            <span>Book Appointment</span>
          </button>
        </div>

      </div>

    </div>
  );
};
