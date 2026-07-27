import React, { useState } from 'react';
import { 
  Tv, 
  Newspaper, 
  Play, 
  Calendar, 
  ExternalLink, 
  FileText, 
  Mail, 
  Phone, 
  Share2,
  X
} from 'lucide-react';
import { BATCH2_MEDIA } from '../data/batch2Data';
import { CLINIC_CONTACT } from '../data/clinicData';

interface MediaCoveragePageProps {
  onBookAppointment: (concern?: string) => void;
  onNavigatePage: (pageId: string) => void;
}

export const MediaCoveragePage: React.FC<MediaCoveragePageProps> = ({
  onBookAppointment,
  onNavigatePage
}) => {
  const [selectedTvVideo, setSelectedTvVideo] = useState<typeof BATCH2_MEDIA.tvInterviews[0] | null>(null);

  const schemaJsonLd = {
    "@context": "https://schema.org",
    "@type": "MedicalWebPage",
    "name": "Media Coverage & TV Interviews | Dr. Y.S. Babu Clinic Vijayawada",
    "description": "Explore newspaper articles, TV interviews on TV9 and NTV, health columns, and press releases featuring Dr. Yakkati Sudhakar Babu.",
    "url": "https://drysbabutrustclinic.com/#media-coverage"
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
            <span className="text-amber-300 font-semibold">Media Coverage</span>
          </nav>

          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-purple-900/80 border border-purple-700/60 text-purple-200 text-xs font-bold uppercase tracking-wider">
            <Newspaper className="w-4 h-4 text-purple-300" />
            <span>As Featured in Leading Press & TV</span>
          </div>

          <h1 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-white tracking-tight font-display leading-tight">
            {BATCH2_MEDIA.hero.title}
          </h1>

          <p className="text-base sm:text-lg text-purple-100/90 leading-relaxed font-sans max-w-2xl mx-auto">
            {BATCH2_MEDIA.hero.subtitle}
          </p>

          <div className="pt-4 flex justify-center gap-4">
            <button
              onClick={() => onBookAppointment('Media Page Consultation')}
              className="px-8 py-4 bg-[#582C83] hover:bg-[#6D28D9] text-white rounded-full font-bold text-xs sm:text-sm shadow-xl shadow-purple-950/50 cursor-pointer min-h-[48px]"
            >
              Book OPD Consultation
            </button>
          </div>

        </div>
      </section>

      {/* 2. TV INTERVIEWS & VIDEO TALKS */}
      <section className="py-16 bg-white border-b border-purple-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-8 space-y-10">
          
          <div className="text-center max-w-2xl mx-auto space-y-2">
            <span className="text-xs font-bold uppercase tracking-wider text-purple-700 bg-purple-50 px-3.5 py-1 rounded-full border border-purple-100">
              Television & Broadcasts
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-[#2D2D2D] font-heading">
              TV Health Shows & Doctor Talks
            </h2>
            <p className="text-xs sm:text-sm text-gray-600">
              Dr. Y.S. Babu regularly addresses viewer queries on TV9, NTV, and TV5 health broadcasts.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {BATCH2_MEDIA.tvInterviews.map((tv) => (
              <div
                key={tv.id}
                className="bg-[#FDFCFB] rounded-3xl overflow-hidden border border-purple-100 shadow-sm hover:shadow-xl transition-all group flex flex-col justify-between"
              >
                <div>
                  <div
                    onClick={() => setSelectedTvVideo(tv)}
                    className="relative h-52 bg-gray-900 cursor-pointer overflow-hidden group"
                  >
                    <img
                      src={tv.thumbnail}
                      alt={tv.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 opacity-90"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />
                    
                    <div className="absolute inset-0 flex items-center justify-center">
                      <div className="w-14 h-14 rounded-full bg-[#582C83] text-white flex items-center justify-center shadow-2xl group-hover:scale-110 transition-transform">
                        <Play className="w-6 h-6 fill-white ml-1" />
                      </div>
                    </div>

                    <span className="absolute bottom-3 left-3 text-[10px] font-bold bg-black/60 text-white px-2.5 py-1 rounded-full backdrop-blur-md">
                      {tv.duration}
                    </span>

                    <span className="absolute top-3 right-3 text-[10px] font-bold bg-purple-900/90 text-purple-100 px-2.5 py-1 rounded-full border border-purple-700">
                      {tv.channel}
                    </span>
                  </div>

                  <div className="p-6 space-y-3">
                    <h3 className="text-base font-extrabold text-[#2D2D2D] font-heading leading-snug">
                      {tv.title}
                    </h3>
                    <p className="text-xs text-gray-600 leading-relaxed font-sans">
                      {tv.description}
                    </p>
                  </div>
                </div>

                <div className="p-6 pt-0 border-t border-purple-50 flex items-center justify-between text-xs font-bold pt-3">
                  <span className="text-gray-500">{tv.channel} Health Show</span>
                  <button
                    onClick={() => setSelectedTvVideo(tv)}
                    className="text-[#582C83] hover:underline cursor-pointer"
                  >
                    Watch Interview →
                  </button>
                </div>
              </div>
            ))}
          </div>

        </div>
      </section>

      {/* 3. NEWSPAPER & PRINT PRESS ARTICLES */}
      <section className="py-16 bg-[#FDFCFB] border-b border-purple-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-8 space-y-12">
          
          <div className="text-center max-w-2xl mx-auto space-y-2">
            <span className="text-xs font-bold uppercase tracking-wider text-purple-700 bg-purple-50 px-3.5 py-1 rounded-full border border-purple-100">
              Print & Digital Press
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-[#2D2D2D] font-heading">
              Featured Articles in Leading Publications
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {BATCH2_MEDIA.pressArticles.map((article) => (
              <div
                key={article.id}
                className="bg-white rounded-3xl p-6 sm:p-8 border border-purple-100 shadow-sm hover:shadow-md transition-all space-y-4 flex flex-col justify-between"
              >
                <div>
                  <div className="h-52 rounded-2xl overflow-hidden mb-4 border border-purple-100 relative">
                    <img
                      src={article.image}
                      alt={article.headline}
                      className="w-full h-full object-cover"
                    />
                    <span className="absolute top-3 left-3 text-xs font-extrabold bg-white/90 backdrop-blur-md text-[#582C83] px-3 py-1 rounded-full border border-purple-100">
                      {article.publication}
                    </span>
                  </div>

                  <div className="flex items-center justify-between text-xs text-gray-500 mb-2 font-medium">
                    <span>{article.date}</span>
                    <span className="text-purple-700 font-semibold">{article.publication} Health Column</span>
                  </div>

                  <h3 className="text-lg font-extrabold text-[#2D2D2D] font-heading leading-snug">
                    {article.headline}
                  </h3>

                  <p className="text-xs sm:text-sm text-gray-600 leading-relaxed mt-2">
                    {article.excerpt}
                  </p>
                </div>

                <div className="pt-4 border-t border-purple-50 flex items-center justify-between text-xs font-bold">
                  <span className="text-emerald-700 flex items-center gap-1"><FileText className="w-4 h-4 text-emerald-600" /> Verified Health Article</span>
                  <button
                    onClick={() => onBookAppointment(`Inquiry from ${article.publication} article`)}
                    className="text-[#582C83] hover:underline cursor-pointer"
                  >
                    Discuss This Condition →
                  </button>
                </div>
              </div>
            ))}
          </div>

        </div>
      </section>

      {/* 4. MEDIA & PRESS KIT CONTACT */}
      <section className="py-16 bg-white border-b border-purple-50">
        <div className="max-w-4xl mx-auto px-4 sm:px-8 bg-purple-50/50 rounded-3xl p-8 border border-purple-100 text-center space-y-6">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-white text-purple-800 text-xs font-bold border border-purple-200">
            <Mail className="w-4 h-4 text-[#582C83]" />
            <span>Media & Editorial Enquiries</span>
          </div>

          <h2 className="text-2xl font-extrabold text-[#2D2D2D] font-heading">
            Journalists, TV Producers & Medical Columnists
          </h2>

          <p className="text-xs sm:text-sm text-gray-600 max-w-xl mx-auto leading-relaxed">
            For expert commentary, TV health talk requests, public awareness articles, or press interviews with Dr. Yakkati Sudhakar Babu, please contact our media coordinator.
          </p>

          <div className="flex flex-wrap items-center justify-center gap-6 pt-2 text-xs font-bold text-[#582C83]">
            <a href={`tel:${CLINIC_CONTACT.phonePrimary}`} className="flex items-center gap-2 hover:underline">
              <Phone className="w-4 h-4" /> {CLINIC_CONTACT.phonePrimary}
            </a>
            <a href={`mailto:${CLINIC_CONTACT.email}`} className="flex items-center gap-2 hover:underline">
              <Mail className="w-4 h-4" /> {CLINIC_CONTACT.email}
            </a>
          </div>
        </div>
      </section>

      {/* Video Popup Modal */}
      {selectedTvVideo && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex items-center justify-center p-4 animate-fade-in">
          <div className="bg-white rounded-3xl max-w-3xl w-full overflow-hidden shadow-2xl relative">
            <div className="p-4 bg-[#1F192F] text-white flex items-center justify-between">
              <div>
                <h3 className="text-sm font-bold text-white">{selectedTvVideo.title}</h3>
                <p className="text-[11px] text-purple-200">{selectedTvVideo.channel} • {selectedTvVideo.duration}</p>
              </div>
              <button
                onClick={() => setSelectedTvVideo(null)}
                className="w-8 h-8 rounded-full bg-white/10 hover:bg-white/20 text-white flex items-center justify-center cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="relative aspect-video bg-black">
              <iframe
                src={`${selectedTvVideo.youtubeUrl}?autoplay=1`}
                title={selectedTvVideo.title}
                className="w-full h-full border-0"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
              />
            </div>
          </div>
        </div>
      )}

    </div>
  );
};
