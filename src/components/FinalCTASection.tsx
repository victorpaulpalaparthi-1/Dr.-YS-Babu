import React, { useState } from 'react';
import { CLINIC_CONTACT } from '../data/clinicData';
import { AppointmentFormData } from '../types';
import { Calendar, MessageCircle, Phone, Heart, CheckCircle2, MapPin, Send, Sparkles, User, Mail, Building, FileText } from 'lucide-react';

interface FinalCTASectionProps {
  initialConcern?: string;
}

export const FinalCTASection: React.FC<FinalCTASectionProps> = ({ initialConcern = '' }) => {
  const [formData, setFormData] = useState<AppointmentFormData>({
    fullName: '',
    phone: '',
    email: '',
    city: '',
    consultationType: 'opd_vijayawada',
    preferredDate: '',
    healthConcern: initialConcern || 'General Infertility Consultation',
    previousTreatments: '',
  });

  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <section id="contact" className="py-16 sm:py-24 bg-gradient-to-b from-white via-[#FAF8FC] to-[#F3EEF9] relative overflow-hidden">
      
      {/* Background Soft Glows */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-purple-200/50 rounded-full blur-3xl pointer-events-none -z-10" />
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-emerald-100/50 rounded-full blur-3xl pointer-events-none -z-10" />

      <div className="max-w-7xl mx-auto px-4 sm:px-8">
        
        {/* Banner Grid: Left Hopeful Copy & Right Interactive Booking Card */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Left Hopeful Copy - 6 Columns */}
          <div className="lg:col-span-6 space-y-6">
            
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-rose-100/80 border border-rose-200 text-rose-800 text-xs font-bold uppercase tracking-wider">
              <Heart className="w-4 h-4 text-rose-500 fill-current" />
              <span>Begin Your Journey to Parenthood</span>
            </div>

            <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-[#2D2D2D] tracking-tight font-display leading-tight">
              Your Dream of Natural <br />
              <span className="text-[#582C83]">Parenthood Begins Here</span>
            </h2>

            <p className="text-base sm:text-lg text-gray-600 leading-relaxed font-sans">
              Don’t let despair or heavy financial pressure stop you from realizing your dream. Step into Dr. Y.S. Babu Trust Clinic for compassionate, evidence-based allopathic fertility care.
            </p>

            {/* Micro Highlights List */}
            <div className="space-y-3 pt-2">
              <div className="flex items-center gap-3 text-sm font-semibold text-[#2D2D2D]">
                <div className="w-8 h-8 rounded-full bg-emerald-100 text-emerald-700 flex items-center justify-center font-bold flex-shrink-0">
                  <CheckCircle2 className="w-4 h-4" />
                </div>
                <span>In-Person OPD Consultations in Prasadampadu, Vijayawada</span>
              </div>

              <div className="flex items-center gap-3 text-sm font-semibold text-[#2D2D2D]">
                <div className="w-8 h-8 rounded-full bg-purple-50 text-[#582C83] flex items-center justify-center font-bold flex-shrink-0">
                  <CheckCircle2 className="w-4 h-4" />
                </div>
                <span>Video Tele-Consultations & Pan-India Courier Medicine</span>
              </div>

              <div className="flex items-center gap-3 text-sm font-semibold text-[#2D2D2D]">
                <div className="w-8 h-8 rounded-full bg-rose-100 text-rose-700 flex items-center justify-center font-bold flex-shrink-0">
                  <CheckCircle2 className="w-4 h-4" />
                </div>
                <span>Over 15,000+ Verified Natural Conceive Success Cases</span>
              </div>
            </div>

            {/* Fast Contact Options */}
            <div className="pt-4 p-6 bg-white rounded-3xl border border-purple-100 card-shadow-md space-y-4">
              <div className="text-xs font-bold text-gray-500 uppercase tracking-wider">
                Direct Contact Helplines
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <a
                  href={`tel:${CLINIC_CONTACT.phonePrimary}`}
                  className="flex items-center gap-3 p-3.5 rounded-2xl bg-purple-50 hover:bg-purple-100 transition-colors text-xs font-bold text-[#6D28D9] min-h-[48px]"
                >
                  <Phone className="w-4 h-4 text-[#6D28D9]" />
                  <div>
                    <div className="text-[10px] text-gray-500">Call OPD Reception</div>
                    <div>{CLINIC_CONTACT.phonePrimary}</div>
                  </div>
                </a>

                <a
                  href={`https://wa.me/${CLINIC_CONTACT.whatsappNumber}?text=Hello%20Dr.%20Babu%20Clinic,%20I%20want%20to%20book%20an%20appointment.`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 p-3.5 rounded-2xl bg-emerald-50 hover:bg-emerald-100 transition-colors text-xs font-bold text-emerald-800 min-h-[48px]"
                >
                  <MessageCircle className="w-4 h-4 text-emerald-600" />
                  <div>
                    <div className="text-[10px] text-gray-500">WhatsApp Fast Connect</div>
                    <div>Instant Chat</div>
                  </div>
                </a>
              </div>
            </div>

          </div>

          {/* Right Appointment Booking Card - 6 Columns */}
          <div className="lg:col-span-6">
            <div className="bg-white rounded-3xl p-6 sm:p-8 border border-purple-100 card-shadow-lg relative">
              
              <div className="flex items-center gap-3 pb-6 border-b border-purple-100 mb-6">
                <div className="p-3 rounded-2xl bg-purple-100 text-[#6D28D9]">
                  <Calendar className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="text-xl font-extrabold text-[#1F192F] font-heading">
                    Schedule Your Appointment
                  </h3>
                  <p className="text-xs text-[#4A4458]">
                    No waiting queue • Instant confirmation by OPD reception
                  </p>
                </div>
              </div>

              {submitted ? (
                <div className="py-12 text-center space-y-4">
                  <div className="w-16 h-16 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center mx-auto shadow-lg">
                    <CheckCircle2 className="w-10 h-10" />
                  </div>
                  <h4 className="text-2xl font-extrabold text-[#1F192F] font-heading">
                    Appointment Request Received!
                  </h4>
                  <p className="text-sm text-[#4A4458] max-w-md mx-auto">
                    Thank you, <strong className="text-[#6D28D9]">{formData.fullName}</strong>. Our clinic team at Dr. Y.S. Babu Trust Clinic Vijayawada will call you at <strong>{formData.phone}</strong> shortly to confirm your consultation time.
                  </p>
                  <button
                    onClick={() => setSubmitted(false)}
                    className="mt-4 px-6 py-2.5 rounded-full bg-purple-100 text-[#6D28D9] font-bold text-xs hover:bg-purple-200 cursor-pointer min-h-[48px]"
                  >
                    Submit Another Request
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  
                  {/* Consultation Type Selector */}
                  <div className="grid grid-cols-2 gap-2 p-1 rounded-2xl bg-purple-50/80 border border-purple-100">
                    <button
                      type="button"
                      onClick={() => setFormData({ ...formData, consultationType: 'opd_vijayawada' })}
                      className={`py-2.5 px-3 rounded-xl text-xs font-bold transition-all min-h-[44px] cursor-pointer ${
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
                      className={`py-2.5 px-3 rounded-xl text-xs font-bold transition-all min-h-[44px] cursor-pointer ${
                        formData.consultationType === 'online_courier'
                          ? 'bg-[#582C83] text-white shadow-md'
                          : 'text-gray-600 hover:text-gray-900'
                      }`}
                    >
                      Online Video & Courier Care
                    </button>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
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

                    <div>
                      <label className="block text-xs font-bold text-[#1F192F] mb-1">Phone Number (WhatsApp) *</label>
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
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-bold text-[#1F192F] mb-1">Your City / Location *</label>
                      <div className="relative">
                        <Building className="w-4 h-4 text-gray-400 absolute left-3 top-1/2 -translate-y-1/2" />
                        <input
                          type="text"
                          required
                          placeholder="e.g. Vijayawada, Guntur, Vizag"
                          value={formData.city}
                          onChange={(e) => setFormData({ ...formData, city: e.target.value })}
                          className="w-full pl-9 pr-3 py-2.5 rounded-xl border border-gray-200 text-xs focus:ring-2 focus:ring-[#8B5CF6] focus:outline-none min-h-[48px]"
                        />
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
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-[#1F192F] mb-1">Primary Medical Concern *</label>
                    <select
                      value={formData.healthConcern}
                      onChange={(e) => setFormData({ ...formData, healthConcern: e.target.value })}
                      className="w-full px-3 py-2.5 rounded-xl border border-gray-200 text-xs focus:ring-2 focus:ring-[#8B5CF6] focus:outline-none min-h-[48px] bg-white"
                    >
                      <option value="General Infertility Consultation">General Natural Infertility Consultation</option>
                      <option value="PCOS / Irregular Ovulation">PCOS / Irregular Ovulation</option>
                      <option value="Tubal Blockage (Non-Surgical)">Fallopian Tubal Blockage</option>
                      <option value="Low Sperm Count / Motility">Low Sperm Count / Motility (Male Factor)</option>
                      <option value="Repeated Failed IVF Cycles">Repeated Failed IVF Recovery</option>
                      <option value="Endometriosis & Fibroids">Endometriosis & Fibroids</option>
                      <option value="High Risk Pregnancy Care">High Risk Pregnancy Care</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-[#1F192F] mb-1">Past Medical History / Reports (Optional)</label>
                    <textarea
                      rows={2}
                      placeholder="Briefly describe past treatments or years of marriage..."
                      value={formData.previousTreatments}
                      onChange={(e) => setFormData({ ...formData, previousTreatments: e.target.value })}
                      className="w-full px-3 py-2 rounded-xl border border-gray-200 text-xs focus:ring-2 focus:ring-[#8B5CF6] focus:outline-none"
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full bg-[#582C83] hover:bg-[#48236E] text-white font-extrabold text-sm py-4 rounded-2xl shadow-xl shadow-purple-200 hover:scale-[1.01] transition-all flex items-center justify-center gap-2 cursor-pointer min-h-[48px]"
                  >
                    <Send className="w-4 h-4" />
                    <span>Confirm Consultation Request</span>
                  </button>

                  <p className="text-[11px] text-gray-500 text-center pt-1">
                    🔒 Your medical details are 100% confidential under doctor-patient ethics.
                  </p>
                </form>
              )}

            </div>
          </div>

        </div>

      </div>
    </section>
  );
};
