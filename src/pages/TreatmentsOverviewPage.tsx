import React, { useState } from 'react';
import { 
  Sparkles, 
  ArrowRight, 
  Calendar, 
  MessageCircle, 
  HelpCircle, 
  ChevronDown, 
  ChevronUp, 
  Activity, 
  ShieldCheck, 
  Zap, 
  FileSpreadsheet, 
  HeartPulse, 
  RefreshCw, 
  Baby, 
  CheckCircle2,
  Stethoscope,
  BookOpen
} from 'lucide-react';
import { TREATMENT_DETAILS_DATA } from '../data/treatmentDetailsData';
import { CLINIC_CONTACT, FAQS, STEP_JOURNEY } from '../data/clinicData';

interface TreatmentsOverviewPageProps {
  onBookAppointment: (concern?: string) => void;
  onNavigatePage: (pageId: string) => void;
}

export const TreatmentsOverviewPage: React.FC<TreatmentsOverviewPageProps> = ({
  onBookAppointment,
  onNavigatePage
}) => {
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);

  const toggleFaq = (idx: number) => {
    setOpenFaqIndex(openFaqIndex === idx ? null : idx);
  };

  const schemaJsonLd = {
    "@context": "https://schema.org",
    "@type": "MedicalWebPage",
    "name": "Non-Surgical Fertility Treatments Overview | Dr. Y.S. Babu Vijayawada",
    "description": "Comprehensive catalogue of non-surgical allopathic fertility services in Vijayawada by Dr. Y.S. Babu. Specializing in PCOS, tubal block, male factor infertility & IVF failure recovery.",
    "url": "https://drysbabutrustclinic.com/#treatments-overview"
  };

  const treatmentCards = [
    {
      slug: 'female-infertility',
      icon: Activity,
      badge: 'Gynecological Care',
      tagColor: 'bg-rose-50 text-rose-700 border-rose-100'
    },
    {
      slug: 'male-infertility',
      icon: Zap,
      badge: 'Andrology Care',
      tagColor: 'bg-blue-50 text-blue-700 border-blue-100'
    },
    {
      slug: 'pcos',
      icon: RefreshCw,
      badge: 'Metabolic Reversal',
      tagColor: 'bg-purple-50 text-[#582C83] border-purple-100'
    },
    {
      slug: 'tubal-block',
      icon: ShieldCheck,
      badge: 'Non-Surgical Tubal',
      tagColor: 'bg-emerald-50 text-emerald-800 border-emerald-100'
    },
    {
      slug: 'azoospermia',
      icon: FileSpreadsheet,
      badge: 'Zero Count Care',
      tagColor: 'bg-indigo-50 text-indigo-700 border-indigo-100'
    },
    {
      slug: 'varicocele',
      icon: HeartPulse,
      badge: 'Thermal Care',
      tagColor: 'bg-amber-50 text-amber-800 border-amber-200'
    },
    {
      slug: 'repeated-ivf-failure',
      icon: RefreshCw,
      badge: 'ART Recovery',
      tagColor: 'bg-purple-50 text-purple-700 border-purple-100'
    },
    {
      slug: 'pregnancy-care',
      icon: Baby,
      badge: 'Maternal-Fetal Care',
      tagColor: 'bg-rose-50 text-rose-800 border-rose-200'
    }
  ];

  return (
    <div className="min-h-screen bg-[#FAF8FC] text-[#1F192F] font-sans animate-fade-in">
      
      {/* Schema Markup */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schemaJsonLd) }}
      />

      {/* Hero Banner */}
      <section className="relative py-16 sm:py-20 lg:py-24 bg-gradient-to-b from-[#1F192F] via-[#2A223E] to-[#1F192F] text-white overflow-hidden">
        <div className="absolute top-0 right-0 w-96 h-96 bg-[#582C83]/30 rounded-full blur-3xl pointer-events-none" />
        
        <div className="max-w-7xl mx-auto px-4 sm:px-8 relative z-10 text-center max-w-4xl space-y-6">
          <nav className="flex items-center justify-center gap-2 text-xs text-purple-300 mb-4 font-medium">
            <button onClick={() => onNavigatePage('home')} className="hover:text-white transition-colors cursor-pointer">Home</button>
            <span>/</span>
            <span className="text-amber-300 font-semibold">Treatments Overview</span>
          </nav>

          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-purple-900/80 border border-purple-700/60 text-purple-200 text-xs font-bold uppercase tracking-wider">
            <Sparkles className="w-4 h-4 text-amber-300" />
            <span>Comprehensive Service Gateway</span>
          </div>

          <h1 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-white tracking-tight font-display leading-tight">
            Evidence-Based Natural Fertility Services
          </h1>

          <p className="text-base sm:text-lg text-purple-100/90 leading-relaxed font-sans max-w-2xl mx-auto">
            Explore our specialized allopathic non-surgical treatment protocols designed to correct root-cause reproductive challenges for couples in Vijayawada and across India.
          </p>

          <div className="flex flex-wrap items-center justify-center gap-4 pt-2">
            <button
              onClick={() => onBookAppointment()}
              className="px-8 py-4 bg-[#582C83] hover:bg-[#6D28D9] text-white rounded-full font-bold text-xs sm:text-sm shadow-xl shadow-purple-950/50 flex items-center gap-2.5 transition-all hover:scale-105 cursor-pointer min-h-[48px]"
            >
              <Calendar className="w-4 h-4 text-amber-300" />
              <span>Book Doctor Consultation</span>
            </button>

            <a
              href={`https://wa.me/${CLINIC_CONTACT.whatsappNumber}`}
              target="_blank"
              rel="noopener noreferrer"
              className="px-7 py-4 bg-white/10 hover:bg-white/20 border border-white/20 text-white rounded-full font-bold text-xs sm:text-sm flex items-center gap-2.5 transition-all backdrop-blur-md min-h-[48px]"
            >
              <MessageCircle className="w-4 h-4 text-emerald-400" />
              <span>WhatsApp OPD</span>
            </a>
          </div>
        </div>
      </section>

      {/* Introduction Gateway */}
      <section className="py-16 bg-white border-b border-purple-50">
        <div className="max-w-5xl mx-auto px-4 sm:px-8 text-center space-y-4">
          <span className="text-xs font-bold uppercase tracking-wider text-purple-700 bg-purple-50 px-3.5 py-1 rounded-full border border-purple-100">
            Our Clinical Methodology
          </span>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-[#2D2D2D] font-heading">
            Restoring Natural Reproductive Physiology
          </h2>
          <p className="text-sm sm:text-base text-gray-700 leading-relaxed max-w-3xl mx-auto font-sans">
            Dr. Y.S. Babu evaluates every patient couple with deep clinical empathy. Rather than jumping directly to laboratory IVF or invasive surgical procedures, our treatment focuses on precision medical regulation—restoring natural monthly ovulation, clearing tubal inflammation, improving uterine lining thickness, and raising sperm metrics.
          </p>
        </div>
      </section>

      {/* Treatment Catalogue Cards Grid */}
      <section className="py-16 bg-[#FDFCFB] border-b border-purple-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-8">
          
          <div className="text-center max-w-2xl mx-auto mb-14 space-y-2">
            <span className="text-xs font-bold uppercase tracking-wider text-purple-700 bg-purple-50 px-3.5 py-1 rounded-full border border-purple-100">
              Service Catalogue
            </span>
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-[#2D2D2D] font-heading">
              Select Your Area of Clinical Care
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {treatmentCards.map((card) => {
              const data = TREATMENT_DETAILS_DATA[card.slug];
              if (!data) return null;
              const Icon = card.icon;

              return (
                <div
                  key={card.slug}
                  onClick={() => {
                    onNavigatePage(card.slug);
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                  }}
                  className="bg-white rounded-3xl overflow-hidden border border-purple-100 shadow-sm hover:shadow-xl hover:border-purple-200 hover:-translate-y-1.5 transition-all duration-300 flex flex-col justify-between group cursor-pointer"
                >
                  <div>
                    {/* Card Image Banner */}
                    <div className="relative h-48 overflow-hidden bg-gray-100">
                      <img
                        src={data.heroImage}
                        alt={data.title}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      />
                      <div className={`absolute top-3 left-3 text-[11px] font-bold px-3 py-1 rounded-full border shadow-sm ${card.tagColor}`}>
                        {card.badge}
                      </div>
                    </div>

                    {/* Card Content */}
                    <div className="p-6 space-y-3">
                      <div className="flex items-center gap-2 text-xs font-bold text-[#582C83]">
                        <Icon className="w-4 h-4" />
                        <span>{data.category}</span>
                      </div>

                      <h3 className="text-lg font-extrabold text-[#2D2D2D] font-heading group-hover:text-[#582C83] transition-colors line-clamp-2">
                        {data.title}
                      </h3>

                      <p className="text-xs text-gray-600 leading-relaxed line-clamp-3 font-sans">
                        {data.subtitle}
                      </p>
                    </div>
                  </div>

                  {/* Card Button */}
                  <div className="p-6 pt-0">
                    <button className="w-full py-2.5 px-4 rounded-xl bg-purple-50 border border-purple-100 text-[#582C83] group-hover:bg-[#582C83] group-hover:text-white text-xs font-bold transition-all flex items-center justify-center gap-2 cursor-pointer">
                      <span>View Service Details</span>
                      <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                    </button>
                  </div>
                </div>
              );
            })}
          </div>

        </div>
      </section>

      {/* Treatment Journey Preview */}
      <section className="py-16 bg-white border-b border-purple-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-8 space-y-12">
          
          <div className="text-center max-w-2xl mx-auto space-y-2">
            <span className="text-xs font-bold uppercase tracking-wider text-purple-700 bg-purple-50 px-3.5 py-1 rounded-full border border-purple-100">
              5-Step Clinical Process
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-[#2D2D2D] font-heading">
              Your Natural Fertility Treatment Journey
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
            {STEP_JOURNEY.map((step, idx) => (
              <div key={idx} className="bg-[#FDFCFB] p-5 rounded-2xl border border-purple-100 space-y-2">
                <span className="text-2xl font-extrabold text-[#582C83] font-display">{step.stepNumber}</span>
                <h4 className="font-extrabold text-sm text-[#2D2D2D] font-heading">{step.title}</h4>
                <p className="text-xs text-gray-600 leading-relaxed">{step.description}</p>
              </div>
            ))}
          </div>

        </div>
      </section>

      {/* FAQs Section */}
      <section className="py-16 bg-[#FDFCFB] border-b border-purple-50">
        <div className="max-w-4xl mx-auto px-4 sm:px-8 space-y-8">
          <div className="text-center space-y-2">
            <span className="text-xs font-bold uppercase tracking-wider text-purple-700 bg-purple-50 px-3.5 py-1 rounded-full border border-purple-100">
              Patient Questions
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-[#2D2D2D] font-heading">
              Frequently Asked Questions
            </h2>
          </div>

          <div className="space-y-4">
            {FAQS.slice(0, 6).map((faq, idx) => (
              <div
                key={idx}
                className="border border-purple-100 rounded-2xl overflow-hidden transition-all bg-white"
              >
                <button
                  onClick={() => toggleFaq(idx)}
                  className="w-full p-5 text-left font-extrabold text-sm sm:text-base text-[#2D2D2D] flex items-center justify-between gap-4 cursor-pointer hover:bg-purple-50/50 transition-colors min-h-[48px]"
                >
                  <span className="flex items-center gap-2">
                    <HelpCircle className="w-4 h-4 text-[#582C83]" />
                    {faq.question}
                  </span>
                  {openFaqIndex === idx ? <ChevronUp className="w-5 h-5 text-[#582C83]" /> : <ChevronDown className="w-5 h-5 text-gray-400" />}
                </button>

                {openFaqIndex === idx && (
                  <div className="px-5 pb-5 pt-1 text-xs sm:text-sm text-gray-600 leading-relaxed border-t border-purple-100/60 bg-[#FDFCFB]">
                    {faq.answer}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Appointment CTA */}
      <section className="py-16 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-8 text-center space-y-6">
          <h2 className="text-2xl sm:text-3xl font-extrabold text-[#2D2D2D] font-heading">
            Need Guidance on Which Treatment Fits Your Needs?
          </h2>
          <p className="text-xs sm:text-sm text-gray-600 max-w-xl mx-auto">
            Book a consultation with Dr. Y.S. Babu. Bring your scan reports for an honest, 1-on-1 medical evaluation.
          </p>
          <button
            onClick={() => onBookAppointment()}
            className="px-8 py-4 bg-[#582C83] hover:bg-[#48236E] text-white rounded-full font-bold text-xs sm:text-sm shadow-xl shadow-purple-200 cursor-pointer min-h-[48px]"
          >
            Book OPD Consultation
          </button>
        </div>
      </section>

    </div>
  );
};
