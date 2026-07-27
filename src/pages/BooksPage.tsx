import React, { useState } from 'react';
import { 
  BookOpen, 
  CheckCircle2, 
  Download, 
  Star, 
  Calendar, 
  HelpCircle, 
  ChevronUp, 
  ChevronDown, 
  FileText, 
  Send,
  X
} from 'lucide-react';
import { BATCH2_BOOKS, DetailedBook } from '../data/batch2Data';
import { CLINIC_CONTACT } from '../data/clinicData';

interface BooksPageProps {
  onBookAppointment: (concern?: string) => void;
  onNavigatePage: (pageId: string) => void;
}

export const BooksPage: React.FC<BooksPageProps> = ({
  onBookAppointment,
  onNavigatePage
}) => {
  const [sampleBookModal, setSampleBookModal] = useState<DetailedBook | null>(null);
  const [sampleEmail, setSampleEmail] = useState('');
  const [sampleSubmitted, setSampleSubmitted] = useState(false);

  const handleSampleRequest = (e: React.FormEvent) => {
    e.preventDefault();
    setSampleSubmitted(true);
    setTimeout(() => {
      setSampleSubmitted(false);
      setSampleBookModal(null);
      setSampleEmail('');
    }, 2500);
  };

  const schemaJsonLd = {
    "@context": "https://schema.org",
    "@type": "MedicalWebPage",
    "name": "Medical Books by Dr. Y.S. Babu | Natural Fertility Guides",
    "description": "Educational medical guidebooks authored by Dr. Yakkati Sudhakar Babu on natural conception, PCOS reversal, and male fertility.",
    "url": "https://drysbabutrustclinic.com/#books"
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
            <span className="text-amber-300 font-semibold">Books & Publications</span>
          </nav>

          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-purple-900/80 border border-purple-700/60 text-purple-200 text-xs font-bold uppercase tracking-wider">
            <BookOpen className="w-4 h-4 text-purple-300" />
            <span>Authored by Dr. Yakkati Sudhakar Babu</span>
          </div>

          <h1 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-white tracking-tight font-display leading-tight">
            Educational Publications on Natural Fertility
          </h1>

          <p className="text-base sm:text-lg text-purple-100/90 leading-relaxed font-sans max-w-2xl mx-auto">
            Empowering couples with medical clarity, scientific facts, and compassionate guidance to navigate conception delays with confidence.
          </p>

          <div className="pt-4 flex justify-center gap-4">
            <button
              onClick={() => onBookAppointment('Book Reader Consultation')}
              className="px-8 py-4 bg-[#582C83] hover:bg-[#6D28D9] text-white rounded-full font-bold text-xs sm:text-sm shadow-xl shadow-purple-950/50 cursor-pointer min-h-[48px]"
            >
              Consult the Author (Dr. Y.S. Babu)
            </button>
          </div>

        </div>
      </section>

      {/* 2. DETAILED BOOKS SHOWCASE */}
      <section className="py-16 bg-white border-b border-purple-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-8 space-y-16">
          
          <div className="text-center max-w-2xl mx-auto space-y-2">
            <span className="text-xs font-bold uppercase tracking-wider text-purple-700 bg-purple-50 px-3.5 py-1 rounded-full border border-purple-100">
              Published Works
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-[#2D2D2D] font-heading">
              Books Authored for Patients & Medical Readers
            </h2>
          </div>

          <div className="space-y-12">
            {BATCH2_BOOKS.map((book) => (
              <div
                key={book.id}
                className="bg-[#FDFCFB] rounded-3xl p-6 sm:p-10 border border-purple-100 shadow-md grid grid-cols-1 lg:grid-cols-12 gap-8 items-center"
              >
                {/* Book Cover */}
                <div className="lg:col-span-4 rounded-2xl overflow-hidden shadow-xl border border-purple-100 relative h-80 sm:h-96">
                  <img
                    src={book.coverImage}
                    alt={book.title}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute top-3 right-3 bg-[#582C83] text-white text-[10px] font-extrabold px-3 py-1 rounded-full shadow-md">
                    Published {book.year}
                  </div>
                </div>

                {/* Book Info */}
                <div className="lg:col-span-8 space-y-5">
                  <div>
                    <div className="flex flex-wrap items-center gap-2 text-xs font-bold text-purple-700 mb-1">
                      <span>{book.language}</span>
                      <span>•</span>
                      <span>{book.pages} Pages</span>
                    </div>

                    <h3 className="text-2xl font-extrabold text-[#2D2D2D] font-heading">
                      {book.title}
                    </h3>
                    <p className="text-xs sm:text-sm font-semibold text-purple-900/80 mt-1">
                      {book.subtitle}
                    </p>
                  </div>

                  <p className="text-xs sm:text-sm text-gray-600 leading-relaxed font-sans">
                    {book.synopsis}
                  </p>

                  {/* Target Audience */}
                  <div className="p-3.5 rounded-2xl bg-purple-50/60 border border-purple-100 text-xs text-purple-900">
                    <strong className="font-extrabold">Who Should Read: </strong>
                    <span>{book.targetAudience}</span>
                  </div>

                  {/* Key Chapters */}
                  <div className="space-y-2">
                    <h4 className="text-xs font-extrabold text-[#2D2D2D] uppercase tracking-wider">
                      Key Topics Covered:
                    </h4>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                      {book.keyChapters.map((ch, idx) => (
                        <div key={idx} className="flex items-center gap-2 text-xs text-gray-700">
                          <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                          <span>{ch}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Readers Reviews snippet */}
                  {book.readerTestimonials.length > 0 && (
                    <div className="pt-2 border-t border-purple-100 space-y-1">
                      <div className="flex items-center gap-1 text-amber-400">
                        {[...Array(5)].map((_, i) => (
                          <Star key={i} className="w-3.5 h-3.5 fill-current" />
                        ))}
                        <span className="text-xs text-gray-600 font-medium ml-2">
                          "{book.readerTestimonials[0].comment}" — <strong className="text-gray-800">{book.readerTestimonials[0].readerName}</strong>
                        </span>
                      </div>
                    </div>
                  )}

                  {/* Action Buttons */}
                  <div className="pt-3 flex flex-wrap gap-4">
                    <button
                      onClick={() => setSampleBookModal(book)}
                      className="px-6 py-3 bg-[#582C83] hover:bg-[#48236E] text-white rounded-full text-xs font-bold transition-all shadow-md flex items-center gap-2 cursor-pointer min-h-[44px]"
                    >
                      <Download className="w-4 h-4" />
                      <span>Request Sample Chapter</span>
                    </button>

                    <button
                      onClick={() => onBookAppointment(`Book Consultation: ${book.title}`)}
                      className="px-6 py-3 bg-purple-50 hover:bg-purple-100 text-[#582C83] border border-purple-200 rounded-full text-xs font-bold transition-all cursor-pointer min-h-[44px]"
                    >
                      Discuss with Dr. Y.S. Babu
                    </button>
                  </div>

                </div>
              </div>
            ))}
          </div>

        </div>
      </section>

      {/* 3. FREE SAMPLE CHAPTER REQUEST MODAL */}
      {sampleBookModal && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex items-center justify-center p-4 animate-fade-in">
          <div className="bg-white rounded-3xl max-w-md w-full p-6 sm:p-8 space-y-6 shadow-2xl relative">
            <button
              onClick={() => setSampleBookModal(null)}
              className="absolute top-4 right-4 w-8 h-8 rounded-full bg-gray-100 text-gray-600 hover:bg-gray-200 flex items-center justify-center cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="text-center space-y-2">
              <div className="w-12 h-12 rounded-full bg-purple-50 text-[#582C83] flex items-center justify-center mx-auto">
                <BookOpen className="w-6 h-6" />
              </div>
              <h3 className="text-lg font-extrabold text-[#2D2D2D] font-heading">
                Request Free Sample Chapter
              </h3>
              <p className="text-xs text-gray-600">
                "{sampleBookModal.title}" by Dr. Y.S. Babu
              </p>
            </div>

            {sampleSubmitted ? (
              <div className="p-4 rounded-2xl bg-emerald-50 text-emerald-800 text-center space-y-2 border border-emerald-200">
                <CheckCircle2 className="w-8 h-8 mx-auto text-emerald-600" />
                <p className="text-xs font-bold">Sample Chapter Sent!</p>
                <p className="text-[11px]">Check your email inbox or WhatsApp shortly for the PDF copy.</p>
              </div>
            ) : (
              <form onSubmit={handleSampleRequest} className="space-y-4">
                <div>
                  <label className="block text-xs font-bold text-gray-700 mb-1">
                    Your Email Address or WhatsApp Number
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. name@example.com or 7095346063"
                    value={sampleEmail}
                    onChange={(e) => setSampleEmail(e.target.value)}
                    className="w-full px-4 py-3 rounded-xl border border-purple-200 text-xs focus:ring-2 focus:ring-[#582C83] outline-none"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full py-3.5 bg-[#582C83] hover:bg-[#48236E] text-white rounded-xl text-xs font-bold shadow-md transition-all flex items-center justify-center gap-2 cursor-pointer min-h-[44px]"
                >
                  <Send className="w-4 h-4" />
                  <span>Send Free Chapter PDF</span>
                </button>
              </form>
            )}
          </div>
        </div>
      )}

    </div>
  );
};
