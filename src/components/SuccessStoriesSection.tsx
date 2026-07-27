import React, { useState } from 'react';
import { TESTIMONIALS } from '../data/clinicData';
import { Testimonial } from '../types';
import { Star, Play, Quote, Heart, MapPin, CheckCircle2, Trophy, Baby, Users, Calendar, X } from 'lucide-react';

export const SuccessStoriesSection: React.FC = () => {
  const [selectedVideo, setSelectedVideo] = useState<string | null>(null);

  const stats = [
    { label: "Natural Babies Delivered", value: "15,240+", icon: Baby, color: "text-purple-600", bg: "bg-purple-100" },
    { label: "Years Clinical Practice", value: "30+ Years", icon: Calendar, color: "text-emerald-600", bg: "bg-emerald-100" },
    { label: "Patient Satisfaction", value: "98.4%", icon: Heart, color: "text-rose-600", bg: "bg-rose-100" },
    { label: "Google Review Rating", value: "4.9 / 5.0", icon: Star, color: "text-amber-500", bg: "bg-amber-100" },
  ];

  const babyWall = [
    { img: "https://images.unsplash.com/photo-1555252333-9f8e92e65df9?auto=format&fit=crop&q=80&w=400", name: "Baby Mokshith", location: "Guntur" },
    { img: "https://images.unsplash.com/photo-1519689680058-324335c77eba?auto=format&fit=crop&q=80&w=400", name: "Baby Sahasra", location: "Vijayawada" },
    { img: "https://images.unsplash.com/photo-1544126592-807ade215a0b?auto=format&fit=crop&q=80&w=400", name: "Baby Reyansh", location: "Hyderabad" },
    { img: "https://images.unsplash.com/photo-1515488042361-ee00e0ddd4e4?auto=format&fit=crop&q=80&w=400", name: "Twins Aadvik & Ananya", location: "Eluru" },
  ];

  return (
    <section id="testimonials" className="py-16 sm:py-24 bg-white relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-rose-50 border border-rose-100 text-rose-700 text-xs font-bold uppercase tracking-wider">
            <Heart className="w-4 h-4 text-rose-500 fill-current" />
            <span>Stories of Hope & Conception</span>
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-[#2D2D2D] tracking-tight font-display">
            Over 15,000 Happy Families <br />
            <span className="text-[#582C83]">Conceived Naturally</span>
          </h2>
          <p className="text-base sm:text-lg text-gray-600">
            Real couples who overcame infertility challenges with Dr. Y.S. Babu’s evidence-based natural treatment.
          </p>
        </div>

        {/* Live Counter Statistics Bar */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 mb-16">
          {stats.map((stat, idx) => {
            const Icon = stat.icon;
            return (
              <div
                key={idx}
                className="bg-[#FAF8FC] p-6 rounded-3xl border border-purple-100 text-center card-shadow-sm hover:card-shadow-md transition-all"
              >
                <div className={`w-12 h-12 rounded-2xl ${stat.bg} ${stat.color} flex items-center justify-center mx-auto mb-3 font-bold`}>
                  <Icon className="w-6 h-6" />
                </div>
                <div className="text-2xl sm:text-3xl font-extrabold text-[#1F192F] font-heading">
                  {stat.value}
                </div>
                <div className="text-xs text-gray-600 font-semibold mt-1">
                  {stat.label}
                </div>
              </div>
            );
          })}
        </div>

        {/* Testimonials Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-16">
          {TESTIMONIALS.map((t) => (
            <div
              key={t.id}
              className="bg-[#FAF8FC] rounded-3xl p-6 sm:p-8 border border-purple-100 card-shadow-md hover:card-shadow-lg transition-all duration-300 relative flex flex-col justify-between"
            >
              <div>
                {/* Top Patient Info */}
                <div className="flex items-start justify-between gap-4 mb-6">
                  <div className="flex items-center gap-4">
                    <div className="relative">
                      <img
                        src={t.thumbnail}
                        alt={t.patientNames}
                        className="w-14 h-14 rounded-2xl object-cover ring-2 ring-purple-200"
                        loading="lazy"
                      />
                      {t.videoUrl && (
                        <button
                          onClick={() => setSelectedVideo(t.videoUrl || '')}
                          className="absolute -bottom-1 -right-1 w-6 h-6 rounded-full bg-[#582C83] text-white flex items-center justify-center shadow-md hover:scale-110 transition-transform cursor-pointer"
                          title="Watch Video Story"
                        >
                          <Play className="w-3 h-3 fill-current ml-0.5" />
                        </button>
                      )}
                    </div>

                    <div>
                      <h3 className="font-extrabold text-lg text-[#2D2D2D] font-heading">
                        {t.patientNames}
                      </h3>
                      <div className="flex items-center gap-2 text-xs text-gray-600 font-medium mt-0.5">
                        <span className="flex items-center gap-1 text-[#582C83] font-semibold">
                          <MapPin className="w-3 h-3" />
                          {t.location}
                        </span>
                        <span>•</span>
                        <span>{t.duration}</span>
                      </div>
                    </div>
                  </div>

                  {/* Rating Stars */}
                  <div className="flex text-amber-400">
                    {[...Array(t.rating)].map((_, i) => (
                      <Star key={i} className="w-4 h-4 fill-current" />
                    ))}
                  </div>
                </div>

                {/* Condition Badge */}
                <div className="inline-block px-3 py-1 rounded-full bg-purple-50 text-[#582C83] font-bold text-xs mb-4 border border-purple-100">
                  Medical Case: {t.condition}
                </div>

                {/* Story Copy */}
                <div className="relative text-sm text-gray-600 leading-relaxed italic font-sans mb-6">
                  <Quote className="w-8 h-8 text-purple-200/80 absolute -top-3 -left-2 -z-1" />
                  "{t.story}"
                </div>
              </div>

              {/* Bottom Baby Outcome Badge */}
              <div className="pt-4 border-t border-purple-100 flex items-center justify-between">
                <div className="flex items-center gap-2 text-xs font-extrabold text-emerald-700 bg-emerald-50 px-3 py-1.5 rounded-full border border-emerald-100">
                  <Baby className="w-4 h-4 text-emerald-600" />
                  <span>{t.babyName}</span>
                </div>

                {t.videoUrl && (
                  <button
                    onClick={() => setSelectedVideo(t.videoUrl || '')}
                    className="text-xs font-bold text-[#582C83] hover:underline flex items-center gap-1 cursor-pointer"
                  >
                    <Play className="w-3 h-3 fill-current" />
                    <span>Watch Video</span>
                  </button>
                )}
              </div>
            </div>
          ))}
        </div>

        {/* Baby Photo Wall Gallery */}
        <div className="bg-[#FAF8FC] rounded-3xl p-8 border border-purple-100 space-y-6">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4 text-center sm:text-left">
            <div>
              <h3 className="text-xl sm:text-2xl font-extrabold text-[#1F192F] font-heading">
                The Miracle Baby Wall
              </h3>
              <p className="text-xs sm:text-sm text-[#4A4458]">
                A glimpse of babies born naturally through Dr. Y.S. Babu’s treatments.
              </p>
            </div>
            <div className="flex items-center gap-2 text-xs font-bold text-[#6D28D9] bg-purple-100 px-4 py-2 rounded-full">
              <Baby className="w-4 h-4" />
              <span>15,000+ Happy Families</span>
            </div>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
            {babyWall.map((b, idx) => (
              <div key={idx} className="relative rounded-2xl overflow-hidden group shadow-md">
                <img
                  src={b.img}
                  alt={b.name}
                  className="w-full h-40 sm:h-48 object-cover group-hover:scale-110 transition-transform duration-500"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent flex items-end p-3">
                  <div className="text-white text-xs">
                    <p className="font-bold">{b.name}</p>
                    <p className="text-[10px] text-gray-300">{b.location}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>

      {/* Video Modal Preview */}
      {selectedVideo && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl max-w-2xl w-full p-6 relative space-y-4">
            <div className="flex items-center justify-between border-b pb-3">
              <h3 className="font-bold text-lg text-[#1F192F]">Patient Success Story Video</h3>
              <button
                onClick={() => setSelectedVideo(null)}
                className="p-2 text-gray-500 hover:text-black rounded-full hover:bg-gray-100 cursor-pointer min-h-[48px] min-w-[48px] flex items-center justify-center"
              >
                <X className="w-6 h-6" />
              </button>
            </div>

            <div className="aspect-video bg-black rounded-2xl overflow-hidden flex items-center justify-center relative">
              <div className="text-center text-white space-y-3 p-6">
                <div className="w-16 h-16 rounded-full bg-[#6D28D9] text-white flex items-center justify-center mx-auto shadow-lg animate-pulse">
                  <Play className="w-8 h-8 fill-current ml-1" />
                </div>
                <h4 className="font-bold text-lg">Patient Video Story Loaded</h4>
                <p className="text-xs text-gray-300 max-w-md mx-auto">
                  Natural conception achieved after 6 years of marriage under Dr. Y.S. Babu’s allopathic treatment.
                </p>
              </div>
            </div>

            <div className="text-center pt-2">
              <button
                onClick={() => setSelectedVideo(null)}
                className="px-6 py-2.5 rounded-full bg-purple-100 text-[#6D28D9] font-bold text-xs hover:bg-purple-200"
              >
                Close Video
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
