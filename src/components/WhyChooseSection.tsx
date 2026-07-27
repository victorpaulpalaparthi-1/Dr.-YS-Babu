import React from 'react';
import { Award, HeartHandshake, ShieldCheck, Truck, Coins, Microscope, ArrowRight, Sparkles, CheckCircle } from 'lucide-react';
import { DOCTOR_PROFILE, CLINIC_CONTACT } from '../data/clinicData';

interface WhyChooseSectionProps {
  onBookAppointment: () => void;
}

export const WhyChooseSection: React.FC<WhyChooseSectionProps> = ({ onBookAppointment }) => {
  const pillars = [
    {
      icon: Award,
      title: "30+ Years Medical Experience",
      badge: "Clinical Mastery",
      desc: "Over three decades of dedicated practice as a Senior Gynecologist & Infertility Specialist (MBBS, DGO), trusted across Andhra Pradesh and Telangana.",
      highlight: "Over 30 Years"
    },
    {
      icon: HeartHandshake,
      title: "15,000+ Natural Pregnancies",
      badge: "Proven Outcome",
      desc: "A legendary clinical record of helping more than 15,000 couples conceive naturally without surgery or IVF whenever medically feasible.",
      highlight: "15,000+ Babies"
    },
    {
      icon: Microscope,
      title: "Evidence-Based Medical Care",
      badge: "Allopathic Precision",
      desc: "Scientific hormone profiling, pelvic ultrasound monitoring, and seminal analysis to treat root-cause physiological barriers with targeted medicines.",
      highlight: "Zero Guesswork"
    },
    {
      icon: Coins,
      title: "Affordable & Ethical Care",
      badge: "Honest Pricing",
      desc: "Transparent consultation and prescription costs. We ensure top-tier medical care without burdensome financial stress or hidden lab markups.",
      highlight: "Fraction of IVF Cost"
    },
    {
      icon: Truck,
      title: "Courier Medicine Support",
      badge: "Doorstep Delivery",
      desc: "Outstation patients across India and overseas receive video tele-consultations with Dr. Babu and genuine prescribed medicines delivered via fast courier.",
      highlight: "Pan-India & Global"
    },
    {
      icon: ShieldCheck,
      title: "Zero-Surgery First Principle",
      badge: "Non-Invasive",
      desc: "We prioritize non-surgical therapeutic regimens for tubal blockage, PCOS, varicoceles, and low sperm count before considering invasive procedures.",
      highlight: "Non-Invasive Focus"
    }
  ];

  return (
    <section className="py-16 sm:py-24 bg-[#FAF8FC] relative overflow-hidden">
      
      {/* Background Soft Blobs */}
      <div className="absolute top-1/4 right-0 w-96 h-96 bg-purple-100/60 rounded-full blur-3xl pointer-events-none -z-10" />
      <div className="absolute bottom-10 left-0 w-80 h-80 bg-pink-100/50 rounded-full blur-3xl pointer-events-none -z-10" />

      <div className="max-w-7xl mx-auto px-4 sm:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-purple-50 border border-purple-100 text-[#582C83] text-xs font-bold uppercase tracking-wider">
            <Sparkles className="w-4 h-4 text-[#7C3AED]" />
            <span>Why Couples Trust Dr. Y.S. Babu Clinic</span>
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-[#2D2D2D] tracking-tight font-display">
            The Gold Standard in <br />
            <span className="text-[#582C83]">Natural Infertility Treatment</span>
          </h2>
          <p className="text-base sm:text-lg text-gray-600">
            Combining 30+ years of clinical wisdom with compassionate patient care in Vijayawada.
          </p>
        </div>

        {/* 6 Value Pillars Bento Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
          {pillars.map((item, idx) => {
            const Icon = item.icon;
            return (
              <div
                key={idx}
                className="bg-white rounded-3xl p-6 sm:p-8 card-shadow-md border border-purple-100/80 hover:border-purple-200 hover:-translate-y-1.5 transition-all duration-300 relative group flex flex-col justify-between"
              >
                <div>
                  {/* Top Badge & Icon */}
                  <div className="flex items-center justify-between mb-6">
                    <div className="w-14 h-14 rounded-2xl bg-purple-50 text-[#582C83] group-hover:bg-[#582C83] group-hover:text-white transition-colors duration-300 flex items-center justify-center font-bold shadow-sm">
                      <Icon className="w-7 h-7" />
                    </div>
                    <span className="text-[11px] font-bold tracking-wider uppercase px-3 py-1 rounded-full bg-purple-100/70 text-[#582C83]">
                      {item.badge}
                    </span>
                  </div>

                  {/* Title */}
                  <h3 className="text-xl font-extrabold text-[#2D2D2D] font-heading mb-3 group-hover:text-[#582C83] transition-colors">
                    {item.title}
                  </h3>

                  {/* Description */}
                  <p className="text-sm text-gray-600 leading-relaxed mb-6 font-sans">
                    {item.desc}
                  </p>
                </div>

                {/* Bottom Highlight */}
                <div className="pt-4 border-t border-purple-50 flex items-center justify-between">
                  <span className="text-xs font-bold text-emerald-700 flex items-center gap-1.5">
                    <CheckCircle className="w-4 h-4 text-emerald-600" />
                    {item.highlight}
                  </span>
                  <span className="text-xs font-semibold text-purple-400 group-hover:text-[#582C83] transition-colors flex items-center gap-1">
                    Learn More <ArrowRight className="w-3.5 h-3.5" />
                  </span>
                </div>
              </div>
            );
          })}
        </div>

        {/* Banner Callout for Outstation & Courier Medicine */}
        <div className="mt-16 bg-gradient-to-r from-[#1F192F] via-[#2D263D] to-[#1F192F] rounded-3xl p-8 sm:p-10 text-white shadow-2xl relative overflow-hidden">
          <div className="absolute top-0 right-0 w-80 h-80 bg-purple-600/20 rounded-full blur-3xl pointer-events-none" />
          
          <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-8 space-y-3">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/20 text-emerald-300 text-xs font-bold border border-emerald-500/30">
                <Truck className="w-4 h-4" />
                <span>Pan-India & International Courier Medicine</span>
              </div>
              <h3 className="text-2xl sm:text-3xl font-extrabold font-heading text-white">
                Cannot Visit Vijayawada Clinic in Person?
              </h3>
              <p className="text-sm sm:text-base text-purple-200 leading-relaxed max-w-2xl">
                We provide full video tele-consultations with Dr. Y.S. Babu. Scanned reports are reviewed online, and prescribed medications are dispatched to your doorstep via insured express courier.
              </p>
            </div>

            <div className="lg:col-span-4 flex flex-col sm:flex-row lg:flex-col gap-3 justify-end">
              <button
                onClick={onBookAppointment}
                className="gradient-purple-btn text-white text-sm font-bold px-6 py-3.5 rounded-full transition-all text-center cursor-pointer min-h-[48px] shadow-lg"
              >
                Book Video Tele-Consultation
              </button>
              <a
                href={`https://wa.me/${CLINIC_CONTACT.whatsappNumber}?text=Hello%20Dr.%20Babu,%20I%20would%20like%20to%20enquire%20about%20Courier%20Medicine%20Support.`}
                target="_blank"
                rel="noopener noreferrer"
                className="bg-white/10 hover:bg-white/20 text-white text-sm font-bold px-6 py-3.5 rounded-full transition-all text-center border border-white/20 min-h-[48px] flex items-center justify-center gap-2"
              >
                <span>WhatsApp Courier Team</span>
              </a>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
};
