import React from 'react';
import { STEP_JOURNEY } from '../data/clinicData';
import { Sparkles, Calendar, ArrowRight, CheckCircle2 } from 'lucide-react';

interface TreatmentJourneyProps {
  onBookAppointment: () => void;
}

export const TreatmentJourney: React.FC<TreatmentJourneyProps> = ({ onBookAppointment }) => {
  return (
    <section id="journey" className="py-16 sm:py-24 bg-[#FAF8FC] relative overflow-hidden">
      
      {/* Decorative Blur Background */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[500px] bg-purple-100/40 rounded-full blur-3xl pointer-events-none -z-10" />

      <div className="max-w-7xl mx-auto px-4 sm:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-purple-50 border border-purple-100 text-[#582C83] text-xs font-bold uppercase tracking-wider">
            <Sparkles className="w-4 h-4 text-[#7C3AED]" />
            <span>Step-by-Step Path To Parenthood</span>
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-[#2D2D2D] tracking-tight font-display">
            The 5-Step Natural <br />
            <span className="text-[#582C83]">Conception Journey</span>
          </h2>
          <p className="text-base sm:text-lg text-gray-600">
            Clear, transparent, and structured medical care every step of the way.
          </p>
        </div>

        {/* Timeline Grid */}
        <div className="relative">
          {/* Connector Line for Desktop */}
          <div className="hidden lg:block absolute top-1/2 left-8 right-8 h-1 bg-gradient-to-r from-purple-200 via-[#7C3AED] to-emerald-400 -translate-y-12 z-0" />

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-6 sm:gap-8 relative z-10">
            {STEP_JOURNEY.map((step, idx) => (
              <div
                key={idx}
                className="bg-white rounded-3xl p-6 border border-purple-100 card-shadow-md hover:card-shadow-lg hover:-translate-y-2 transition-all duration-300 flex flex-col justify-between group relative"
              >
                <div>
                  {/* Step Number Circle */}
                  <div className="w-14 h-14 rounded-2xl bg-[#582C83] text-white font-extrabold text-xl flex items-center justify-center mb-6 shadow-md shadow-purple-200 group-hover:scale-110 transition-transform">
                    {step.stepNumber}
                  </div>

                  {/* Subtitle Badge */}
                  <span className="text-[11px] font-bold tracking-wider uppercase px-2.5 py-1 rounded-full bg-purple-50 text-[#582C83] inline-block mb-3 border border-purple-100">
                    {step.subtitle}
                  </span>

                  {/* Step Title */}
                  <h3 className="text-lg font-extrabold text-[#2D2D2D] font-heading mb-2">
                    {step.title}
                  </h3>

                  {/* Description */}
                  <p className="text-xs text-gray-600 leading-relaxed font-sans">
                    {step.description}
                  </p>
                </div>

                <div className="pt-4 mt-4 border-t border-purple-50 flex items-center text-xs font-semibold text-emerald-700">
                  <CheckCircle2 className="w-3.5 h-3.5 mr-1 text-emerald-600" />
                  <span>Step {idx + 1} of 5</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Bottom CTA Card */}
        <div className="mt-16 bg-white rounded-3xl p-8 sm:p-10 border border-purple-100 card-shadow-lg max-w-4xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-6">
          <div className="space-y-2 text-center sm:text-left">
            <h3 className="text-xl font-extrabold text-[#2D2D2D] font-heading">
              Ready to take Step 1 with Dr. Y.S. Babu?
            </h3>
            <p className="text-sm text-gray-600">
              Schedule your first OPD consultation in Vijayawada or book an Online Video Consultation.
            </p>
          </div>

          <button
            onClick={onBookAppointment}
            className="bg-[#582C83] hover:bg-[#48236E] text-white text-sm font-bold px-8 py-3.5 rounded-full transition-all flex items-center gap-2 min-h-[48px] shadow-lg shadow-purple-200 cursor-pointer flex-shrink-0 hover:scale-105"
          >
            <Calendar className="w-4 h-4" />
            <span>Start Step 1 Now</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>

      </div>
    </section>
  );
};
