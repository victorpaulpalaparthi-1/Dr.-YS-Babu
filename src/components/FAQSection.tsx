import React, { useState } from 'react';
import { FAQS } from '../data/clinicData';
import { HelpCircle, ChevronDown, Search, Sparkles, PhoneCall, MessageCircle } from 'lucide-react';
import { CLINIC_CONTACT } from '../data/clinicData';

export const FAQSection: React.FC = () => {
  const [openId, setOpenId] = useState<string | null>('faq1');
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('all');

  const filteredFaqs = FAQS.filter(f => {
    const matchesCategory = selectedCategory === 'all' || f.category === selectedCategory;
    const matchesSearch = f.question.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          f.answer.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  const toggleFAQ = (id: string) => {
    setOpenId(openId === id ? null : id);
  };

  return (
    <section id="faqs" className="py-16 sm:py-24 bg-[#FAF8FC] relative">
      <div className="max-w-5xl mx-auto px-4 sm:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12 space-y-4">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-purple-50 border border-purple-100 text-[#582C83] text-xs font-bold uppercase tracking-wider">
            <HelpCircle className="w-4 h-4 text-[#7C3AED]" />
            <span>Got Questions? We Have Answers</span>
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-[#2D2D2D] tracking-tight font-display">
            Frequently Asked <br />
            <span className="text-[#582C83]">Questions</span>
          </h2>
          <p className="text-base sm:text-lg text-gray-600">
            Clear, honest answers regarding natural fertility protocols, tubal blockage, low sperm count, and courier care.
          </p>
        </div>

        {/* Search Bar */}
        <div className="relative max-w-xl mx-auto mb-8">
          <Search className="w-5 h-5 text-gray-400 absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none" />
          <input
            type="text"
            placeholder="Search questions (e.g. tubal block, IVF failure, courier medicine)..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-12 pr-4 py-3.5 rounded-2xl bg-white border border-purple-100 text-sm focus:outline-none focus:ring-2 focus:ring-[#7C3AED] card-shadow-sm min-h-[48px]"
          />
        </div>

        {/* Category Filters */}
        <div className="flex flex-wrap items-center justify-center gap-2 mb-10">
          {[
            { id: 'all', label: 'All FAQs' },
            { id: 'general', label: 'Natural vs IVF' },
            { id: 'treatment', label: 'Medical Treatments' },
            { id: 'consultation', label: 'OPD Consultation' },
            { id: 'courier', label: 'Courier Medicine' },
          ].map((cat) => (
            <button
              key={cat.id}
              onClick={() => setSelectedCategory(cat.id)}
              className={`px-4 py-2 rounded-full text-xs font-bold transition-all min-h-[48px] cursor-pointer ${
                selectedCategory === cat.id
                  ? 'bg-[#582C83] text-white shadow-md shadow-purple-200'
                  : 'bg-white hover:bg-purple-50 text-gray-700 border border-purple-100'
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>

        {/* FAQ Accordion List */}
        <div className="space-y-4">
          {filteredFaqs.length === 0 ? (
            <div className="text-center py-12 bg-white rounded-3xl p-8 border border-purple-100">
              <p className="text-gray-500 text-sm">No matching questions found. Try searching for another keyword or ask us on WhatsApp.</p>
            </div>
          ) : (
            filteredFaqs.map((faq) => {
              const isOpen = openId === faq.id;
              return (
                <div
                  key={faq.id}
                  className="bg-white rounded-2xl border border-purple-100 card-shadow-sm overflow-hidden transition-all duration-200"
                >
                  <button
                    onClick={() => toggleFAQ(faq.id)}
                    className="w-full text-left p-5 sm:p-6 flex items-center justify-between gap-4 cursor-pointer focus:outline-none min-h-[56px] hover:bg-purple-50/50"
                    aria-expanded={isOpen}
                  >
                    <span className="font-bold text-base sm:text-lg text-[#1F192F] font-heading pr-2">
                      {faq.question}
                    </span>
                    <div className={`p-2 rounded-full transition-transform duration-300 ${isOpen ? 'bg-purple-100 text-[#6D28D9] rotate-180' : 'bg-gray-100 text-gray-500'}`}>
                      <ChevronDown className="w-5 h-5 flex-shrink-0" />
                    </div>
                  </button>

                  {isOpen && (
                    <div className="px-5 sm:px-6 pb-6 pt-1 text-sm text-[#4A4458] leading-relaxed border-t border-purple-50 font-sans">
                      {faq.answer}
                    </div>
                  )}
                </div>
              );
            })
          )}
        </div>

        {/* Still Have Questions Banner */}
        <div className="mt-12 text-center bg-white p-8 rounded-3xl border border-purple-100 card-shadow-md space-y-4">
          <h3 className="text-lg font-bold text-[#1F192F] font-heading">
            Have a specific medical query not listed here?
          </h3>
          <p className="text-xs sm:text-sm text-[#4A4458]">
            Our clinic coordination team is available to assist you on WhatsApp or phone.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-4 pt-2">
            <a
              href={`https://wa.me/${CLINIC_CONTACT.whatsappNumber}?text=Hello%20Dr.%20Babu%20Clinic,%20I%20have%20a%20question.`}
              target="_blank"
              rel="noopener noreferrer"
              className="gradient-green-btn text-white text-xs font-bold px-6 py-3 rounded-full flex items-center gap-2 min-h-[48px]"
            >
              <MessageCircle className="w-4 h-4" />
              <span>Ask via WhatsApp</span>
            </a>
            <a
              href={`tel:${CLINIC_CONTACT.phonePrimary}`}
              className="bg-purple-100 hover:bg-purple-200 text-[#6D28D9] text-xs font-bold px-6 py-3 rounded-full flex items-center gap-2 min-h-[48px]"
            >
              <PhoneCall className="w-4 h-4" />
              <span>Call Helpline: {CLINIC_CONTACT.phonePrimary}</span>
            </a>
          </div>
        </div>

      </div>
    </section>
  );
};
