import React, { useState } from 'react';
import { TREATMENTS, CLINIC_CONTACT } from '../data/clinicData';
import { Treatment } from '../types';
import { Activity, ShieldCheck, Zap, FileSpreadsheet, HeartPulse, RefreshCw, Sparkles, Baby, ArrowRight, CheckCircle2, Stethoscope, Filter } from 'lucide-react';

interface TreatmentsSectionProps {
  onSelectTreatment: (treatment: Treatment) => void;
  onBookAppointment: () => void;
  onNavigatePage?: (pageId: string) => void;
}

export const TreatmentsSection: React.FC<TreatmentsSectionProps> = ({ onSelectTreatment, onBookAppointment, onNavigatePage }) => {
  const [activeCategory, setActiveCategory] = useState<'all' | 'female' | 'male' | 'advanced'>('all');

  const filteredTreatments = activeCategory === 'all'
    ? TREATMENTS
    : TREATMENTS.filter(t => t.category === activeCategory);

  const getIcon = (iconName: string) => {
    switch (iconName) {
      case 'Activity': return <Activity className="w-6 h-6" />;
      case 'ShieldCheck': return <ShieldCheck className="w-6 h-6" />;
      case 'Zap': return <Zap className="w-6 h-6" />;
      case 'FileSpreadsheet': return <FileSpreadsheet className="w-6 h-6" />;
      case 'HeartPulse': return <HeartPulse className="w-6 h-6" />;
      case 'RefreshCw': return <RefreshCw className="w-6 h-6" />;
      case 'Sparkles': return <Sparkles className="w-6 h-6" />;
      case 'Baby': return <Baby className="w-6 h-6" />;
      default: return <Stethoscope className="w-6 h-6" />;
    }
  };

  return (
    <section id="treatments" className="py-16 sm:py-24 bg-white relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12 space-y-4">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-purple-50 border border-purple-100 text-[#582C83] text-xs font-bold uppercase tracking-wider">
            <Stethoscope className="w-4 h-4 text-[#7C3AED]" />
            <span>Specialized Clinical Programs</span>
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-[#2D2D2D] tracking-tight font-display">
            Evidence-Based Treatments for <br />
            <span className="text-[#582C83]">Female & Male Fertility</span>
          </h2>
          <p className="text-base sm:text-lg text-gray-600">
            Targeted medical protocols designed to correct underlying physiological issues without surgery or IVF whenever medically feasible.
          </p>
        </div>

        {/* Filter Tabs */}
        <div className="flex flex-wrap items-center justify-center gap-2 sm:gap-3 mb-12">
          {[
            { id: 'all', label: 'All Specializations' },
            { id: 'female', label: 'Female Fertility Care' },
            { id: 'male', label: 'Male Fertility Care' },
            { id: 'advanced', label: 'Specialized Protocols' },
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveCategory(tab.id as any)}
              className={`px-5 py-2.5 rounded-full text-xs sm:text-sm font-bold transition-all min-h-[48px] cursor-pointer ${
                activeCategory === tab.id
                  ? 'bg-[#582C83] text-white shadow-md shadow-purple-200'
                  : 'bg-purple-50 hover:bg-purple-100 text-gray-700'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* Treatment Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredTreatments.map((item) => (
            <div
              key={item.id}
              className="bg-[#FAF8FC] rounded-3xl overflow-hidden border border-purple-100 card-shadow-md hover:card-shadow-lg transition-all duration-300 flex flex-col justify-between group hover:-translate-y-1"
            >
              <div>
                {/* Image & Badge Overlay */}
                <div className="relative h-48 overflow-hidden">
                  <img
                    src={item.image}
                    alt={item.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#1F192F]/60 via-transparent to-transparent" />
                  
                  {item.badge && (
                    <span className="absolute top-4 right-4 bg-white/95 backdrop-blur-md text-[#6D28D9] font-extrabold text-[11px] px-3 py-1 rounded-full shadow-md">
                      {item.badge}
                    </span>
                  )}

                  <div className="absolute bottom-3 left-4 right-4 flex items-center gap-2 text-white">
                    <div className="p-2 rounded-xl bg-white/20 backdrop-blur-md text-white">
                      {getIcon(item.iconName)}
                    </div>
                    <span className="text-xs font-bold uppercase tracking-wider text-purple-200">
                      {item.category === 'female' ? 'Female Care' : item.category === 'male' ? 'Male Care' : 'Specialized'}
                    </span>
                  </div>
                </div>

                {/* Card Content */}
                <div className="p-6 space-y-4">
                  <h3 className="text-xl font-extrabold text-[#2D2D2D] font-heading group-hover:text-[#582C83] transition-colors">
                    {item.title}
                  </h3>

                  <p className="text-sm text-gray-600 leading-relaxed">
                    {item.shortDesc}
                  </p>

                  {/* Key Medical Facts */}
                  <div className="space-y-2 pt-2 border-t border-purple-100/80">
                    {item.keyFacts.map((fact, idx) => (
                      <div key={idx} className="flex items-start gap-2 text-xs font-medium text-[#2D2D2D]">
                        <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 flex-shrink-0 mt-0.5" />
                        <span>{fact}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Bottom Action Section */}
              <div className="p-6 pt-0 space-y-3">
                <div className="flex items-center justify-between pt-3 border-t border-purple-100/80">
                  <span className="text-xs font-extrabold text-emerald-700 bg-emerald-50 px-3 py-1 rounded-full border border-emerald-100">
                    {item.successRate}
                  </span>

                  {onNavigatePage && (
                    <button
                      onClick={() => {
                        onNavigatePage(item.id);
                        window.scrollTo({ top: 0, behavior: 'smooth' });
                      }}
                      className="inline-flex items-center gap-1 text-xs font-bold text-[#582C83] hover:underline cursor-pointer"
                    >
                      <span>Read Page</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                  )}
                </div>

                <button
                  onClick={() => {
                    onSelectTreatment(item);
                    onBookAppointment();
                  }}
                  className="w-full py-2.5 rounded-xl bg-purple-50 hover:bg-[#582C83] text-[#582C83] hover:text-white text-xs font-bold transition-all text-center cursor-pointer min-h-[44px]"
                >
                  Book OPD Consultation
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Section Bottom CTA Banner */}
        <div className="mt-16 text-center bg-purple-50 p-8 rounded-3xl border border-purple-100 space-y-4">
          <h3 className="text-xl sm:text-2xl font-bold text-[#2D2D2D] font-heading">
            Not sure which treatment protocol fits your medical condition?
          </h3>
          <p className="text-sm text-gray-600 max-w-2xl mx-auto">
            Book a consultation with Dr. Y.S. Babu. Bring your prior scan and blood reports for an expert opinion.
          </p>
          <div className="pt-2">
            <button
              onClick={onBookAppointment}
              className="bg-[#582C83] hover:bg-[#48236E] text-white text-sm font-bold px-8 py-3.5 rounded-full shadow-md shadow-purple-200 cursor-pointer hover:scale-105 transition-all"
            >
              Book OPD Diagnostic Consultation
            </button>
          </div>
        </div>

      </div>
    </section>
  );
};
