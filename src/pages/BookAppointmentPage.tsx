import React, { useState } from 'react';
import { 
  Calendar, 
  Clock, 
  CheckCircle2, 
  FileText, 
  Building2, 
  Video, 
  Phone, 
  MessageCircle, 
  CreditCard, 
  AlertCircle, 
  MapPin, 
  ChevronRight, 
  ShieldCheck,
  User,
  Sparkles
} from 'lucide-react';
import { CLINIC_CONTACT, DOCTOR_PROFILE } from '../data/clinicData';

interface BookAppointmentPageProps {
  initialConcern?: string;
  onNavigatePage: (pageId: string) => void;
}

export const BookAppointmentPage: React.FC<BookAppointmentPageProps> = ({
  initialConcern,
  onNavigatePage
}) => {
  const [patientName, setPatientName] = useState('');
  const [partnerName, setPartnerName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [city, setCity] = useState('');
  const [marriageYears, setMarriageYears] = useState('2-5 Years');
  const [primaryConcern, setPrimaryConcern] = useState(initialConcern || 'General Infertility Advice');
  const [consultType, setConsultType] = useState<'opd' | 'tele'>('opd');
  const [preferredDate, setPreferredDate] = useState('');
  const [preferredTime, setPreferredTime] = useState('Morning OPD (9:00 AM - 1:00 PM)');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  const schemaJsonLd = {
    "@context": "https://schema.org",
    "@type": "MedicalProcedure",
    "name": "Fertility Consultation with Dr. Y.S. Babu",
    "procedureType": "Medical OPD & Tele-Consultation",
    "howToPerform": "Physical clinic visit in Vijayawada or online video tele-consultation"
  };

  return (
    <div className="min-h-screen bg-[#FAF8FC] text-[#1F192F] font-sans animate-fade-in">
      
      {/* Schema JSON-LD */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schemaJsonLd) }}
      />

      {/* 1. HERO BANNER */}
      <section className="relative py-16 sm:py-20 bg-gradient-to-b from-[#1F192F] via-[#2A223E] to-[#1F192F] text-white overflow-hidden">
        <div className="absolute top-0 right-0 w-96 h-96 bg-[#582C83]/30 rounded-full blur-3xl pointer-events-none" />

        <div className="max-w-7xl mx-auto px-4 sm:px-8 relative z-10 text-center max-w-4xl space-y-6">
          <nav className="flex items-center justify-center gap-2 text-xs text-purple-300 mb-2 font-medium">
            <button onClick={() => onNavigatePage('home')} className="hover:text-white transition-colors cursor-pointer">Home</button>
            <span>/</span>
            <span className="text-amber-300 font-semibold">Book Appointment</span>
          </nav>

          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-purple-900/80 border border-purple-700/60 text-purple-200 text-xs font-bold uppercase tracking-wider">
            <Calendar className="w-4 h-4 text-emerald-400" />
            <span>Slots Available for Today & Tomorrow</span>
          </div>

          <h1 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-white tracking-tight font-display leading-tight">
            Schedule Your Consultation with Dr. Y.S. Babu
          </h1>

          <p className="text-base sm:text-lg text-purple-100/90 leading-relaxed font-sans max-w-2xl mx-auto">
            Take your first decisive step towards natural parenthood. Choose between in-person Vijayawada OPD or comfortable video tele-consultation.
          </p>

          {/* Availability Badge */}
          <div className="inline-flex items-center gap-3 px-5 py-2.5 rounded-2xl bg-white/10 backdrop-blur-md border border-white/15 text-xs text-purple-100 font-semibold">
            <span className="w-2.5 h-2.5 rounded-full bg-emerald-400 animate-ping" />
            <span>OPD Timings: Mon – Sat (9 AM – 1 PM & 5 PM – 8:30 PM)</span>
          </div>
        </div>
      </section>

      {/* 2. BOOKING FORM & DOCTOR AVAILABILITY */}
      <section className="py-12 sm:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-8">
          
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
            
            {/* LEFT 7 COLS: FORM */}
            <div className="lg:col-span-7">
              <div className="bg-white rounded-3xl p-6 sm:p-10 border border-purple-100 shadow-xl space-y-8">
                
                {submitted ? (
                  <div className="py-12 text-center space-y-6 animate-fade-in">
                    <div className="w-16 h-16 bg-emerald-100 text-emerald-700 rounded-full flex items-center justify-center mx-auto">
                      <CheckCircle2 className="w-10 h-10" />
                    </div>
                    <h2 className="text-2xl font-extrabold text-[#2D2D2D] font-heading">
                      Appointment Request Confirmed!
                    </h2>
                    <p className="text-xs sm:text-sm text-gray-600 max-w-md mx-auto leading-relaxed">
                      Dear <span className="font-bold text-[#582C83]">{patientName}</span>, your appointment request has been transmitted to Dr. Y.S. Babu's desk. Our clinic coordinator will call you at <span className="font-bold">{phone}</span> within 30 minutes to confirm your token number.
                    </p>

                    <div className="p-4 rounded-2xl bg-purple-50 border border-purple-100 max-w-md mx-auto text-left text-xs space-y-2">
                      <div className="font-bold text-[#582C83]">Appointment Details:</div>
                      <div>• Type: <span className="font-semibold">{consultType === 'opd' ? 'Vijayawada OPD Visit' : 'Online Video Consultation'}</span></div>
                      <div>• Preferred Session: <span className="font-semibold">{preferredTime}</span></div>
                      <div>• Concern: <span className="font-semibold">{primaryConcern}</span></div>
                    </div>

                    <div className="pt-4 flex flex-wrap justify-center gap-4">
                      <button
                        onClick={() => onNavigatePage('thank-you')}
                        className="px-8 py-3.5 bg-[#582C83] text-white rounded-full text-xs font-bold shadow-md cursor-pointer min-h-[44px]"
                      >
                        View Preparation Guide
                      </button>

                      <a
                        href={`https://wa.me/${CLINIC_CONTACT.whatsappNumber}?text=Hi%20Clinic,%20I%20just%20booked%20an%20appointment%20online%20for%20${patientName}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="px-6 py-3.5 bg-emerald-600 text-white rounded-full text-xs font-bold flex items-center gap-2 cursor-pointer min-h-[44px]"
                      >
                        <MessageCircle className="w-4 h-4" />
                        <span>Send WhatsApp Confirmation</span>
                      </a>
                    </div>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-6">
                    
                    {/* CONSULTATION TYPE SELECTOR */}
                    <div className="space-y-2">
                      <label className="block text-xs font-extrabold text-[#2D2D2D] uppercase tracking-wider">
                        1. Select Consultation Mode
                      </label>
                      <div className="grid grid-cols-2 gap-4">
                        <button
                          type="button"
                          onClick={() => setConsultType('opd')}
                          className={`p-4 rounded-2xl border text-left transition-all cursor-pointer min-h-[64px] flex items-center gap-3 ${
                            consultType === 'opd'
                              ? 'bg-purple-50 border-[#582C83] ring-2 ring-[#582C83]/20'
                              : 'bg-[#FAF8FC] border-purple-100 hover:bg-purple-50/50'
                          }`}
                        >
                          <div className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 ${
                            consultType === 'opd' ? 'bg-[#582C83] text-white' : 'bg-purple-100 text-[#582C83]'
                          }`}>
                            <Building2 className="w-5 h-5" />
                          </div>
                          <div>
                            <div className="text-xs font-extrabold text-[#2D2D2D]">Vijayawada OPD Visit</div>
                            <div className="text-[10px] text-gray-500">In-Person Consultation & Scan</div>
                          </div>
                        </button>

                        <button
                          type="button"
                          onClick={() => setConsultType('tele')}
                          className={`p-4 rounded-2xl border text-left transition-all cursor-pointer min-h-[64px] flex items-center gap-3 ${
                            consultType === 'tele'
                              ? 'bg-emerald-50 border-emerald-600 ring-2 ring-emerald-600/20'
                              : 'bg-[#FAF8FC] border-purple-100 hover:bg-emerald-50/50'
                          }`}
                        >
                          <div className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 ${
                            consultType === 'tele' ? 'bg-emerald-600 text-white' : 'bg-emerald-100 text-emerald-700'
                          }`}>
                            <Video className="w-5 h-5" />
                          </div>
                          <div>
                            <div className="text-xs font-extrabold text-[#2D2D2D]">Video Tele-Consult</div>
                            <div className="text-[10px] text-gray-500">For Outstation / Courier Patients</div>
                          </div>
                        </button>
                      </div>
                    </div>

                    {/* PATIENT DETAILS */}
                    <div className="space-y-4 pt-2">
                      <label className="block text-xs font-extrabold text-[#2D2D2D] uppercase tracking-wider">
                        2. Patient Information
                      </label>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div>
                          <label className="block text-xs font-bold text-gray-700 mb-1">Wife's Full Name *</label>
                          <input
                            type="text"
                            required
                            placeholder="e.g. Lakshmi Devi"
                            value={patientName}
                            onChange={(e) => setPatientName(e.target.value)}
                            className="w-full px-4 py-3 rounded-2xl bg-[#FAF8FC] border border-purple-200 text-xs font-medium focus:outline-none focus:ring-2 focus:ring-[#582C83] min-h-[44px]"
                          />
                        </div>

                        <div>
                          <label className="block text-xs font-bold text-gray-700 mb-1">Husband's Name</label>
                          <input
                            type="text"
                            placeholder="e.g. Srinivas Rao"
                            value={partnerName}
                            onChange={(e) => setPartnerName(e.target.value)}
                            className="w-full px-4 py-3 rounded-2xl bg-[#FAF8FC] border border-purple-200 text-xs font-medium focus:outline-none focus:ring-2 focus:ring-[#582C83] min-h-[44px]"
                          />
                        </div>
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div>
                          <label className="block text-xs font-bold text-gray-700 mb-1">WhatsApp Mobile Number *</label>
                          <input
                            type="tel"
                            required
                            placeholder="e.g. 70953 46063"
                            value={phone}
                            onChange={(e) => setPhone(e.target.value)}
                            className="w-full px-4 py-3 rounded-2xl bg-[#FAF8FC] border border-purple-200 text-xs font-medium focus:outline-none focus:ring-2 focus:ring-[#582C83] min-h-[44px]"
                          />
                        </div>

                        <div>
                          <label className="block text-xs font-bold text-gray-700 mb-1">City / Location *</label>
                          <input
                            type="text"
                            required
                            placeholder="e.g. Vijayawada / Guntur / Hyderabad"
                            value={city}
                            onChange={(e) => setCity(e.target.value)}
                            className="w-full px-4 py-3 rounded-2xl bg-[#FAF8FC] border border-purple-200 text-xs font-medium focus:outline-none focus:ring-2 focus:ring-[#582C83] min-h-[44px]"
                          />
                        </div>
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div>
                          <label className="block text-xs font-bold text-gray-700 mb-1">Primary Medical Condition</label>
                          <select
                            value={primaryConcern}
                            onChange={(e) => setPrimaryConcern(e.target.value)}
                            className="w-full px-4 py-3 rounded-2xl bg-[#FAF8FC] border border-purple-200 text-xs font-medium focus:outline-none focus:ring-2 focus:ring-[#582C83] min-h-[44px]"
                          >
                            <option value="PCOS / PCOD">PCOS / PCOD Irregular Ovulation</option>
                            <option value="Tubal Blockage">Tubal Blockage (Fallopian Care)</option>
                            <option value="Male Infertility">Low Sperm Count / Motility</option>
                            <option value="Failed IVF Cycles">Repeated Failed IVF Recovery</option>
                            <option value="Unexplained Infertility">Unexplained Conception Delay</option>
                            <option value="Antenatal Care">Positive Test / High-Risk Pregnancy</option>
                          </select>
                        </div>

                        <div>
                          <label className="block text-xs font-bold text-gray-700 mb-1">Years of Marriage</label>
                          <select
                            value={marriageYears}
                            onChange={(e) => setMarriageYears(e.target.value)}
                            className="w-full px-4 py-3 rounded-2xl bg-[#FAF8FC] border border-purple-200 text-xs font-medium focus:outline-none focus:ring-2 focus:ring-[#582C83] min-h-[44px]"
                          >
                            <option value="Under 2 Years">Under 2 Years</option>
                            <option value="2-5 Years">2 – 5 Years</option>
                            <option value="5-10 Years">5 – 10 Years</option>
                            <option value="Above 10 Years">Above 10 Years</option>
                          </select>
                        </div>
                      </div>
                    </div>

                    {/* PREFERRED TIMING */}
                    <div className="space-y-4 pt-2">
                      <label className="block text-xs font-extrabold text-[#2D2D2D] uppercase tracking-wider">
                        3. Preferred Time Slot
                      </label>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div>
                          <label className="block text-xs font-bold text-gray-700 mb-1">Preferred Date</label>
                          <input
                            type="date"
                            value={preferredDate}
                            onChange={(e) => setPreferredDate(e.target.value)}
                            className="w-full px-4 py-3 rounded-2xl bg-[#FAF8FC] border border-purple-200 text-xs font-medium focus:outline-none focus:ring-2 focus:ring-[#582C83] min-h-[44px]"
                          />
                        </div>

                        <div>
                          <label className="block text-xs font-bold text-gray-700 mb-1">Session</label>
                          <select
                            value={preferredTime}
                            onChange={(e) => setPreferredTime(e.target.value)}
                            className="w-full px-4 py-3 rounded-2xl bg-[#FAF8FC] border border-purple-200 text-xs font-medium focus:outline-none focus:ring-2 focus:ring-[#582C83] min-h-[44px]"
                          >
                            <option value="Morning OPD (9:00 AM - 1:00 PM)">Morning Session (9:00 AM - 1:00 PM)</option>
                            <option value="Evening OPD (5:00 PM - 8:30 PM)">Evening Session (5:00 PM - 8:30 PM)</option>
                          </select>
                        </div>
                      </div>
                    </div>

                    <button
                      type="submit"
                      className="w-full py-4 bg-[#582C83] hover:bg-[#48236E] text-white rounded-2xl font-bold text-xs sm:text-sm shadow-xl shadow-purple-200 cursor-pointer transition-all flex items-center justify-center gap-2 min-h-[48px]"
                    >
                      <Sparkles className="w-4 h-4 text-amber-300" />
                      <span>Confirm & Book Token Number</span>
                    </button>

                  </form>
                )}

              </div>
            </div>

            {/* RIGHT 5 COLS: PREPARATION GUIDE & SUMMARY */}
            <div className="lg:col-span-5 space-y-6">
              
              {/* DOCTOR CARD */}
              <div className="bg-white rounded-3xl p-6 border border-purple-100 shadow-sm flex items-center gap-4">
                <img 
                  src="/dr-ys-babu.jpg" 
                  alt={DOCTOR_PROFILE.name}
                  className="w-16 h-16 rounded-2xl object-cover border-2 border-purple-200 shadow"
                />
                <div>
                  <h3 className="text-sm font-extrabold text-[#2D2D2D] font-heading">{DOCTOR_PROFILE.name}</h3>
                  <p className="text-xs text-purple-700 font-semibold">{DOCTOR_PROFILE.qualifications}</p>
                  <p className="text-[11px] text-gray-500 mt-0.5">30+ Years Experience • 15,000+ Pregnancies</p>
                </div>
              </div>

              {/* DOCUMENTS TO BRING CHECKLIST */}
              <div className="bg-white rounded-3xl p-6 sm:p-8 border border-purple-100 shadow-sm space-y-4">
                <h3 className="text-base font-extrabold text-[#2D2D2D] font-heading flex items-center gap-2">
                  <FileText className="w-5 h-5 text-[#582C83]" />
                  <span>Documents to Bring / Keep Ready</span>
                </h3>

                <ul className="space-y-2.5 text-xs text-gray-600">
                  <li className="flex items-start gap-2.5">
                    <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                    <span>Past medical prescriptions & treatment history reports.</span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                    <span>Fallopian tube HSG (X-ray) film & scan report (if done).</span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                    <span>Husband's recent semen analysis report.</span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                    <span>Hormone panel (AMH, FSH, LH, Thyroid, Prolactin).</span>
                  </li>
                </ul>
              </div>

              {/* PAYMENT & FEES TRANSPARENCY */}
              <div className="bg-purple-50/70 rounded-3xl p-6 border border-purple-100 space-y-3">
                <div className="flex items-center gap-2 text-xs font-extrabold text-[#582C83]">
                  <CreditCard className="w-4 h-4" />
                  <span>Consultation Fee & Payment Modes</span>
                </div>
                <p className="text-xs text-gray-600 leading-relaxed">
                  Consultation Fee: <span className="font-bold text-[#582C83]">₹500</span> (Valid for one year or until pregnancy is achieved). Payments accepted via UPI (Google Pay, PhonePe, Paytm), Cards, or Cash.
                </p>
              </div>

              {/* NEED DIRECT HELP */}
              <div className="p-6 rounded-3xl bg-emerald-700 text-white space-y-3 shadow-md">
                <div className="text-xs font-extrabold uppercase tracking-wider text-amber-300">
                  Need Help Booking?
                </div>
                <p className="text-xs text-emerald-100 leading-relaxed">
                  Our coordinators can assist you immediately on phone or WhatsApp.
                </p>
                <div className="flex items-center gap-3 pt-1">
                  <a 
                    href={`tel:${CLINIC_CONTACT.phonePrimary}`}
                    className="px-4 py-2 bg-white text-emerald-900 rounded-xl text-xs font-bold flex items-center gap-1.5"
                  >
                    <Phone className="w-3.5 h-3.5" />
                    <span>Call Desk</span>
                  </a>
                  <a 
                    href={`https://wa.me/${CLINIC_CONTACT.whatsappNumber}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-4 py-2 bg-emerald-900 text-white rounded-xl text-xs font-bold flex items-center gap-1.5"
                  >
                    <MessageCircle className="w-3.5 h-3.5 text-amber-300" />
                    <span>WhatsApp</span>
                  </a>
                </div>
              </div>

            </div>

          </div>

        </div>
      </section>

    </div>
  );
};
