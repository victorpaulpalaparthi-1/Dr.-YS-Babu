import React from 'react';
import { Calendar, MessageCircle, Award, Heart, CheckCircle2, Shield, Sparkles, ArrowRight, Activity, Users, Star } from 'lucide-react';
import { CLINIC_CONTACT, DOCTOR_PROFILE } from '../data/clinicData';

interface HeroSectionProps {
  onBookAppointment: () => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({ onBookAppointment }) => {
  return (
    <section className="relative overflow-hidden bg-[#FDFCFB] pt-8 pb-16 lg:pt-12 lg:pb-24 border-b border-purple-50">
      {/* Decorative Blur Backgrounds */}
      <div className="absolute top-[-100px] right-[-100px] w-[500px] h-[500px] bg-[#F5F3FF] rounded-full blur-3xl opacity-60 z-0 pointer-events-none" />
      <div className="absolute bottom-[-50px] left-[-50px] w-[300px] h-[300px] bg-[#FEF2F2] rounded-full blur-3xl opacity-40 z-0 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          
          {/* Left Hero Copy - 7 Columns */}
          <div className="lg:col-span-7 space-y-6 text-left">
            {/* Top Eyebrow Tag */}
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-purple-50 border border-purple-100 text-[#582C83] text-xs font-bold tracking-wider uppercase">
              <span className="w-2 h-2 bg-green-500 rounded-full animate-pulse" />
              <span>30+ Years Legacy in Vijayawada • Evidence-Based Care</span>
            </div>

            {/* Main Headline */}
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-[#2D2D2D] tracking-tight leading-[1.1] font-display">
              Start Your Journey to <br />
              <span className="text-[#582C83]">Parenthood</span> Naturally.
            </h1>

            {/* Supporting Copy */}
            <p className="text-base sm:text-lg text-gray-600 leading-relaxed max-w-2xl font-sans">
              Evidence-based allopathic medical management focused on helping you achieve natural pregnancy without surgery or IVF whenever medically appropriate. Compassion meets 30 years of clinical expertise.
            </p>

            {/* Action Buttons */}
            <div className="flex flex-wrap items-center gap-4 pt-2">
              <button
                onClick={onBookAppointment}
                className="px-8 py-4 bg-[#582C83] hover:bg-[#48236E] text-white rounded-full font-bold shadow-xl shadow-purple-200 transition-all flex items-center gap-3 min-h-[48px] cursor-pointer hover:scale-105"
              >
                <Calendar className="w-5 h-5" />
                <span>Schedule Free Consultation</span>
                <ArrowRight className="w-4 h-4" />
              </button>

              <a
                href={`https://wa.me/${CLINIC_CONTACT.whatsappNumber}?text=Hello%20Dr.%20Y.S.%20Babu%20Clinic,%20I%20would%20like%20to%20enquire%20about%20natural%20fertility%20treatment.`}
                target="_blank"
                rel="noopener noreferrer"
                className="px-8 py-4 border-2 border-purple-100 bg-white text-[#582C83] hover:bg-purple-50 rounded-full font-bold transition-colors flex items-center gap-2.5 min-h-[48px] cursor-pointer"
              >
                <MessageCircle className="w-5 h-5 text-emerald-600" />
                <span>WhatsApp Now</span>
              </a>
            </div>

            {/* Trust Indicators Ribbon */}
            <div className="pt-8 flex flex-wrap items-center gap-6 sm:gap-8 border-t border-purple-100">
              <div className="flex flex-col">
                <span className="text-2xl sm:text-3xl font-extrabold text-[#582C83]">15,000+</span>
                <span className="text-[11px] text-gray-500 uppercase tracking-wider font-semibold">Natural Pregnancies</span>
              </div>
              <div className="hidden sm:block w-[1px] h-10 bg-gray-200" />
              <div className="flex flex-col">
                <span className="text-2xl sm:text-3xl font-extrabold text-[#582C83]">30+ Years</span>
                <span className="text-[11px] text-gray-500 uppercase tracking-wider font-semibold">Clinical Experience</span>
              </div>
              <div className="hidden sm:block w-[1px] h-10 bg-gray-200" />
              <div className="flex flex-col">
                <span className="text-2xl sm:text-3xl font-extrabold text-[#582C83]">4.9 / 5</span>
                <span className="text-[11px] text-gray-500 uppercase tracking-wider font-semibold">1,840+ Patient Reviews</span>
              </div>
            </div>

          </div>

          {/* Right Hero Image Composition - Organic Shapes */}
          <div className="lg:col-span-5 relative flex justify-center">
            
            <div className="relative w-full max-w-md">
              {/* Doctor Portrait Card in Organic Frame */}
              <div className="relative w-full aspect-[4/5] rounded-[50px] sm:rounded-[60px] overflow-hidden shadow-2xl z-10 bg-gray-100 border-4 border-white">
                <img
                  src="/dr-ys-babu.jpg"
                  alt="Dr. Y.S. Babu - Infertility Specialist Vijayawada"
                  className="w-full h-full object-cover object-top hover:scale-105 transition-transform duration-500"
                  loading="eager"
                />
                
                <div className="absolute inset-0 bg-gradient-to-t from-[#582C83]/80 via-transparent to-transparent flex flex-col justify-end p-6 text-white">
                  <div className="font-extrabold text-xl font-heading">
                    Dr. Yakkati Sudhakar Babu
                  </div>
                  <div className="text-xs text-purple-200 font-medium">
                    MBBS, DGO • Senior Infertility Specialist
                  </div>
                </div>
              </div>

              {/* Floating Sleek Info Card */}
              <div className="absolute -bottom-6 -left-4 sm:-left-8 bg-white p-5 rounded-3xl shadow-xl z-20 border border-purple-50 max-w-[240px]">
                <div className="flex items-center gap-3 mb-2">
                  <div className="w-10 h-10 bg-[#EDE9FE] rounded-full flex items-center justify-center text-[#582C83]">
                    <Shield className="w-5 h-5 text-[#582C83]" />
                  </div>
                  <span className="font-bold text-sm text-[#2D2D2D]">Evidence Based Care</span>
                </div>
                <p className="text-[11px] text-gray-500 leading-snug">
                  Tailored medical management without unnecessary interventions.
                </p>
              </div>

              {/* Floating Stat Badge - Top Right */}
              <div className="absolute -top-4 -right-2 bg-white px-4 py-2.5 rounded-full shadow-lg border border-purple-100 z-20 flex items-center gap-2">
                <Heart className="w-4 h-4 text-rose-500 fill-current" />
                <span className="text-xs font-bold text-[#582C83]">98% Success Rate</span>
              </div>

            </div>

          </div>

        </div>
      </div>
    </section>
  );
};
