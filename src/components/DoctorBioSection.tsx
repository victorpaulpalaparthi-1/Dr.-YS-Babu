import React from 'react';
import { DOCTOR_PROFILE, CLINIC_CONTACT } from '../data/clinicData';
import { Award, BookOpen, Heart, CheckCircle2, Sparkles, MapPin, Calendar, ArrowRight } from 'lucide-react';

interface DoctorBioSectionProps {
  onBookAppointment: () => void;
}

export const DoctorBioSection: React.FC<DoctorBioSectionProps> = ({ onBookAppointment }) => {
  return (
    <section id="doctor" className="py-16 sm:py-24 bg-white relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-8">
        
        {/* Main Grid: Text Left, Image Right */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Left Text Column - 7 Columns */}
          <div className="lg:col-span-7 space-y-6">
            
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-purple-50 border border-purple-100 text-[#582C83] text-xs font-bold uppercase tracking-wider">
              <Sparkles className="w-4 h-4 text-[#7C3AED]" />
              <span>Meet Your Doctor</span>
            </div>

            <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-[#2D2D2D] tracking-tight font-display">
              Dr. Yakkati Sudhakar Babu <br />
              <span className="text-[#582C83]">MBBS, DGO</span>
            </h2>

            <div className="flex flex-wrap items-center gap-3 text-xs sm:text-sm font-semibold text-[#582C83]">
              <span className="px-3.5 py-1.5 rounded-full bg-purple-50 border border-purple-100">Senior Gynecologist</span>
              <span className="px-3.5 py-1.5 rounded-full bg-purple-50 border border-purple-100">Infertility Specialist</span>
              <span className="px-3.5 py-1.5 rounded-full bg-emerald-50 text-emerald-800 border border-emerald-100">30+ Years Experience</span>
            </div>

            <p className="text-base text-gray-600 leading-relaxed font-sans">
              {DOCTOR_PROFILE.bio}
            </p>

            {/* Mission Callout Card */}
            <div className="p-5 rounded-2xl bg-[#FDFCFB] border-l-4 border-[#582C83] space-y-2 card-shadow-sm border border-purple-50">
              <div className="flex items-center gap-2 text-xs font-bold text-[#582C83] uppercase tracking-wider">
                <Heart className="w-4 h-4 fill-current text-rose-500" />
                <span>Doctor's Clinical Mission</span>
              </div>
              <p className="text-sm font-medium text-[#2D2D2D] italic font-sans leading-relaxed">
                "{DOCTOR_PROFILE.mission}"
              </p>
            </div>

            {/* Books & Publications */}
            <div className="space-y-3 pt-2">
              <h3 className="text-lg font-bold text-[#1F192F] font-heading flex items-center gap-2">
                <BookOpen className="w-5 h-5 text-[#6D28D9]" />
                <span>Books & Patient Education Publications</span>
              </h3>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {DOCTOR_PROFILE.books.map((b, idx) => (
                  <div key={idx} className="p-4 rounded-2xl border border-purple-100 bg-[#FAF8FC]">
                    <div className="flex items-center justify-between text-xs font-bold text-[#6D28D9] mb-1">
                      <span>{b.title}</span>
                      <span className="bg-purple-100 px-2 py-0.5 rounded-full text-[10px]">{b.year}</span>
                    </div>
                    <p className="text-xs text-[#4A4458] leading-relaxed">
                      {b.desc}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {/* Community Work Highlights */}
            <div className="space-y-2 pt-2">
              <h4 className="text-sm font-bold text-[#1F192F] uppercase tracking-wider">
                Community & Charitable Initiatives:
              </h4>
              <ul className="space-y-2">
                {DOCTOR_PROFILE.communityWork.map((work, idx) => (
                  <li key={idx} className="flex items-start gap-2 text-xs text-[#4A4458] font-medium">
                    <CheckCircle2 className="w-4 h-4 text-emerald-600 flex-shrink-0 mt-0.5" />
                    <span>{work}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="pt-4">
              <button
                onClick={onBookAppointment}
                className="bg-[#582C83] hover:bg-[#48236E] text-white font-bold text-sm px-8 py-3.5 rounded-full transition-all flex items-center gap-2 min-h-[48px] shadow-lg shadow-purple-200 cursor-pointer hover:scale-105"
              >
                <Calendar className="w-4 h-4" />
                <span>Book In-Person OPD Appointment</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>

          </div>

          {/* Right Image Frame Column - 5 Columns */}
          <div className="lg:col-span-5 relative">
            <div className="relative rounded-[36px] overflow-hidden border-4 border-purple-100 shadow-2xl bg-gradient-to-b from-purple-50 to-white p-3">
              <div className="relative rounded-[28px] overflow-hidden">
                <img
                  src="/dr-ys-babu.jpg"
                  alt="Dr. Yakkati Sudhakar Babu - Lead Fertility Specialist Vijayawada"
                  className="w-full h-[500px] object-cover object-top hover:scale-105 transition-transform duration-700"
                  loading="lazy"
                />

                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#1F192F] via-[#1F192F]/80 to-transparent p-6 text-white">
                  <h3 className="font-extrabold text-xl font-heading">Dr. Y.S. Babu</h3>
                  <p className="text-xs text-purple-200">Lead Specialist • Vijayawada OPD</p>
                  <div className="mt-3 flex items-center justify-between text-xs pt-3 border-t border-purple-800/60">
                    <span className="flex items-center gap-1">
                      <MapPin className="w-3.5 h-3.5 text-purple-300" />
                      Vijayawada, AP
                    </span>
                    <span className="text-emerald-400 font-bold">15,000+ Conception Success</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Experience Floating Badge */}
            <div className="absolute -bottom-6 -left-6 bg-white p-4 rounded-2xl shadow-xl border border-purple-100 flex items-center gap-3">
              <div className="w-12 h-12 rounded-xl bg-purple-100 text-[#6D28D9] flex items-center justify-center font-extrabold">
                <Award className="w-6 h-6" />
              </div>
              <div>
                <div className="text-xs text-gray-500 font-bold uppercase">Dedicated Career</div>
                <div className="text-base font-extrabold text-[#1F192F]">30+ Years Wisdom</div>
              </div>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
};
