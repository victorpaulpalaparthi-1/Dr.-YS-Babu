import React from 'react';
import { CLINIC_CONTACT } from '../data/clinicData';
import { MessageCircle, Phone, Calendar } from 'lucide-react';

interface FloatingCTAProps {
  onBookAppointment: () => void;
}

export const FloatingCTA: React.FC<FloatingCTAProps> = ({ onBookAppointment }) => {
  return (
    <>
      {/* Floating WhatsApp Button - Desktop & Mobile */}
      <div className="fixed bottom-20 sm:bottom-8 right-4 sm:right-8 z-40">
        <a
          href={`https://wa.me/${CLINIC_CONTACT.whatsappNumber}?text=Hello%20Dr.%20Babu%20Clinic,%20I%20want%20to%20enquire%20about%20natural%20fertility%20treatment.`}
          target="_blank"
          rel="noopener noreferrer"
          className="relative group flex items-center gap-2 bg-emerald-500 hover:bg-emerald-600 text-white p-3.5 sm:px-5 sm:py-3.5 rounded-full shadow-2xl transition-all duration-300 hover:scale-110 min-h-[48px]"
          aria-label="Chat on WhatsApp"
        >
          {/* Pulsing Outer Ring */}
          <span className="absolute -inset-1 rounded-full bg-emerald-400 opacity-75 animate-ping pointer-events-none" />

          <MessageCircle className="w-6 h-6 fill-current flex-shrink-0" />
          <span className="hidden sm:inline font-bold text-xs">WhatsApp Doctor</span>
        </a>
      </div>

      {/* Sticky Mobile Bottom Navigation Bar - Mobile UX Priority */}
      <div className="lg:hidden fixed bottom-0 inset-x-0 z-40 bg-white border-t border-purple-100 shadow-[0_-4px_20px_rgba(0,0,0,0.1)] px-4 py-2 flex items-center justify-around gap-2">
        
        <a
          href={`tel:${CLINIC_CONTACT.phonePrimary}`}
          className="flex-1 flex flex-col items-center justify-center py-2 px-2 rounded-xl text-gray-700 hover:bg-purple-50 transition-colors min-h-[48px]"
        >
          <Phone className="w-5 h-5 text-[#582C83]" />
          <span className="text-[10px] font-bold mt-1">Call Clinic</span>
        </a>

        <button
          onClick={onBookAppointment}
          className="flex-[2] bg-[#582C83] text-white text-xs font-bold py-3 px-4 rounded-2xl shadow-md shadow-purple-200 flex items-center justify-center gap-1.5 min-h-[48px] cursor-pointer"
        >
          <Calendar className="w-4 h-4" />
          <span>Book Consultation</span>
        </button>

        <a
          href={`https://wa.me/${CLINIC_CONTACT.whatsappNumber}?text=Hello%20Dr.%20Babu%20Clinic,%20I%20want%20to%20enquire%20about%20natural%20fertility%20treatment.`}
          target="_blank"
          rel="noopener noreferrer"
          className="flex-1 flex flex-col items-center justify-center py-2 px-2 rounded-xl text-emerald-800 bg-emerald-50 hover:bg-emerald-100 transition-colors min-h-[48px]"
        >
          <MessageCircle className="w-5 h-5 text-emerald-600" />
          <span className="text-[10px] font-bold mt-1">WhatsApp</span>
        </a>

      </div>
    </>
  );
};
