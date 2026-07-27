import React, { useState } from 'react';
import { AWARDS } from '../data/clinicData';
import { AwardItem } from '../types';
import { Award, Trophy, Star, ShieldCheck, Newspaper, ExternalLink, Sparkles, X } from 'lucide-react';

export const AwardsSection: React.FC = () => {
  const [selectedAward, setSelectedAward] = useState<AwardItem | null>(null);

  const mediaCoverage = [
    {
      publisher: "Eenadu Medical Health Feature",
      date: "2023",
      title: "Evidence-Based Natural Fertility Management Without Surgery",
      summary: "Dr. Y.S. Babu highlights how 80% of couples facing tubal blocks and PCOS can conceive naturally with targeted allopathic regimens."
    },
    {
      publisher: "Andhra Jyothi Health Special",
      date: "2022",
      title: "Pioneering Courier Medicine Support for Infertility",
      summary: "How Dr. Y.S. Babu Trust Clinic bridges healthcare gaps across AP & Telangana through remote video consultations."
    },
    {
      publisher: "South Indian Medical Journal",
      date: "2020",
      title: "Non-Invasive Management of Inflammatory Tubal Occlusion",
      summary: "Clinical study documenting high pregnancy rates following non-surgical anti-inflammatory therapy."
    }
  ];

  return (
    <section id="awards" className="py-16 sm:py-24 bg-[#FAF8FC] relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-amber-50 border border-amber-200 text-amber-800 text-xs font-bold uppercase tracking-wider">
            <Trophy className="w-4 h-4 text-amber-600" />
            <span>Excellence & Recognition</span>
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-[#2D2D2D] tracking-tight font-display">
            Awards, Honors & <br />
            <span className="text-[#582C83]">Media Recognition</span>
          </h2>
          <p className="text-base sm:text-lg text-gray-600">
            Acknowledged by state medical boards, healthcare leadership forums, and leading publications.
          </p>
        </div>

        {/* Awards Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8 mb-16">
          {AWARDS.map((item) => (
            <div
              key={item.id}
              onClick={() => setSelectedAward(item)}
              className="bg-white rounded-3xl p-6 border border-purple-100 card-shadow-md hover:card-shadow-lg hover:-translate-y-1.5 transition-all duration-300 cursor-pointer flex flex-col justify-between group"
            >
              <div>
                <div className="relative h-40 rounded-2xl overflow-hidden mb-4">
                  <img
                    src={item.image}
                    alt={item.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    loading="lazy"
                  />
                  <span className="absolute top-3 left-3 bg-[#1F192F]/80 backdrop-blur-md text-white font-extrabold text-xs px-2.5 py-1 rounded-full">
                    {item.year}
                  </span>
                </div>

                <span className="text-[11px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-full bg-purple-50 text-[#582C83] inline-block mb-2 border border-purple-100">
                  {item.badge}
                </span>

                <h3 className="text-base font-extrabold text-[#2D2D2D] font-heading group-hover:text-[#582C83] transition-colors mb-2">
                  {item.title}
                </h3>

                <p className="text-xs text-gray-600 leading-relaxed font-sans">
                  {item.description}
                </p>
              </div>

              <div className="pt-4 mt-4 border-t border-purple-50 flex items-center justify-between text-xs font-bold text-[#582C83]">
                <span>View Certificate</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </div>
            </div>
          ))}
        </div>

        {/* Media Coverage Cards */}
        <div className="bg-white rounded-3xl p-8 border border-purple-100 card-shadow-md space-y-6">
          <div className="flex items-center gap-3 pb-4 border-b border-purple-100">
            <div className="p-3 rounded-2xl bg-purple-100 text-[#6D28D9]">
              <Newspaper className="w-6 h-6" />
            </div>
            <div>
              <h3 className="text-xl font-extrabold text-[#1F192F] font-heading">
                Media Coverage & Press Features
              </h3>
              <p className="text-xs sm:text-sm text-[#4A4458]">
                Featured in leading news outlets for pioneering ethical natural fertility care.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {mediaCoverage.map((m, idx) => (
              <div key={idx} className="p-5 rounded-2xl bg-[#FAF8FC] border border-purple-100 space-y-2">
                <div className="flex items-center justify-between text-xs text-purple-700 font-bold">
                  <span>{m.publisher}</span>
                  <span className="bg-purple-100 px-2 py-0.5 rounded-full">{m.date}</span>
                </div>
                <h4 className="font-bold text-sm text-[#1F192F] font-heading">
                  "{m.title}"
                </h4>
                <p className="text-xs text-[#4A4458] leading-relaxed">
                  {m.summary}
                </p>
              </div>
            ))}
          </div>
        </div>

      </div>

      {/* Lightbox Modal for Certificate Preview */}
      {selectedAward && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl max-w-lg w-full p-6 relative space-y-4">
            <div className="flex items-center justify-between border-b pb-3">
              <h3 className="font-bold text-lg text-[#1F192F]">{selectedAward.title}</h3>
              <button
                onClick={() => setSelectedAward(null)}
                className="p-2 text-gray-500 hover:text-black rounded-full hover:bg-gray-100 cursor-pointer min-h-[48px] min-w-[48px] flex items-center justify-center"
              >
                <X className="w-6 h-6" />
              </button>
            </div>

            <div className="rounded-2xl overflow-hidden border border-purple-100 shadow-md">
              <img
                src={selectedAward.image}
                alt={selectedAward.title}
                className="w-full h-64 object-cover"
              />
            </div>

            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold text-[#6D28D9] bg-purple-100 px-3 py-1 rounded-full">
                  {selectedAward.organization}
                </span>
                <span className="text-xs font-bold text-gray-500">Year: {selectedAward.year}</span>
              </div>
              <p className="text-sm text-[#4A4458] leading-relaxed">
                {selectedAward.description}
              </p>
            </div>

            <button
              onClick={() => setSelectedAward(null)}
              className="w-full py-3 rounded-full gradient-purple-btn text-white font-bold text-xs"
            >
              Close Window
            </button>
          </div>
        </div>
      )}
    </section>
  );
};
