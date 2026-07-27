import React, { useState } from 'react';
import { CLINIC_CONTACT } from '../data/clinicData';
import { Treatment, AppointmentFormData } from '../types';
import { X, Calendar, User, Phone, Building, Send, CheckCircle2, MessageCircle } from 'lucide-react';

interface AppointmentModalProps {
  isOpen: boolean;
  onClose: () => void;
  selectedTreatment?: Treatment | null;
}

export const AppointmentModal: React.FC<AppointmentModalProps> = ({ isOpen, onClose, selectedTreatment }) => {
  const [submitted, setSubmitted] = useState(false);
  const [formData, setFormData] = useState<AppointmentFormData>({
    fullName: '',
    phone: '',
    email: '',
    city: '',
    consultationType: 'opd_vijayawada',
    preferredDate: '',
    healthConcern: selectedTreatment ? selectedTreatment.title : 'General Infertility Consultation',
    previousTreatments: '',
  });

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm flex items-center justify-center p-4 overflow-y-auto">
      <div className="bg-white rounded-3xl max-w-lg w-full p-6 sm:p-8 relative card-shadow-lg my-8">
        
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-5 right-5 p-2 text-gray-400 hover:text-gray-900 rounded-full hover:bg-purple-50 transition-colors min-h-[48px] min-w-[48px] flex items-center justify-center cursor-pointer"
          aria-label="Close appointment modal"
        >
          <X className="w-6 h-6" />
        </button>

        <div className="flex items-center gap-3 pb-4 border-b border-purple-100 mb-6">
          <div className="p-3 rounded-2xl bg-purple-50 text-[#582C83]">
            <Calendar className="w-6 h-6" />
          </div>
          <div>
            <h3 className="text-xl font-extrabold text-[#2D2D2D] font-heading">
              Book Doctor Consultation
            </h3>
            <p className="text-xs text-[#582C83] font-semibold">
              Dr. Y.S. Babu Trust Clinic • Vijayawada
            </p>
          </div>
        </div>

        {submitted ? (
          <div className="py-8 text-center space-y-4">
            <div className="w-16 h-16 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center mx-auto shadow-md">
              <CheckCircle2 className="w-10 h-10" />
            </div>
            <h4 className="text-2xl font-extrabold text-[#2D2D2D] font-heading">
              Consultation Scheduled!
            </h4>
            <p className="text-xs sm:text-sm text-gray-600">
              Thank you, <strong className="text-[#582C83]">{formData.fullName}</strong>. Our clinic desk will call you at <strong>{formData.phone}</strong> shortly to confirm your exact appointment time slot.
            </p>
            <div className="pt-2">
              <button
                onClick={() => {
                  setSubmitted(false);
                  onClose();
                }}
                className="bg-[#582C83] text-white font-bold text-xs px-8 py-3 rounded-full shadow-md min-h-[48px] cursor-pointer"
              >
                Close & Return
              </button>
            </div>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-4">
            
            {/* Consultation Mode */}
            <div className="grid grid-cols-2 gap-2 p-1 rounded-2xl bg-purple-50 border border-purple-100">
              <button
                type="button"
                onClick={() => setFormData({ ...formData, consultationType: 'opd_vijayawada' })}
                className={`py-2 px-2 rounded-xl text-xs font-bold transition-all min-h-[44px] cursor-pointer ${
                  formData.consultationType === 'opd_vijayawada'
                    ? 'bg-[#582C83] text-white shadow-md'
                    : 'text-gray-600 hover:text-gray-900'
                }`}
              >
                In-Person Vijayawada OPD
              </button>
              <button
                type="button"
                onClick={() => setFormData({ ...formData, consultationType: 'online_courier' })}
                className={`py-2 px-2 rounded-xl text-xs font-bold transition-all min-h-[44px] cursor-pointer ${
                  formData.consultationType === 'online_courier'
                    ? 'bg-[#582C83] text-white shadow-md'
                    : 'text-gray-600 hover:text-gray-900'
                }`}
              >
                Video Tele-Consultation
              </button>
            </div>

            <div>
              <label className="block text-xs font-bold text-[#1F192F] mb-1">Full Name *</label>
              <div className="relative">
                <User className="w-4 h-4 text-gray-400 absolute left-3 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  required
                  placeholder="e.g. Lakshmi Rao"
                  value={formData.fullName}
                  onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                  className="w-full pl-9 pr-3 py-2.5 rounded-xl border border-gray-200 text-xs focus:ring-2 focus:ring-[#8B5CF6] focus:outline-none min-h-[48px]"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-bold text-[#1F192F] mb-1">WhatsApp Phone *</label>
                <div className="relative">
                  <Phone className="w-4 h-4 text-gray-400 absolute left-3 top-1/2 -translate-y-1/2" />
                  <input
                    type="tel"
                    required
                    placeholder="+91 70953 46063"
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    className="w-full pl-9 pr-3 py-2.5 rounded-xl border border-gray-200 text-xs focus:ring-2 focus:ring-[#8B5CF6] focus:outline-none min-h-[48px]"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-[#1F192F] mb-1">City / District *</label>
                <div className="relative">
                  <Building className="w-4 h-4 text-gray-400 absolute left-3 top-1/2 -translate-y-1/2" />
                  <input
                    type="text"
                    required
                    placeholder="Vijayawada, Guntur..."
                    value={formData.city}
                    onChange={(e) => setFormData({ ...formData, city: e.target.value })}
                    className="w-full pl-9 pr-3 py-2.5 rounded-xl border border-gray-200 text-xs focus:ring-2 focus:ring-[#8B5CF6] focus:outline-none min-h-[48px]"
                  />
                </div>
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold text-[#1F192F] mb-1">Preferred Date *</label>
              <input
                type="date"
                required
                value={formData.preferredDate}
                onChange={(e) => setFormData({ ...formData, preferredDate: e.target.value })}
                className="w-full px-3 py-2.5 rounded-xl border border-gray-200 text-xs focus:ring-2 focus:ring-[#8B5CF6] focus:outline-none min-h-[48px]"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-[#1F192F] mb-1">Primary Medical Concern</label>
              <input
                type="text"
                value={formData.healthConcern}
                onChange={(e) => setFormData({ ...formData, healthConcern: e.target.value })}
                className="w-full px-3 py-2.5 rounded-xl border border-gray-200 text-xs focus:ring-2 focus:ring-[#8B5CF6] focus:outline-none min-h-[48px]"
              />
            </div>

            <button
              type="submit"
              className="w-full bg-[#582C83] hover:bg-[#48236E] text-white font-extrabold text-sm py-3.5 rounded-2xl shadow-lg shadow-purple-200 flex items-center justify-center gap-2 min-h-[48px] cursor-pointer"
            >
              <Send className="w-4 h-4" />
              <span>Confirm Appointment Request</span>
            </button>
          </form>
        )}

      </div>
    </div>
  );
};
