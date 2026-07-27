import React from 'react';
import { 
  Award, 
  ShieldCheck, 
  Calendar, 
  CheckCircle2, 
  Users, 
  BookOpen, 
  Heart, 
  Star, 
  ExternalLink,
  ChevronRight
} from 'lucide-react';
import { BATCH2_AWARDS } from '../data/batch2Data';
import { DOCTOR_PROFILE, CLINIC_CONTACT } from '../data/clinicData';

interface AwardsPageProps {
  onBookAppointment: (concern?: string) => void;
  onNavigatePage: (pageId: string) => void;
}

export const AwardsPage: React.FC<AwardsPageProps> = ({
  onBookAppointment,
  onNavigatePage
}) => {
  const schemaJsonLd = {
    "@context": "https://schema.org",
    "@type": "MedicalWebPage",
    "name": "Awards & Recognition | Dr. Y.S. Babu Fertility Specialist Vijayawada",
    "description": "Honors, awards, and professional memberships of Dr. Yakkati Sudhakar Babu recognizing 30+ years of clinical leadership in non-surgical natural fertility care.",
    "url": "https://drysbabutrustclinic.com/#awards-recognition"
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
            <span className="text-amber-300 font-semibold">Awards & Recognition</span>
          </nav>

          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-amber-500/20 border border-amber-400/40 text-amber-300 text-xs font-bold uppercase tracking-wider">
            <Award className="w-4 h-4 text-amber-300" />
            <span>30+ Years Clinical Leadership</span>
          </div>

          <h1 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-white tracking-tight font-display leading-tight">
            {BATCH2_AWARDS.hero.title}
          </h1>

          <p className="text-base sm:text-lg text-purple-100/90 leading-relaxed font-sans max-w-2xl mx-auto">
            {BATCH2_AWARDS.hero.subtitle}
          </p>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-4 max-w-3xl mx-auto">
            {BATCH2_AWARDS.hero.stats.map((st, i) => (
              <div key={i} className="bg-white/10 backdrop-blur-md rounded-2xl p-3 border border-white/10 text-center">
                <div className="text-xl font-extrabold text-amber-300 font-display">{st.value}</div>
                <div className="text-[11px] font-semibold text-purple-200">{st.label}</div>
              </div>
            ))}
          </div>

          <div className="pt-4">
            <button
              onClick={() => onBookAppointment('Awards Page Consultation')}
              className="px-8 py-4 bg-[#582C83] hover:bg-[#6D28D9] text-white rounded-full font-bold text-xs sm:text-sm shadow-xl shadow-purple-950/50 transition-all hover:scale-105 cursor-pointer min-h-[48px]"
            >
              Consult Dr. Y.S. Babu
            </button>
          </div>

        </div>
      </section>

      {/* 2. CHRONOLOGICAL AWARDS TIMELINE & CARDS */}
      <section className="py-16 bg-white border-b border-purple-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-8 space-y-12">
          
          <div className="text-center max-w-2xl mx-auto space-y-2">
            <span className="text-xs font-bold uppercase tracking-wider text-purple-700 bg-purple-50 px-3.5 py-1 rounded-full border border-purple-100">
              Recognitions & Trophies
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-[#2D2D2D] font-heading">
              Honors Conferred on Dr. Yakkati Sudhakar Babu
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {BATCH2_AWARDS.awardsList.map((award, i) => (
              <div
                key={i}
                className="bg-[#FDFCFB] rounded-3xl p-6 sm:p-8 border border-purple-100 shadow-sm hover:shadow-xl transition-all space-y-4 flex flex-col justify-between"
              >
                <div>
                  <div className="h-52 rounded-2xl overflow-hidden mb-5 border border-purple-100 relative">
                    <img
                      src={award.image}
                      alt={award.title}
                      className="w-full h-full object-cover"
                    />
                    <span className="absolute top-3 left-3 text-xs font-extrabold bg-[#582C83] text-white px-3 py-1 rounded-full shadow-md">
                      {award.year}
                    </span>
                    <span className="absolute top-3 right-3 text-xs font-bold bg-amber-400 text-[#1F192F] px-3 py-1 rounded-full shadow-md">
                      {award.badge}
                    </span>
                  </div>

                  <span className="text-xs font-bold text-purple-700 block uppercase tracking-wider">
                    {award.organization}
                  </span>

                  <h3 className="text-lg sm:text-xl font-extrabold text-[#2D2D2D] font-heading mt-1">
                    {award.title}
                  </h3>

                  <p className="text-xs sm:text-sm text-gray-600 leading-relaxed mt-2 font-sans">
                    {award.description}
                  </p>
                </div>

                <div className="pt-4 border-t border-purple-50 flex items-center justify-between text-xs font-bold text-emerald-700">
                  <span className="flex items-center gap-1.5"><ShieldCheck className="w-4 h-4 text-emerald-600" /> Verified Medical Honor</span>
                </div>
              </div>
            ))}
          </div>

        </div>
      </section>

      {/* 3. ACCREDITATIONS & PROFESSIONAL MEMBERSHIPS */}
      <section className="py-16 bg-[#FDFCFB] border-b border-purple-50">
        <div className="max-w-5xl mx-auto px-4 sm:px-8 space-y-10">
          
          <div className="text-center max-w-2xl mx-auto space-y-2">
            <span className="text-xs font-bold uppercase tracking-wider text-purple-700 bg-purple-50 px-3.5 py-1 rounded-full border border-purple-100">
              Professional Affiliations
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-[#2D2D2D] font-heading">
              Medical Bodies & Societies
            </h2>
            <p className="text-xs sm:text-sm text-gray-600">
              Dr. Y.S. Babu is actively affiliated with premier national and regional gynecological associations.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {BATCH2_AWARDS.accreditations.map((acc, idx) => (
              <div
                key={idx}
                className="p-5 rounded-2xl bg-white border border-purple-100 shadow-sm flex items-start gap-4 hover:border-purple-300 transition-colors"
              >
                <div className="w-10 h-10 rounded-xl bg-purple-50 text-[#582C83] flex items-center justify-center shrink-0">
                  <CheckCircle2 className="w-5 h-5" />
                </div>
                <div className="space-y-0.5">
                  <h4 className="font-extrabold text-sm text-[#2D2D2D] font-heading">{acc.name}</h4>
                  <p className="text-xs text-purple-700 font-medium">{acc.role}</p>
                </div>
              </div>
            ))}
          </div>

        </div>
      </section>

      {/* 4. COMMUNITY SERVICE & RURAL CAMPS */}
      <section className="py-16 bg-white border-b border-purple-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-8 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          
          <div className="space-y-6">
            <span className="text-xs font-bold uppercase tracking-wider text-purple-700 bg-purple-50 px-3.5 py-1 rounded-full border border-purple-100">
              Social Service Leadership
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-[#2D2D2D] font-heading leading-snug">
              Serving Underprivileged Families Across AP & Telangana
            </h2>
            <p className="text-xs sm:text-sm text-gray-600 leading-relaxed">
              Dr. Y.S. Babu firmly believes that reproductive healthcare is a basic human dignity. Through the Y.S. Babu Charitable Trust, over 120 free rural fertility camps have been organized in Krishna, Guntur, and West Godavari districts.
            </p>

            <ul className="space-y-3">
              {DOCTOR_PROFILE.communityWork.map((cw, idx) => (
                <li key={idx} className="flex items-start gap-3 text-xs sm:text-sm text-gray-700">
                  <Heart className="w-4 h-4 text-rose-500 shrink-0 mt-0.5" />
                  <span>{cw}</span>
                </li>
              ))}
            </ul>

            <button
              onClick={() => onBookAppointment('Community Camps Enquiries')}
              className="px-6 py-3 bg-[#582C83] text-white rounded-full text-xs font-bold transition-all hover:bg-[#48236E] cursor-pointer min-h-[44px]"
            >
              Learn More About Our Trust Work
            </button>
          </div>

          <div className="rounded-3xl overflow-hidden shadow-xl border border-purple-100 h-80 lg:h-96 relative">
            <img
              src="https://images.unsplash.com/photo-1532938911079-1b06ac7ceec7?auto=format&fit=crop&q=80&w=800"
              alt="Community Healthcare"
              className="w-full h-full object-cover"
            />
          </div>

        </div>
      </section>

      {/* 5. CTA SECTION */}
      <section className="py-16 bg-[#FAF8FC]">
        <div className="max-w-4xl mx-auto px-4 sm:px-8 text-center space-y-6">
          <h2 className="text-2xl sm:text-3xl font-extrabold text-[#2D2D2D] font-heading">
            Experience Award-Winning Natural Care
          </h2>
          <p className="text-xs sm:text-sm text-gray-600">
            Schedule an OPD visit in Vijayawada or book an online video consultation today.
          </p>
          <button
            onClick={() => onBookAppointment()}
            className="px-8 py-4 bg-[#582C83] hover:bg-[#48236E] text-white rounded-full font-bold text-xs sm:text-sm shadow-xl shadow-purple-200 cursor-pointer min-h-[48px]"
          >
            Book Appointment Now
          </button>
        </div>
      </section>

    </div>
  );
};
