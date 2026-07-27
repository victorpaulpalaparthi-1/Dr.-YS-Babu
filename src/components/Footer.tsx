import React from 'react';
import { Logo } from './Logo';
import { CLINIC_CONTACT } from '../data/clinicData';
import { MapPin, Phone, Mail, Clock, MessageCircle, Heart, Shield, ExternalLink, ArrowUp } from 'lucide-react';

interface FooterProps {
  onNavigatePage?: (pageId: string) => void;
}

export const Footer: React.FC<FooterProps> = ({ onNavigatePage }) => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleLinkClick = (pageId: string) => {
    if (onNavigatePage) {
      onNavigatePage(pageId);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  return (
    <footer className="bg-[#1F192F] text-white pt-16 pb-12 border-t border-purple-900/50 relative overflow-hidden">
      
      {/* Background Subtle Gradient */}
      <div className="absolute top-0 right-1/4 w-96 h-96 bg-purple-900/20 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-8">
        
        {/* Main Footer Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 pb-12 border-b border-purple-900/60">
          
          {/* Col 1: Clinic Identity & Ethos - 4 Cols */}
          <div className="lg:col-span-4 space-y-4">
            <Logo variant="white" />

            <p className="text-xs sm:text-sm text-purple-200/80 leading-relaxed pt-2 font-sans">
              Dr. Y.S. Babu Trust Clinic is Vijayawada's premier allopathic fertility centre. Led by senior specialist Dr. Yakkati Sudhakar Babu (MBBS, DGO), we specialize in evidence-based natural pregnancy management without surgery or IVF whenever medically feasible.
            </p>

            <div className="pt-2 flex items-center gap-3">
              <span className="text-xs font-bold text-emerald-400 bg-emerald-950/80 border border-emerald-800/80 px-3 py-1 rounded-full">
                ✓ 30+ Yrs Clinical Practice
              </span>
              <span className="text-xs font-bold text-purple-200 bg-[#582C83]/60 border border-purple-800/60 px-3 py-1 rounded-full">
                ✓ 15,000+ Natural Conceives
              </span>
            </div>
          </div>

          {/* Col 2: Quick Links - 2 Cols */}
          <div className="lg:col-span-2 space-y-3">
            <h4 className="font-extrabold text-sm text-white font-heading uppercase tracking-wider text-purple-300">
              Quick Navigation
            </h4>
            <ul className="space-y-2 text-xs text-purple-200/80 font-medium">
              <li><button onClick={() => handleLinkClick('home')} className="hover:text-white transition-colors cursor-pointer text-left">Home</button></li>
              <li><button onClick={() => handleLinkClick('about-dr-ys-babu')} className="hover:text-white transition-colors cursor-pointer text-left">About Dr. Y.S. Babu</button></li>
              <li><button onClick={() => handleLinkClick('treatments-overview')} className="hover:text-white transition-colors cursor-pointer text-left">Treatments Catalogue</button></li>
              <li><button onClick={() => handleLinkClick('patient-journey')} className="hover:text-white transition-colors cursor-pointer text-left">Patient Journey</button></li>
              <li><button onClick={() => handleLinkClick('success-stories')} className="hover:text-white transition-colors cursor-pointer text-left">Success Stories</button></li>
              <li><button onClick={() => handleLinkClick('blog')} className="hover:text-white transition-colors cursor-pointer text-left">Fertility Blog & Magazine</button></li>
              <li><button onClick={() => handleLinkClick('faqs-page')} className="hover:text-white transition-colors cursor-pointer text-left">Frequently Asked Questions</button></li>
              <li><button onClick={() => handleLinkClick('contact-us')} className="hover:text-white transition-colors cursor-pointer text-left">Contact Us</button></li>
              <li><button onClick={() => handleLinkClick('book-appointment')} className="hover:text-white transition-colors cursor-pointer text-left">Book Appointment</button></li>
            </ul>
          </div>

          {/* Col 3: Treatments Covered - 3 Cols */}
          <div className="lg:col-span-3 space-y-3">
            <h4 className="font-extrabold text-sm text-white font-heading uppercase tracking-wider text-purple-300">
              Clinical Specializations
            </h4>
            <ul className="space-y-2 text-xs text-purple-200/80 font-medium">
              <li><button onClick={() => handleLinkClick('pcos')} className="hover:text-white transition-colors cursor-pointer text-left">• PCOS / PCOD Reversal & Ovulation Care</button></li>
              <li><button onClick={() => handleLinkClick('tubal-block')} className="hover:text-white transition-colors cursor-pointer text-left">• Tubal Blockage Non-Surgical Clearance</button></li>
              <li><button onClick={() => handleLinkClick('male-infertility')} className="hover:text-white transition-colors cursor-pointer text-left">• Low Sperm Count & Motility Protocols</button></li>
              <li><button onClick={() => handleLinkClick('azoospermia')} className="hover:text-white transition-colors cursor-pointer text-left">• Azoospermia Zero Count Care</button></li>
              <li><button onClick={() => handleLinkClick('varicocele')} className="hover:text-white transition-colors cursor-pointer text-left">• Varicocele Non-Surgical Guidance</button></li>
              <li><button onClick={() => handleLinkClick('repeated-ivf-failure')} className="hover:text-white transition-colors cursor-pointer text-left">• Recovery After Repeated IVF Failures</button></li>
              <li><button onClick={() => handleLinkClick('pregnancy-care')} className="hover:text-white transition-colors cursor-pointer text-left">• Antenatal & Maternal-Fetal Pregnancy Care</button></li>
            </ul>
          </div>

          {/* Col 4: Contact & Location - 3 Cols */}
          <div className="lg:col-span-3 space-y-3">
            <h4 className="font-extrabold text-sm text-white font-heading uppercase tracking-wider text-purple-300">
              Clinic Address & OPD
            </h4>

            <div className="space-y-2.5 text-xs text-purple-200/90 font-sans">
              <div className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-purple-400 flex-shrink-0 mt-0.5" />
                <span>{CLINIC_CONTACT.address}</span>
              </div>

              <div className="flex items-start gap-2.5">
                <Phone className="w-4 h-4 text-emerald-400 flex-shrink-0 mt-0.5" />
                <div className="flex flex-col gap-1">
                  <a href={`tel:${CLINIC_CONTACT.phonePrimary.replace(/\s+/g, '')}`} className="hover:text-white">
                    {CLINIC_CONTACT.phonePrimary}
                  </a>
                  <a href={`tel:${CLINIC_CONTACT.phoneSecondary.replace(/\s+/g, '')}`} className="hover:text-white">
                    {CLINIC_CONTACT.phoneSecondary}
                  </a>
                </div>
              </div>

              <div className="flex items-center gap-2.5">
                <MessageCircle className="w-4 h-4 text-emerald-400 flex-shrink-0" />
                <a 
                  href={`https://wa.me/${CLINIC_CONTACT.whatsappNumber}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-white"
                >
                  WhatsApp: {CLINIC_CONTACT.whatsappFormatted}
                </a>
              </div>

              <div className="flex items-center gap-2.5">
                <Mail className="w-4 h-4 text-purple-400 flex-shrink-0" />
                <a href={`mailto:${CLINIC_CONTACT.email}`} className="hover:text-white">
                  {CLINIC_CONTACT.email}
                </a>
              </div>

              <div className="flex items-start gap-2.5">
                <Clock className="w-4 h-4 text-purple-400 flex-shrink-0 mt-0.5" />
                <span>{CLINIC_CONTACT.timings}</span>
              </div>

              <div className="text-[11px] text-amber-300 font-semibold pt-1">
                Consultation Fee: {CLINIC_CONTACT.consultationFee}
              </div>
            </div>

            {/* Google Maps & Social Links */}
            <div className="pt-3 space-y-2">
              <a
                href={CLINIC_CONTACT.googleMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-purple-900/80 hover:bg-purple-800 text-xs font-bold text-white border border-purple-700/60 transition-colors w-full justify-center"
              >
                <MapPin className="w-3.5 h-3.5 text-purple-300" />
                <span>Open Google Maps Directions</span>
                <ExternalLink className="w-3 h-3" />
              </a>

              <div className="flex items-center gap-2 pt-1">
                <a
                  href={CLINIC_CONTACT.youtubeClinic}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 inline-flex items-center justify-center gap-1.5 px-2.5 py-1.5 rounded-lg bg-red-900/40 hover:bg-red-800/60 border border-red-700/50 text-[11px] font-bold text-red-200 transition-colors"
                >
                  YouTube Channel
                </a>
                <a
                  href={CLINIC_CONTACT.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 inline-flex items-center justify-center gap-1.5 px-2.5 py-1.5 rounded-lg bg-pink-900/40 hover:bg-pink-800/60 border border-pink-700/50 text-[11px] font-bold text-pink-200 transition-colors"
                >
                  Instagram
                </a>
              </div>
            </div>
          </div>

        </div>

        {/* Medical Ethics & Legal Notice */}
        <div className="py-6 border-b border-purple-900/60 text-[11px] text-purple-300/70 leading-relaxed space-y-2">
          <p className="font-semibold text-purple-200">
            <strong>Medical Ethics Declaration:</strong> Dr. Y.S. Babu Trust Clinic is committed to evidence-based allopathic medical management. We never criticize IVF technology; IVF remains a valuable medical procedure for suitable candidates. Our clinic advocates natural, non-surgical treatment as the first medical choice wherever medically appropriate to help couples achieve natural pregnancy safely and affordably.
          </p>
        </div>

        {/* Copyright & Legal Links */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-purple-300/80">
          <div>
            © {new Date().getFullYear()} Dr. Y.S. Babu Trust Clinic, Vijayawada. All Rights Reserved.
          </div>

          <div className="flex flex-wrap items-center gap-4">
            <button onClick={() => handleLinkClick('privacy-policy')} className="hover:text-white transition-colors cursor-pointer">Privacy Policy</button>
            <span>•</span>
            <button onClick={() => handleLinkClick('terms-and-conditions')} className="hover:text-white transition-colors cursor-pointer">Terms & Conditions</button>
            <span>•</span>
            <button onClick={() => handleLinkClick('medical-disclaimer')} className="hover:text-white transition-colors cursor-pointer">Medical Disclaimer</button>
            <button
              onClick={scrollToTop}
              className="p-2.5 rounded-full bg-purple-900/80 hover:bg-purple-800 text-white transition-colors cursor-pointer min-h-[48px] min-w-[48px] flex items-center justify-center ml-2"
              aria-label="Scroll to top"
            >
              <ArrowUp className="w-4 h-4" />
            </button>
          </div>
        </div>

      </div>
    </footer>
  );
};
