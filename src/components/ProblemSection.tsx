import React from 'react';
import { HeartHandshake, ShieldCheck, AlertCircle, Sparkles, Check, X, ArrowRight, Heart } from 'lucide-react';

interface ProblemSectionProps {
  onBookAppointment: () => void;
}

export const ProblemSection: React.FC<ProblemSectionProps> = ({ onBookAppointment }) => {
  return (
    <section id="why-choose" className="py-16 sm:py-24 bg-white relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-8">
        
        {/* Section Header - Center aligned badge */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-purple-50 border border-purple-100 text-[#582C83] text-xs font-bold uppercase tracking-wider">
            <HeartHandshake className="w-4 h-4 text-[#7C3AED]" />
            <span>Understanding Your Journey</span>
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-[#2D2D2D] tracking-tight font-display">
            Infertility Is Stressful, But You Are <br />
            <span className="text-[#582C83]">Not Out of Options</span>
          </h2>
          <p className="text-base sm:text-lg text-gray-600 leading-relaxed">
            Many couples feel overwhelmed by pressure, conflicting online advice, and immediate pushes toward heavy, high-cost procedures. There is a gentler, scientifically proven way.
          </p>
        </div>

        {/* Layout: Image Left (Emotional Couple Photography) + Text Right (Empathy & Solution) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Image Left - 5 Columns */}
          <div className="lg:col-span-5 relative">
            <div className="relative rounded-3xl overflow-hidden shadow-2xl border-4 border-purple-50 group">
              <img
                src="/clinic-couple-hope.jpg"
                alt="Supportive Indian couple holding hands - Natural Infertility Solutions Dr. Y.S. Babu Vijayawada"
                className="w-full h-[420px] object-cover group-hover:scale-105 transition-transform duration-700"
                loading="lazy"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#1F192F]/80 via-transparent to-transparent flex items-end p-6">
                <div className="text-white space-y-1">
                  <div className="flex items-center gap-2 text-rose-300 font-bold text-sm">
                    <Heart className="w-4 h-4 fill-current" />
                    <span>Hope Restored Through Science</span>
                  </div>
                  <p className="text-xs text-gray-200">
                    "We were told natural conception was impossible. Dr. Y.S. Babu proved otherwise."
                  </p>
                </div>
              </div>
            </div>

            {/* Decorative Overlay Quote Card */}
            <div className="absolute -bottom-8 -right-4 sm:right-6 bg-white p-5 rounded-2xl shadow-xl border border-purple-100 max-w-xs hidden sm:block">
              <div className="flex items-start gap-3">
                <div className="p-2 rounded-xl bg-purple-100 text-[#6D28D9]">
                  <Sparkles className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="font-bold text-sm text-[#1F192F]">Root Cause Medicine</h4>
                  <p className="text-xs text-gray-600 mt-1">
                    Treating the underlying hormonal & organic cause instead of masking symptoms.
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Text Right - 7 Columns */}
          <div className="lg:col-span-7 space-y-6">
            <div className="space-y-4">
              <h3 className="text-2xl sm:text-3xl font-extrabold text-[#1F192F] font-heading leading-tight">
                Why Natural Pregnancy Should Always Be Your First Medical Choice
              </h3>
              <p className="text-[#4A4458] text-base leading-relaxed">
                When couples encounter difficulty conceiving, they are frequently rushed into aggressive interventions without first fixing basic physiological bottlenecks. At Dr. Y.S. Babu Trust Clinic in Vijayawada, we perform exhaustive, precision diagnostics to identify what is actually preventing natural conception.
              </p>
            </div>

            {/* Empathy Points List */}
            <div className="space-y-4 pt-2">
              <div className="flex items-start gap-3.5 p-4 rounded-2xl bg-[#FDFCFB] border border-purple-100">
                <div className="p-2 rounded-xl bg-purple-100 text-[#582C83] flex-shrink-0 mt-0.5">
                  <AlertCircle className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="font-bold text-base text-[#2D2D2D]">Are You Facing These Infertility Challenges?</h4>
                  <p className="text-sm text-gray-600 mt-1">
                    Irregular periods due to PCOS, fallopian tubal blockage diagnosis, low sperm count or motility, or lingering frustration from previous failed treatments?
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3.5 p-4 rounded-2xl bg-emerald-50/60 border border-emerald-100">
                <div className="p-2 rounded-xl bg-emerald-100 text-emerald-700 flex-shrink-0 mt-0.5">
                  <ShieldCheck className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="font-bold text-base text-[#2D2D2D]">The Evidence-Based Allopathic Pathway</h4>
                  <p className="text-sm text-gray-600 mt-1">
                    Over 80% of fertility roadblocks respond successfully to targeted oral medications, follicular cycle monitoring, and hormone alignment without needing invasive operations or heavy laboratory embryology.
                  </p>
                </div>
              </div>
            </div>

            {/* Micro Comparison Bar */}
            <div className="pt-2 grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="p-4 rounded-2xl border border-gray-200 bg-gray-50/80">
                <div className="text-xs font-bold text-gray-500 uppercase tracking-wider mb-2">
                  Immediate High-Cost Procedure
                </div>
                <ul className="text-xs text-gray-600 space-y-1.5 font-medium">
                  <li className="flex items-center gap-1.5 text-rose-600">
                    <X className="w-3.5 h-3.5" /> High financial & emotional burden
                  </li>
                  <li className="flex items-center gap-1.5">
                    <X className="w-3.5 h-3.5 text-rose-600" /> Bypasses root organic issues
                  </li>
                  <li className="flex items-center gap-1.5">
                    <X className="w-3.5 h-3.5 text-rose-600" /> Heavy hormone injections
                  </li>
                </ul>
              </div>

              <div className="p-4 rounded-2xl border border-purple-200 bg-purple-50/80">
                <div className="text-xs font-bold text-[#582C83] uppercase tracking-wider mb-2">
                  Dr. Y.S. Babu Natural Protocol
                </div>
                <ul className="text-xs text-[#2D2D2D] space-y-1.5 font-medium">
                  <li className="flex items-center gap-1.5 text-emerald-700">
                    <Check className="w-3.5 h-3.5" /> Highly affordable & transparent
                  </li>
                  <li className="flex items-center gap-1.5 text-emerald-700">
                    <Check className="w-3.5 h-3.5" /> Fixes natural bodily functions
                  </li>
                  <li className="flex items-center gap-1.5 text-emerald-700">
                    <Check className="w-3.5 h-3.5" /> Zero-surgery priority
                  </li>
                </ul>
              </div>
            </div>

            {/* CTA Link */}
            <div className="pt-2">
              <button
                onClick={onBookAppointment}
                className="inline-flex items-center gap-2 font-bold text-[#582C83] hover:text-[#48236E] transition-colors text-base group cursor-pointer"
              >
                <span>Consult Dr. Y.S. Babu for a First Opinion</span>
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </button>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
};
