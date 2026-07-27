import React, { useState, useMemo } from 'react';
import { 
  Search, 
  HelpCircle, 
  ChevronDown, 
  ChevronUp, 
  MessageCircle, 
  Phone, 
  Sparkles, 
  CheckCircle2, 
  Activity, 
  ShieldCheck, 
  Zap, 
  RefreshCw, 
  Truck, 
  Calendar, 
  CreditCard, 
  Clock,
  ArrowRight
} from 'lucide-react';
import { FAQS, CLINIC_CONTACT } from '../data/clinicData';

interface FaqPageProps {
  onBookAppointment: (concern?: string) => void;
  onNavigatePage: (pageId: string) => void;
}

export const FaqPage: React.FC<FaqPageProps> = ({
  onBookAppointment,
  onNavigatePage
}) => {
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [openIndexes, setOpenIndexes] = useState<Record<string, boolean>>({ "0-0": true });

  const categories = [
    { id: "all", label: "All Questions", icon: HelpCircle },
    { id: "general", label: "General & Natural Care", icon: Sparkles },
    { id: "female", label: "Female Infertility", icon: Activity },
    { id: "male", label: "Male Infertility & Sperm", icon: Zap },
    { id: "pcos", label: "PCOS & Ovulation", icon: Activity },
    { id: "tubal", label: "Tubal Block Clearance", icon: ShieldCheck },
    { id: "ivf-failure", label: "Repeated IVF Failure", icon: RefreshCw },
    { id: "outstation", label: "Outstation & Courier", icon: Truck },
    { id: "appointments", label: "Appointments & Visits", icon: Calendar },
    { id: "fees", label: "Consultation Fees & Cost", icon: CreditCard },
    { id: "process", label: "Treatment Process", icon: Clock }
  ];

  // Extended Comprehensive FAQ Data Array matching user requested categories
  const extendedFaqs = [
    {
      catId: "general",
      catName: "General & Natural Care",
      q: "How does Dr. Y.S. Babu achieve natural pregnancy without IVF or surgery?",
      a: "Dr. Y.S. Babu conducts precision allopathic diagnostics to pinpoint why conception hasn't occurred—such as anovulatory cycles, hormonal imbalances, fallopian tube inflammation, or low sperm count/motility. Through targeted evidence-based medications, follicular tracking, and uterine lining optimization, couples achieve spontaneous natural pregnancy."
    },
    {
      catId: "general",
      catName: "General & Natural Care",
      q: "Is Dr. Y.S. Babu against IVF?",
      a: "Not at all. Dr. Babu respects IVF as an important medical technology. However, his clinical stance is that IVF should be the last resort when true anatomical obstacles exist, not the first reaction to manageable hormonal or metabolic delays."
    },
    {
      catId: "female",
      catName: "Female Infertility",
      q: "What are the most common causes of female infertility treated at the clinic?",
      a: "The most common conditions include PCOS/PCOD, irregular or delayed ovulation, tubal blockage/inflammation, thin endometrial lining, endometriosis, uterine fibroids, and high prolactin or thyroid imbalances."
    },
    {
      catId: "male",
      catName: "Male Infertility",
      q: "Can severe low sperm count (Oligospermia) or poor motility be cured medically?",
      a: "Yes. In over 85% of cases, sperm count and active progressive motility improve significantly after 60 to 90 days of targeted endocrine therapy, antioxidants, and testicular vascular booster medicines."
    },
    {
      catId: "male",
      catName: "Male Infertility",
      q: "What if the semen report shows zero sperm count (Azoospermia)?",
      a: "Dr. Babu conducts complete hormone assays (FSH, LH, Testosterone) and physical evaluations to differentiate between obstructive and non-obstructive azoospermia. Many non-obstructive cases respond positively to testicular stimulation protocols."
    },
    {
      catId: "pcos",
      catName: "PCOS & Ovulation",
      q: "I have had irregular periods for 5 years due to severe PCOS. Can I still release eggs naturally?",
      a: "Yes! PCOS egg follicles are dormant, not dead. Safe insulin-sensitizing medications combined with low-dose oral ovulation inducers gently stimulate healthy 18–22mm egg growth and natural release every month."
    },
    {
      catId: "tubal",
      catName: "Tubal Block Clearance",
      q: "How do you clear blocked fallopian tubes without surgery?",
      a: "Many tubal blocks shown on HSG scans are caused by chronic pelvic inflammation, localized spasms, or mucus plugs. Dr. Babu's anti-inflammatory allopathic protocol resolves the underlying infection and relaxes tubal smooth muscle, reopening the channels naturally."
    },
    {
      catId: "ivf-failure",
      catName: "Repeated IVF Failure",
      q: "We have suffered 2 or 3 failed IVF attempts. Is there still hope for natural conception?",
      a: "Yes! Unsuccessful IVF often leaves the uterus hyper-stimulated or desynchronized. Once the body is rested and uterine lining blood flow is restored with vasodilation therapy, many couples achieve spontaneous natural pregnancy."
    },
    {
      catId: "outstation",
      catName: "Outstation Patients & Courier",
      q: "How can patients outside Vijayawada or Andhra Pradesh get treatment?",
      a: "You can book an Online Video Tele-Consultation with Dr. Y.S. Babu. After reviewing your scanned diagnostic reports, medicines are securely packed by our licensed pharmacy and dispatched via express courier to your doorstep."
    },
    {
      catId: "appointments",
      catName: "Appointments & Visits",
      q: "Do I need to book an appointment in advance for Vijayawada OPD?",
      a: "Prior booking is highly recommended to minimize waiting times. You can book via our online form, WhatsApp (+91 70953 46063), or phone call."
    },
    {
      catId: "fees",
      catName: "Consultation Fees & Treatment Cost",
      q: "How much does natural fertility treatment cost compared to IVF?",
      a: "Natural medical treatment costs a tiny fraction (roughly 10% to 15%) of a single IVF cycle. There are no expensive lab embryology fees, surgical egg retrievals, or exorbitant hormone injections."
    },
    {
      catId: "process",
      catName: "Treatment Process",
      q: "What happens during the first consultation at Dr. Y.S. Babu Clinic?",
      a: "Dr. Babu spends 20–30 minutes thoroughly reviewing your past medical history, analyzing previous diagnostic reports, conducting necessary ultrasound scans, and prescribing a clear 3-month personalized roadmap."
    }
  ];

  const toggleAccordion = (key: string) => {
    setOpenIndexes(prev => ({ ...prev, [key]: !prev[key] }));
  };

  const filteredFaqs = useMemo(() => {
    return extendedFaqs.filter(faq => {
      const matchesCat = selectedCategory === 'all' || faq.catId === selectedCategory;
      const matchesQuery = searchQuery === '' ||
        faq.q.toLowerCase().includes(searchQuery.toLowerCase()) ||
        faq.a.toLowerCase().includes(searchQuery.toLowerCase());
      return matchesCat && matchesQuery;
    });
  }, [selectedCategory, searchQuery]);

  // Group filtered FAQs by category for clean sectioning
  const groupedFaqs = useMemo<Record<string, typeof extendedFaqs>>(() => {
    const map: Record<string, typeof extendedFaqs> = {};
    filteredFaqs.forEach(faq => {
      if (!map[faq.catName]) map[faq.catName] = [];
      map[faq.catName].push(faq);
    });
    return map;
  }, [filteredFaqs]);

  const schemaJsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "mainEntity": extendedFaqs.map(f => ({
      "@type": "Question",
      "name": f.q,
      "acceptedAnswer": {
        "@type": "Answer",
        "text": f.a
      }
    }))
  };

  return (
    <div className="min-h-screen bg-[#FAF8FC] text-[#1F192F] font-sans animate-fade-in">
      
      {/* Schema JSON-LD */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schemaJsonLd) }}
      />

      {/* 1. HERO BANNER */}
      <section className="relative py-16 sm:py-20 bg-gradient-to-b from-[#1F192F] via-[#2A223E] to-[#1F192F] text-white overflow-hidden">
        <div className="absolute top-0 right-0 w-96 h-96 bg-[#582C83]/30 rounded-full blur-3xl pointer-events-none" />

        <div className="max-w-7xl mx-auto px-4 sm:px-8 relative z-10 text-center max-w-4xl space-y-6">
          <nav className="flex items-center justify-center gap-2 text-xs text-purple-300 mb-2 font-medium">
            <button onClick={() => onNavigatePage('home')} className="hover:text-white transition-colors cursor-pointer">Home</button>
            <span>/</span>
            <span className="text-amber-300 font-semibold">Frequently Asked Questions</span>
          </nav>

          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-purple-900/80 border border-purple-700/60 text-purple-200 text-xs font-bold uppercase tracking-wider">
            <HelpCircle className="w-4 h-4 text-amber-300" />
            <span>Complete Patient Guidance Center</span>
          </div>

          <h1 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-white tracking-tight font-display leading-tight">
            Clear Answers to Your Natural Fertility Questions
          </h1>

          <p className="text-base sm:text-lg text-purple-100/90 leading-relaxed font-sans max-w-2xl mx-auto">
            Everything you need to know about Dr. Y.S. Babu's non-surgical allopathic care, Vijayawada OPD visits, and courier medicine support.
          </p>

          {/* Search Box */}
          <div className="max-w-xl mx-auto pt-4">
            <div className="relative flex items-center">
              <Search className="w-5 h-5 text-gray-400 absolute left-4 pointer-events-none" />
              <input
                type="text"
                placeholder="Search questions e.g. PCOS, Tubal Block, IVF failure, OPD timings..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-12 pr-4 py-4 rounded-2xl bg-white text-gray-800 text-sm font-medium focus:outline-none focus:ring-2 focus:ring-amber-400 shadow-xl placeholder-gray-400 min-h-[52px]"
              />
              {searchQuery && (
                <button 
                  onClick={() => setSearchQuery('')}
                  className="absolute right-4 text-xs text-gray-400 hover:text-gray-600 font-bold"
                >
                  Clear
                </button>
              )}
            </div>
          </div>

        </div>
      </section>

      {/* 2. CATEGORY NAV PILLS */}
      <section className="bg-white border-b border-purple-100 sticky top-20 z-20 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-8 py-4 overflow-x-auto no-scrollbar">
          <div className="flex items-center gap-2 min-w-max">
            {categories.map(cat => {
              const IconComp = cat.icon;
              return (
                <button
                  key={cat.id}
                  onClick={() => setSelectedCategory(cat.id)}
                  className={`px-4 py-2 rounded-full text-xs font-bold transition-all flex items-center gap-1.5 cursor-pointer min-h-[38px] ${
                    selectedCategory === cat.id
                      ? 'bg-[#582C83] text-white shadow-md shadow-purple-200'
                      : 'bg-purple-50 text-gray-700 hover:bg-purple-100 hover:text-[#582C83]'
                  }`}
                >
                  <IconComp className="w-3.5 h-3.5" />
                  <span>{cat.label}</span>
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* 3. MAIN ACCORDION SECTIONS */}
      <section className="py-12 sm:py-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-8 space-y-12">
          
          {Object.keys(groupedFaqs).length === 0 ? (
            <div className="bg-white rounded-3xl p-12 text-center border border-purple-100 space-y-4">
              <HelpCircle className="w-12 h-12 text-purple-300 mx-auto" />
              <h3 className="text-lg font-bold text-[#2D2D2D]">No matching questions found</h3>
              <p className="text-xs text-gray-500">Try searching for broader terms like "PCOS", "Sperm", or "Vijayawada".</p>
              <button
                onClick={() => { setSearchQuery(''); setSelectedCategory('all'); }}
                className="px-6 py-2.5 bg-[#582C83] text-white rounded-full text-xs font-bold cursor-pointer"
              >
                Reset Search
              </button>
            </div>
          ) : (
            (Object.entries(groupedFaqs) as [string, typeof extendedFaqs][]).map(([catName, list], catIdx) => (
              <div key={catIdx} className="space-y-4">
                
                <div className="flex items-center justify-between border-b border-purple-100 pb-3">
                  <h2 className="text-xl font-extrabold text-[#2D2D2D] font-heading flex items-center gap-2">
                    <Sparkles className="w-5 h-5 text-[#582C83]" />
                    <span>{catName}</span>
                  </h2>
                  <span className="text-xs font-bold text-purple-700 bg-purple-50 px-3 py-1 rounded-full border border-purple-100">
                    {list.length} Questions
                  </span>
                </div>

                <div className="space-y-3">
                  {list.map((faq, itemIdx) => {
                    const itemKey = `${catIdx}-${itemIdx}`;
                    const isOpen = !!openIndexes[itemKey];

                    return (
                      <div 
                        key={itemKey}
                        className="bg-white rounded-2xl border border-purple-100 overflow-hidden shadow-sm transition-all"
                      >
                        <button
                          onClick={() => toggleAccordion(itemKey)}
                          className="w-full p-5 text-left font-extrabold text-sm sm:text-base text-[#2D2D2D] flex items-center justify-between gap-4 cursor-pointer hover:bg-purple-50/50 transition-colors min-h-[52px]"
                        >
                          <span className="flex items-center gap-2">
                            <HelpCircle className="w-4 h-4 text-[#582C83] shrink-0" />
                            {faq.q}
                          </span>
                          {isOpen ? <ChevronUp className="w-5 h-5 text-[#582C83] shrink-0" /> : <ChevronDown className="w-5 h-5 text-gray-400 shrink-0" />}
                        </button>

                        {isOpen && (
                          <div className="px-5 pb-5 pt-1 text-xs sm:text-sm text-gray-600 leading-relaxed border-t border-purple-100/60 bg-[#FAF8FC]">
                            {faq.a}
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>

                {/* MINI CTA AFTER EVERY CATEGORY */}
                <div className="p-4 rounded-2xl bg-purple-50/80 border border-purple-100 flex flex-col sm:flex-row items-center justify-between gap-3 text-center sm:text-left mt-4">
                  <div className="text-xs font-semibold text-purple-950">
                    Have a specific question about {catName}?
                  </div>
                  <button
                    onClick={() => onBookAppointment(`Question about ${catName}`)}
                    className="px-4 py-2 bg-[#582C83] hover:bg-[#48236E] text-white rounded-xl text-xs font-bold transition-all cursor-pointer whitespace-nowrap min-h-[36px]"
                  >
                    Ask Dr. Babu Directly
                  </button>
                </div>

              </div>
            ))
          )}

        </div>
      </section>

      {/* 4. BOTTOM CTA BANNER */}
      <section className="py-16 bg-white border-t border-purple-100">
        <div className="max-w-4xl mx-auto px-4 sm:px-8 text-center space-y-6">
          <h2 className="text-2xl sm:text-3xl font-extrabold text-[#2D2D2D] font-heading">
            Still Have Unanswered Questions?
          </h2>
          <p className="text-xs sm:text-sm text-gray-600 max-w-lg mx-auto">
            Our medical coordination team is ready to guide you via WhatsApp or phone call right now.
          </p>

          <div className="flex flex-wrap items-center justify-center gap-4">
            <button
              onClick={() => onBookAppointment('General FAQ Consultation')}
              className="px-8 py-4 bg-[#582C83] hover:bg-[#48236E] text-white rounded-full font-bold text-xs sm:text-sm shadow-xl shadow-purple-200 cursor-pointer min-h-[48px]"
            >
              Book Appointment Now
            </button>

            <a
              href={`https://wa.me/${CLINIC_CONTACT.whatsappNumber}`}
              target="_blank"
              rel="noopener noreferrer"
              className="px-7 py-4 bg-emerald-600 hover:bg-emerald-700 text-white rounded-full font-bold text-xs sm:text-sm flex items-center gap-2 transition-all cursor-pointer min-h-[48px]"
            >
              <MessageCircle className="w-4 h-4" />
              <span>WhatsApp Us Direct</span>
            </a>
          </div>
        </div>
      </section>

    </div>
  );
};
