import React, { useState, useEffect } from 'react';
import { Logo } from './Logo';
import { Phone, MessageCircle, Calendar, Menu, X, Clock, MapPin, ChevronRight } from 'lucide-react';
import { CLINIC_CONTACT } from '../data/clinicData';

interface NavbarProps {
  onBookAppointment: () => void;
  currentPage?: string;
  onNavigatePage?: (pageId: string) => void;
}

export const Navbar: React.FC<NavbarProps> = ({ onBookAppointment, currentPage = 'home', onNavigatePage }) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [treatmentsDropdownOpen, setTreatmentsDropdownOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleNavClick = (pageId: string, sectionHash?: string) => {
    setMobileMenuOpen(false);
    setTreatmentsDropdownOpen(false);

    if (onNavigatePage) {
      onNavigatePage(pageId);
    }

    if (pageId === 'home' && sectionHash) {
      setTimeout(() => {
        const el = document.querySelector(sectionHash);
        if (el) {
          el.scrollIntoView({ behavior: 'smooth' });
        }
      }, 50);
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  return (
    <header className="sticky top-0 z-50 w-full transition-all duration-300">
      {/* Top Announcement Bar */}
      <div className="bg-[#1F192F] text-white text-xs sm:text-sm py-2 px-4 sm:px-8 border-b border-purple-900/40">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-2">
          <div className="flex items-center gap-4 text-purple-200 text-xs sm:text-xs">
            <span className="flex items-center gap-1.5">
              <MapPin className="w-3.5 h-3.5 text-[#A78BFA]" />
              Prasadampadu, Vijayawada
            </span>
            <span className="hidden md:inline-block text-purple-700">•</span>
            <span className="hidden md:flex items-center gap-1.5">
              <Clock className="w-3.5 h-3.5 text-[#A78BFA]" />
              Mon - Sat: 9:00 AM - 5:00 PM
            </span>
          </div>

          <div className="flex items-center gap-4">
            <a
              href={`tel:${CLINIC_CONTACT.phonePrimary}`}
              className="flex items-center gap-1.5 text-white hover:text-purple-300 font-medium transition-colors min-h-[48px] px-2"
            >
              <Phone className="w-3.5 h-3.5 text-emerald-400" />
              <span>{CLINIC_CONTACT.phonePrimary}</span>
            </a>
            <a
              href={`https://wa.me/${CLINIC_CONTACT.whatsappNumber}?text=Hello%20Dr.%20Y.S.%20Babu%20Clinic,%20I%20would%20like%20to%20enquire%20about%20natural%20fertility%20treatment.`}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-1.5 text-emerald-400 hover:text-emerald-300 font-medium transition-colors min-h-[48px] px-2"
            >
              <MessageCircle className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">WhatsApp OPD</span>
            </a>
          </div>
        </div>
      </div>

      {/* Main Navbar */}
      <nav
        className={`w-full transition-all duration-300 ${
          isScrolled
            ? 'bg-white/80 backdrop-blur-md shadow-lg shadow-purple-100/50 py-3 border-b border-purple-100'
            : 'bg-white/40 backdrop-blur-md py-4 border-b border-purple-100'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-8 flex items-center justify-between">
          <button 
            onClick={() => handleNavClick('home')} 
            className="flex items-center gap-2 focus:outline-none min-h-[48px] cursor-pointer text-left"
          >
            <Logo />
          </button>

          {/* Desktop Nav Links */}
          <div className="hidden lg:flex items-center gap-5 xl:gap-7 text-xs sm:text-sm font-semibold text-gray-700">
            <button
              onClick={() => handleNavClick('home')}
              className={`hover:text-[#582C83] transition-colors py-2 relative cursor-pointer ${currentPage === 'home' ? 'text-[#582C83] font-bold' : ''}`}
            >
              Home
            </button>

            <button
              onClick={() => handleNavClick('about-dr-ys-babu')}
              className={`hover:text-[#582C83] transition-colors py-2 relative cursor-pointer ${currentPage === 'about-dr-ys-babu' ? 'text-[#582C83] font-bold' : ''}`}
            >
              About Dr. Babu
            </button>

            {/* Treatments Dropdown / Button */}
            <div className="relative group">
              <button
                onClick={() => handleNavClick('treatments-overview')}
                className={`hover:text-[#582C83] transition-colors py-2 relative cursor-pointer flex items-center gap-1 ${currentPage === 'treatments-overview' || currentPage.includes('infertility') || currentPage === 'pcos' ? 'text-[#582C83] font-bold' : ''}`}
              >
                <span>Treatments</span>
                <ChevronRight className="w-3.5 h-3.5 rotate-90" />
              </button>

              {/* Hover Dropdown Menu */}
              <div className="absolute top-full left-0 w-64 bg-white rounded-2xl shadow-xl border border-purple-100 p-2 hidden group-hover:block z-50 animate-fade-in">
                <button
                  onClick={() => handleNavClick('treatments-overview')}
                  className="w-full text-left px-3 py-2 rounded-xl text-xs font-bold text-[#582C83] hover:bg-purple-50 transition-colors"
                >
                  All Treatments Overview
                </button>
                <div className="h-px bg-purple-50 my-1" />
                <button onClick={() => handleNavClick('female-infertility')} className="w-full text-left px-3 py-2 rounded-xl text-xs font-medium text-gray-700 hover:bg-purple-50 hover:text-[#582C83]">Female Infertility</button>
                <button onClick={() => handleNavClick('male-infertility')} className="w-full text-left px-3 py-2 rounded-xl text-xs font-medium text-gray-700 hover:bg-purple-50 hover:text-[#582C83]">Male Infertility</button>
                <button onClick={() => handleNavClick('pcos')} className="w-full text-left px-3 py-2 rounded-xl text-xs font-medium text-gray-700 hover:bg-purple-50 hover:text-[#582C83]">PCOS & Ovulation</button>
                <button onClick={() => handleNavClick('tubal-block')} className="w-full text-left px-3 py-2 rounded-xl text-xs font-medium text-gray-700 hover:bg-purple-50 hover:text-[#582C83]">Tubal Block Reversal</button>
                <button onClick={() => handleNavClick('azoospermia')} className="w-full text-left px-3 py-2 rounded-xl text-xs font-medium text-gray-700 hover:bg-purple-50 hover:text-[#582C83]">Azoospermia Care</button>
                <button onClick={() => handleNavClick('varicocele')} className="w-full text-left px-3 py-2 rounded-xl text-xs font-medium text-gray-700 hover:bg-purple-50 hover:text-[#582C83]">Varicocele Protocol</button>
                <button onClick={() => handleNavClick('repeated-ivf-failure')} className="w-full text-left px-3 py-2 rounded-xl text-xs font-medium text-gray-700 hover:bg-purple-50 hover:text-[#582C83]">Repeated IVF Failure</button>
                <button onClick={() => handleNavClick('pregnancy-care')} className="w-full text-left px-3 py-2 rounded-xl text-xs font-medium text-gray-700 hover:bg-purple-50 hover:text-[#582C83]">Pregnancy Care</button>
              </div>
            </div>

            <button
              onClick={() => handleNavClick('patient-journey')}
              className={`hover:text-[#582C83] transition-colors py-2 relative cursor-pointer ${currentPage === 'patient-journey' ? 'text-[#582C83] font-bold' : ''}`}
            >
              Patient Journey
            </button>

            <button
              onClick={() => handleNavClick('success-stories')}
              className={`hover:text-[#582C83] transition-colors py-2 relative cursor-pointer ${currentPage === 'success-stories' ? 'text-[#582C83] font-bold' : ''}`}
            >
              Success Stories
            </button>

            <button
              onClick={() => handleNavClick('faqs-page')}
              className={`hover:text-[#582C83] transition-colors py-2 relative cursor-pointer ${currentPage === 'faqs-page' ? 'text-[#582C83] font-bold' : ''}`}
            >
              FAQ
            </button>

            <button
              onClick={() => handleNavClick('contact-us')}
              className={`hover:text-[#582C83] transition-colors py-2 relative cursor-pointer ${currentPage === 'contact-us' ? 'text-[#582C83] font-bold' : ''}`}
            >
              Contact Us
            </button>

            {/* More Recognition Dropdown */}
            <div className="relative group">
              <button
                className={`hover:text-[#582C83] transition-colors py-2 relative cursor-pointer flex items-center gap-1 ${['awards-recognition', 'media-coverage', 'books', 'outstation-patients'].includes(currentPage) ? 'text-[#582C83] font-bold' : ''}`}
              >
                <span>More</span>
                <ChevronRight className="w-3.5 h-3.5 rotate-90" />
              </button>

              <div className="absolute top-full right-0 w-60 bg-white rounded-2xl shadow-xl border border-purple-100 p-2 hidden group-hover:block z-50 animate-fade-in">
                <button onClick={() => handleNavClick('awards-recognition')} className="w-full text-left px-3 py-2 rounded-xl text-xs font-semibold text-gray-700 hover:bg-purple-50 hover:text-[#582C83]">Awards & Recognition</button>
                <button onClick={() => handleNavClick('media-coverage')} className="w-full text-left px-3 py-2 rounded-xl text-xs font-semibold text-gray-700 hover:bg-purple-50 hover:text-[#582C83]">Media & Press Coverage</button>
                <button onClick={() => handleNavClick('books')} className="w-full text-left px-3 py-2 rounded-xl text-xs font-semibold text-gray-700 hover:bg-purple-50 hover:text-[#582C83]">Books by Dr. Y.S. Babu</button>
                <button onClick={() => handleNavClick('outstation-patients')} className="w-full text-left px-3 py-2 rounded-xl text-xs font-semibold text-gray-700 hover:bg-purple-50 hover:text-[#582C83]">Outstation Patients</button>
              </div>
            </div>
          </div>

          {/* Desktop Right Action Buttons */}
          <div className="hidden lg:flex items-center gap-3">
            <a
              href={`https://wa.me/${CLINIC_CONTACT.whatsappNumber}`}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 px-5 py-2.5 rounded-full text-xs font-bold text-[#582C83] bg-purple-50 hover:bg-purple-100 border border-purple-100 transition-all min-h-[48px]"
            >
              <MessageCircle className="w-4 h-4 text-emerald-600" />
              <span>WhatsApp Now</span>
            </a>

            <button
              onClick={onBookAppointment}
              className="bg-[#582C83] hover:bg-[#48236E] text-white text-xs font-bold px-6 py-2.5 rounded-full shadow-lg shadow-purple-200 transition-all flex items-center gap-2 min-h-[48px] cursor-pointer"
            >
              <Calendar className="w-4 h-4" />
              <span>Book Appointment</span>
            </button>
          </div>

          {/* Mobile Menu Toggle */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="lg:hidden p-2 rounded-xl text-[#1F192F] hover:bg-purple-50 transition-colors focus:outline-none min-h-[48px] min-w-[48px] flex items-center justify-center cursor-pointer"
            aria-label="Toggle Navigation Menu"
          >
            {mobileMenuOpen ? <X className="w-6 h-6 text-[#6D28D9]" /> : <Menu className="w-6 h-6 text-[#1F192F]" />}
          </button>
        </div>
      </nav>

      {/* Mobile Drawer Navigation */}
      {mobileMenuOpen && (
        <div className="lg:hidden fixed inset-0 z-50 bg-[#1F192F]/60 backdrop-blur-sm transition-opacity">
          <div className="fixed inset-y-0 right-0 w-full max-w-sm bg-white shadow-2xl p-6 flex flex-col justify-between overflow-y-auto">
            <div>
              <div className="flex items-center justify-between pb-6 border-b border-purple-100">
                <Logo showSubtitle={false} />
                <button
                  onClick={() => setMobileMenuOpen(false)}
                  className="p-2 text-gray-500 hover:text-gray-900 rounded-full hover:bg-purple-50 min-h-[48px] min-w-[48px] flex items-center justify-center cursor-pointer"
                  aria-label="Close menu"
                >
                  <X className="w-6 h-6" />
                </button>
              </div>

              <div className="mt-6 flex flex-col space-y-1">
                <button
                  onClick={() => handleNavClick('home')}
                  className="flex items-center justify-between px-4 py-3 rounded-2xl text-base font-semibold text-[#1F192F] hover:bg-purple-50 hover:text-[#6D28D9] transition-colors min-h-[48px] text-left cursor-pointer"
                >
                  <span>Home</span>
                  <ChevronRight className="w-4 h-4 text-purple-300" />
                </button>

                <button
                  onClick={() => handleNavClick('about-dr-ys-babu')}
                  className="flex items-center justify-between px-4 py-3 rounded-2xl text-base font-semibold text-[#1F192F] hover:bg-purple-50 hover:text-[#6D28D9] transition-colors min-h-[48px] text-left cursor-pointer"
                >
                  <span>About Dr. Y.S. Babu</span>
                  <ChevronRight className="w-4 h-4 text-purple-300" />
                </button>

                <button
                  onClick={() => handleNavClick('treatments-overview')}
                  className="flex items-center justify-between px-4 py-3 rounded-2xl text-base font-semibold text-[#1F192F] hover:bg-purple-50 hover:text-[#6D28D9] transition-colors min-h-[48px] text-left cursor-pointer"
                >
                  <span>Treatments Catalogue</span>
                  <ChevronRight className="w-4 h-4 text-purple-300" />
                </button>

                <div className="pl-4 border-l-2 border-purple-100 space-y-1 py-1">
                  <button onClick={() => handleNavClick('female-infertility')} className="w-full text-left py-2 px-3 text-xs font-medium text-gray-700 hover:text-[#582C83]">Female Infertility</button>
                  <button onClick={() => handleNavClick('male-infertility')} className="w-full text-left py-2 px-3 text-xs font-medium text-gray-700 hover:text-[#582C83]">Male Infertility</button>
                  <button onClick={() => handleNavClick('pcos')} className="w-full text-left py-2 px-3 text-xs font-medium text-gray-700 hover:text-[#582C83]">PCOS & Ovulation</button>
                  <button onClick={() => handleNavClick('tubal-block')} className="w-full text-left py-2 px-3 text-xs font-medium text-gray-700 hover:text-[#582C83]">Tubal Block Reversal</button>
                  <button onClick={() => handleNavClick('azoospermia')} className="w-full text-left py-2 px-3 text-xs font-medium text-gray-700 hover:text-[#582C83]">Azoospermia Care</button>
                  <button onClick={() => handleNavClick('varicocele')} className="w-full text-left py-2 px-3 text-xs font-medium text-gray-700 hover:text-[#582C83]">Varicocele Protocol</button>
                  <button onClick={() => handleNavClick('repeated-ivf-failure')} className="w-full text-left py-2 px-3 text-xs font-medium text-gray-700 hover:text-[#582C83]">Repeated IVF Failure</button>
                  <button onClick={() => handleNavClick('pregnancy-care')} className="w-full text-left py-2 px-3 text-xs font-medium text-gray-700 hover:text-[#582C83]">Pregnancy Care</button>
                </div>

                <button
                  onClick={() => handleNavClick('patient-journey')}
                  className="flex items-center justify-between px-4 py-3 rounded-2xl text-base font-semibold text-[#1F192F] hover:bg-purple-50 hover:text-[#6D28D9] transition-colors min-h-[48px] text-left cursor-pointer"
                >
                  <span>Patient Journey</span>
                  <ChevronRight className="w-4 h-4 text-purple-300" />
                </button>

                <button
                  onClick={() => handleNavClick('success-stories')}
                  className="flex items-center justify-between px-4 py-3 rounded-2xl text-base font-semibold text-[#1F192F] hover:bg-purple-50 hover:text-[#6D28D9] transition-colors min-h-[48px] text-left cursor-pointer"
                >
                  <span>Success Stories</span>
                  <ChevronRight className="w-4 h-4 text-purple-300" />
                </button>

                <button
                  onClick={() => handleNavClick('faqs-page')}
                  className="flex items-center justify-between px-4 py-3 rounded-2xl text-base font-semibold text-[#1F192F] hover:bg-purple-50 hover:text-[#6D28D9] transition-colors min-h-[48px] text-left cursor-pointer"
                >
                  <span>Frequently Asked Questions</span>
                  <ChevronRight className="w-4 h-4 text-purple-300" />
                </button>

                <button
                  onClick={() => handleNavClick('contact-us')}
                  className="flex items-center justify-between px-4 py-3 rounded-2xl text-base font-semibold text-[#1F192F] hover:bg-purple-50 hover:text-[#6D28D9] transition-colors min-h-[48px] text-left cursor-pointer"
                >
                  <span>Contact Us</span>
                  <ChevronRight className="w-4 h-4 text-purple-300" />
                </button>

                <button
                  onClick={() => handleNavClick('awards-recognition')}
                  className="flex items-center justify-between px-4 py-3 rounded-2xl text-base font-semibold text-[#1F192F] hover:bg-purple-50 hover:text-[#6D28D9] transition-colors min-h-[48px] text-left cursor-pointer"
                >
                  <span>Awards & Recognition</span>
                  <ChevronRight className="w-4 h-4 text-purple-300" />
                </button>

                <button
                  onClick={() => handleNavClick('media-coverage')}
                  className="flex items-center justify-between px-4 py-3 rounded-2xl text-base font-semibold text-[#1F192F] hover:bg-purple-50 hover:text-[#6D28D9] transition-colors min-h-[48px] text-left cursor-pointer"
                >
                  <span>Media Coverage</span>
                  <ChevronRight className="w-4 h-4 text-purple-300" />
                </button>

                <button
                  onClick={() => handleNavClick('books')}
                  className="flex items-center justify-between px-4 py-3 rounded-2xl text-base font-semibold text-[#1F192F] hover:bg-purple-50 hover:text-[#6D28D9] transition-colors min-h-[48px] text-left cursor-pointer"
                >
                  <span>Books by Dr. Y.S. Babu</span>
                  <ChevronRight className="w-4 h-4 text-purple-300" />
                </button>

                <button
                  onClick={() => handleNavClick('outstation-patients')}
                  className="flex items-center justify-between px-4 py-3 rounded-2xl text-base font-semibold text-[#1F192F] hover:bg-purple-50 hover:text-[#6D28D9] transition-colors min-h-[48px] text-left cursor-pointer"
                >
                  <span>Outstation Patients</span>
                  <ChevronRight className="w-4 h-4 text-purple-300" />
                </button>
              </div>
            </div>

            <div className="pt-6 border-t border-purple-100 space-y-3">
              <button
                onClick={() => {
                  setMobileMenuOpen(false);
                  onBookAppointment();
                }}
                className="w-full gradient-purple-btn text-white font-bold py-3.5 px-6 rounded-2xl shadow-lg flex items-center justify-center gap-2 text-sm min-h-[48px] cursor-pointer"
              >
                <Calendar className="w-5 h-5" />
                <span>Book OPD Consultation</span>
              </button>

              <a
                href={`https://wa.me/${CLINIC_CONTACT.whatsappNumber}`}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full flex items-center justify-center gap-2 py-3.5 px-6 rounded-2xl text-sm font-bold text-emerald-700 bg-emerald-50 border border-emerald-200 min-h-[48px]"
              >
                <MessageCircle className="w-5 h-5 text-emerald-600" />
                <span>Instant WhatsApp Chat</span>
              </a>

              <div className="text-center text-xs text-gray-500 pt-2">
                Location: Prasadampadu, Vijayawada Rural
              </div>
            </div>
          </div>
        </div>
      )}
    </header>
  );
};
