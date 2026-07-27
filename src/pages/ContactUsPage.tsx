import React, { useState } from 'react';
import { 
  MapPin, 
  Phone, 
  Mail, 
  Clock, 
  MessageCircle, 
  Car, 
  AlertCircle, 
  Building2, 
  CheckCircle2, 
  Send, 
  ShieldCheck, 
  Navigation,
  Calendar,
  CreditCard,
  User,
  Heart,
  Award,
  Youtube,
  Instagram,
  ExternalLink
} from 'lucide-react';
import { CLINIC_CONTACT, DOCTOR_PROFILE } from '../data/clinicData';

interface ContactUsPageProps {
  onBookAppointment: (concern?: string) => void;
  onNavigatePage: (pageId: string) => void;
}

export const ContactUsPage: React.FC<ContactUsPageProps> = ({
  onBookAppointment,
  onNavigatePage
}) => {
  const [formData, setFormData] = useState({
    patientName: '',
    spouseName: '',
    phone: '',
    email: '',
    city: '',
    concern: 'General Consultation',
    preferredMode: 'In-Person OPD Visit',
    preferredDate: '',
    preferredTime: 'Morning (9 AM - 1 PM)',
    message: ''
  });

  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  const galleryImages = [
    {
      title: "Patient Reception & Waiting Lounge",
      category: "Waiting Area",
      img: "https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?auto=format&fit=crop&q=80&w=600"
    },
    {
      title: "Doctor Consultation Room",
      category: "Consultation Room",
      img: "/clinic-couple-hope.jpg"
    },
    {
      title: "High-Resolution Ultrasonic Scanning Suite",
      category: "Diagnostic Suite",
      img: "/clinic-ultrasound-suite.jpg"
    },
    {
      title: "Licensed Allopathic Pharmacy & Courier Desk",
      category: "Pharmacy & Courier Desk",
      img: "https://images.unsplash.com/photo-1584515979956-d9f6e5d09982?auto=format&fit=crop&q=80&w=600"
    },
    {
      title: "Clinic Premises & Entrance Signboard",
      category: "Exterior & Signboard",
      img: "https://images.unsplash.com/photo-1629909613654-28e377c37b09?auto=format&fit=crop&q=80&w=600"
    }
  ];

  const schemaJsonLd = {
    "@context": "https://schema.org",
    "@type": "MedicalBusiness",
    "name": CLINIC_CONTACT.name,
    "image": "https://drysbabutrustclinic.com/clinic-logo.png",
    "@id": "https://drysbabutrustclinic.com/#clinic",
    "url": "https://drysbabutrustclinic.com/#contact-us",
    "telephone": CLINIC_CONTACT.phonePrimary,
    "address": {
      "@type": "PostalAddress",
      "streetAddress": "Ravindra Bharathi School Road, BMPS Road, Prasadampadu",
      "addressLocality": "Vijayawada Rural",
      "addressRegion": "Andhra Pradesh",
      "postalCode": "521108",
      "addressCountry": "IN"
    },
    "geo": {
      "@type": "GeoCoordinates",
      "latitude": 16.5195,
      "longitude": 80.6911
    },
    "openingHoursSpecification": {
      "@type": "OpeningHoursSpecification",
      "dayOfWeek": ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"],
      "opens": "09:00",
      "closes": "17:00"
    }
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

        <div className="max-w-7xl mx-auto px-4 sm:px-8 relative z-10">
          
          <nav className="flex items-center justify-center gap-2 text-xs text-purple-300 mb-6 font-medium">
            <button onClick={() => onNavigatePage('home')} className="hover:text-white transition-colors cursor-pointer">Home</button>
            <span>/</span>
            <span className="text-amber-300 font-semibold">Contact Us</span>
          </nav>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            
            <div className="lg:col-span-7 space-y-6 text-center lg:text-left">
              <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-purple-900/80 border border-purple-700/60 text-purple-200 text-xs font-bold uppercase tracking-wider">
                <Building2 className="w-4 h-4 text-emerald-400" />
                <span>Dr. Y.S. Babu Trust Clinic Vijayawada</span>
              </div>

              <h1 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-white tracking-tight font-display leading-tight">
                Get in Touch
              </h1>

              <p className="text-base sm:text-lg text-purple-100/90 leading-relaxed font-sans max-w-2xl mx-auto lg:mx-0">
                We are here to listen, support, and guide you toward natural parenthood. Schedule an in-person OPD consultation at our Vijayawada clinic or contact us for online video advice and medicine courier support.
              </p>

              <div className="flex flex-wrap items-center justify-center lg:justify-start gap-3 pt-2">
                <button
                  onClick={() => onBookAppointment()}
                  className="px-6 py-3.5 bg-gradient-to-r from-amber-400 to-amber-500 hover:from-amber-500 hover:to-amber-600 text-purple-950 font-extrabold rounded-2xl text-xs sm:text-sm shadow-xl shadow-amber-500/20 transition-all flex items-center gap-2 cursor-pointer min-h-[48px]"
                >
                  <Calendar className="w-4 h-4" />
                  <span>Book OPD Appointment</span>
                </button>

                <a
                  href={`https://wa.me/${CLINIC_CONTACT.whatsappNumber}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-6 py-3.5 bg-emerald-600 hover:bg-emerald-700 text-white font-extrabold rounded-2xl text-xs sm:text-sm transition-all flex items-center gap-2 cursor-pointer min-h-[48px]"
                >
                  <MessageCircle className="w-4 h-4" />
                  <span>WhatsApp Direct Helpdesk</span>
                </a>
              </div>
            </div>

            {/* Doctor Card in Hero */}
            <div className="lg:col-span-5 flex justify-center">
              <div className="bg-white/10 backdrop-blur-md border border-purple-400/20 rounded-3xl p-5 text-white flex items-center gap-4 max-w-md">
                <img
                  src="/dr-ys-babu.jpg"
                  alt="Dr. Y.S. Babu Infertility Specialist Vijayawada"
                  className="w-20 h-20 sm:w-24 sm:h-24 rounded-2xl object-cover border-2 border-amber-400/80 shrink-0"
                />
                <div className="space-y-1 text-left">
                  <div className="text-xs font-bold text-amber-300">Chief Fertility Specialist</div>
                  <h2 className="text-base font-extrabold text-white font-heading">{DOCTOR_PROFILE.name}</h2>
                  <p className="text-xs text-purple-200">{DOCTOR_PROFILE.qualifications}</p>
                  <div className="flex items-center gap-2 text-[11px] text-emerald-300 font-semibold pt-1">
                    <Award className="w-3.5 h-3.5" />
                    <span>30+ Years Exp. • 15,000+ Pregnancies</span>
                  </div>
                </div>
              </div>
            </div>

          </div>

        </div>
      </section>

      {/* 2. CONTACT INFORMATION CARDS SECTION */}
      <section className="py-12 sm:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-8">
          
          <div className="text-center max-w-2xl mx-auto mb-10 space-y-2">
            <span className="text-xs font-extrabold uppercase tracking-wider text-purple-700 bg-purple-50 px-3 py-1 rounded-full border border-purple-100">
              Official Communication Channels
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-[#2D2D2D] font-heading">
              Contact Information
            </h2>
            <p className="text-xs sm:text-sm text-gray-600">
              Reach out directly to Dr. Y.S. Babu Trust Clinic through any of the official channels below.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            
            {/* CARD 1: ADDRESS */}
            <div className="bg-white rounded-3xl p-6 border border-purple-100 shadow-sm hover:shadow-md transition-all space-y-4 flex flex-col justify-between">
              <div className="space-y-3">
                <div className="w-12 h-12 rounded-2xl bg-purple-50 text-[#582C83] flex items-center justify-center">
                  <MapPin className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="text-base font-extrabold text-[#2D2D2D] font-heading">Clinic Address</h3>
                  <p className="text-xs text-purple-700 font-semibold mt-0.5">Physical OPD Centre</p>
                </div>
                <p className="text-xs text-gray-600 leading-relaxed font-sans">
                  {CLINIC_CONTACT.address}
                </p>
              </div>
              <a
                href={CLINIC_CONTACT.googleMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2.5 bg-purple-50 hover:bg-purple-100 text-[#582C83] text-xs font-bold rounded-xl transition-colors w-full justify-center min-h-[44px]"
              >
                <Navigation className="w-4 h-4 text-[#582C83]" />
                <span>Open Google Maps Directions</span>
              </a>
            </div>

            {/* CARD 2: PHONE & WHATSAPP */}
            <div className="bg-white rounded-3xl p-6 border border-purple-100 shadow-sm hover:shadow-md transition-all space-y-4 flex flex-col justify-between">
              <div className="space-y-3">
                <div className="w-12 h-12 rounded-2xl bg-emerald-50 text-emerald-700 flex items-center justify-center">
                  <Phone className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="text-base font-extrabold text-[#2D2D2D] font-heading">Phone & WhatsApp</h3>
                  <p className="text-xs text-emerald-700 font-semibold mt-0.5">OPD Desk & Helplines</p>
                </div>
                <div className="space-y-2 text-xs text-gray-700">
                  <div className="flex items-center justify-between py-1 border-b border-purple-50">
                    <span className="font-semibold text-gray-500">Primary Phone:</span>
                    <a href={`tel:${CLINIC_CONTACT.phonePrimary.replace(/\s+/g, '')}`} className="font-bold text-[#582C83] hover:underline">
                      {CLINIC_CONTACT.phonePrimary}
                    </a>
                  </div>
                  <div className="flex items-center justify-between py-1 border-b border-purple-50">
                    <span className="font-semibold text-gray-500">Alternate Phone:</span>
                    <a href={`tel:${CLINIC_CONTACT.phoneSecondary.replace(/\s+/g, '')}`} className="font-bold text-[#582C83] hover:underline">
                      {CLINIC_CONTACT.phoneSecondary}
                    </a>
                  </div>
                  <div className="flex items-center justify-between py-1">
                    <span className="font-semibold text-gray-500">WhatsApp Desk:</span>
                    <a href={`https://wa.me/${CLINIC_CONTACT.whatsappNumber}`} target="_blank" rel="noopener noreferrer" className="font-bold text-emerald-700 hover:underline">
                      {CLINIC_CONTACT.whatsappFormatted}
                    </a>
                  </div>
                </div>
              </div>
              <a
                href={`https://wa.me/${CLINIC_CONTACT.whatsappNumber}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2.5 bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold rounded-xl transition-colors w-full justify-center min-h-[44px]"
              >
                <MessageCircle className="w-4 h-4" />
                <span>Chat on WhatsApp Now</span>
              </a>
            </div>

            {/* CARD 3: EMAIL & TIMINGS */}
            <div className="bg-white rounded-3xl p-6 border border-purple-100 shadow-sm hover:shadow-md transition-all space-y-4 flex flex-col justify-between">
              <div className="space-y-3">
                <div className="w-12 h-12 rounded-2xl bg-purple-50 text-[#582C83] flex items-center justify-center">
                  <Clock className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="text-base font-extrabold text-[#2D2D2D] font-heading">Email & Timings</h3>
                  <p className="text-xs text-purple-700 font-semibold mt-0.5">Working Hours & Electronic Mail</p>
                </div>
                <div className="space-y-2 text-xs text-gray-700">
                  <div className="flex items-center gap-2 py-1 border-b border-purple-50">
                    <Mail className="w-4 h-4 text-purple-600 shrink-0" />
                    <a href={`mailto:${CLINIC_CONTACT.email}`} className="font-semibold text-[#582C83] hover:underline truncate">
                      {CLINIC_CONTACT.email}
                    </a>
                  </div>
                  <div className="flex items-start gap-2 py-1">
                    <Clock className="w-4 h-4 text-purple-600 shrink-0 mt-0.5" />
                    <div>
                      <span className="font-bold text-gray-800">Monday – Saturday</span>
                      <p className="text-gray-600">9:00 AM – 5:00 PM</p>
                    </div>
                  </div>
                </div>
              </div>
              <a
                href={`mailto:${CLINIC_CONTACT.email}`}
                className="inline-flex items-center gap-2 px-4 py-2.5 bg-purple-50 hover:bg-purple-100 text-[#582C83] text-xs font-bold rounded-xl transition-colors w-full justify-center min-h-[44px]"
              >
                <Mail className="w-4 h-4 text-[#582C83]" />
                <span>Send Official Email</span>
              </a>
            </div>

            {/* CARD 4: CONSULTATION FEE */}
            <div className="bg-white rounded-3xl p-6 border border-purple-100 shadow-sm hover:shadow-md transition-all space-y-3">
              <div className="w-12 h-12 rounded-2xl bg-amber-50 text-amber-700 flex items-center justify-center">
                <CreditCard className="w-6 h-6" />
              </div>
              <h3 className="text-base font-extrabold text-[#2D2D2D] font-heading">Consultation Fee</h3>
              <div className="text-2xl font-extrabold text-[#582C83] font-display">₹500</div>
              <p className="text-xs text-gray-600 leading-relaxed font-sans">
                Valid for <span className="font-bold text-purple-900">one full year</span> or until pregnancy is achieved. Zero hidden charges.
              </p>
            </div>

            {/* CARD 5: PARKING & CONNECTIVITY */}
            <div className="bg-white rounded-3xl p-6 border border-purple-100 shadow-sm hover:shadow-md transition-all space-y-3">
              <div className="w-12 h-12 rounded-2xl bg-purple-50 text-[#582C83] flex items-center justify-center">
                <Car className="w-6 h-6" />
              </div>
              <h3 className="text-base font-extrabold text-[#2D2D2D] font-heading">Premises & Parking</h3>
              <p className="text-xs text-gray-600 leading-relaxed font-sans">
                Dedicated 2-wheeler and 4-wheeler parking space inside clinic grounds. 10 minutes drive from Vijayawada Railway Station and 15 minutes from Bus Station.
              </p>
            </div>

            {/* CARD 6: SOCIAL MEDIA CHANNELS */}
            <div className="bg-white rounded-3xl p-6 border border-purple-100 shadow-sm hover:shadow-md transition-all space-y-3">
              <div className="w-12 h-12 rounded-2xl bg-rose-50 text-rose-600 flex items-center justify-center">
                <Youtube className="w-6 h-6" />
              </div>
              <h3 className="text-base font-extrabold text-[#2D2D2D] font-heading">Social Media Handles</h3>
              <div className="space-y-2 text-xs">
                <a href={CLINIC_CONTACT.youtubeClinic} target="_blank" rel="noopener noreferrer" className="flex items-center justify-between text-red-700 font-bold hover:underline">
                  <span>YouTube: @dr.ysbabutrustclinic</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
                <a href={CLINIC_CONTACT.youtubeHub} target="_blank" rel="noopener noreferrer" className="flex items-center justify-between text-red-700 font-bold hover:underline">
                  <span>YouTube: @yakkatihub</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
                <a href={CLINIC_CONTACT.instagram} target="_blank" rel="noopener noreferrer" className="flex items-center justify-between text-pink-700 font-bold hover:underline">
                  <span>Instagram: @dr.ysbabu</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              </div>
            </div>

          </div>

        </div>
      </section>

      {/* 3. APPOINTMENT BOOKING & DIRECT ENQUIRY FORM SECTION */}
      <section className="py-12 sm:py-16 bg-white border-t border-b border-purple-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-8">
          
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
            
            {/* LEFT 5 COLS: TRUST SIGNALS & INSTRUCTIONS */}
            <div className="lg:col-span-5 space-y-6">
              
              <div className="space-y-3">
                <span className="text-xs font-extrabold uppercase tracking-wider text-purple-700 bg-purple-50 px-3 py-1 rounded-full border border-purple-100">
                  Appointment Request
                </span>
                <h2 className="text-2xl sm:text-3xl font-extrabold text-[#2D2D2D] font-heading">
                  Schedule Consultation or Request Advice
                </h2>
                <p className="text-xs sm:text-sm text-gray-600 leading-relaxed font-sans">
                  Submit your details using the form. Our patient care coordinator will review your request and confirm your appointment time within 1 working hour.
                </p>
              </div>

              <div className="bg-purple-50/80 rounded-3xl p-6 border border-purple-100 space-y-4">
                <h3 className="text-sm font-extrabold text-[#582C83]">Why Consult Dr. Y.S. Babu?</h3>
                <ul className="space-y-2.5 text-xs text-gray-700 font-medium">
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                    <span>30+ Years of dedicated experience in non-surgical reproductive health.</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                    <span>Over 15,000+ natural pregnancies achieved without IVF.</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                    <span>Affordable consultation fee (₹500 valid for 1 year).</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                    <span>Direct phone/WhatsApp follow-up and medicine delivery for outstation couples.</span>
                  </li>
                </ul>
              </div>

              <div className="bg-emerald-50/80 rounded-3xl p-6 border border-emerald-100 space-y-3">
                <div className="flex items-center gap-2 text-xs font-extrabold text-emerald-900">
                  <ShieldCheck className="w-5 h-5 text-emerald-600" />
                  <span>Medical Secrecy & Data Privacy</span>
                </div>
                <p className="text-xs text-emerald-800 leading-relaxed font-sans">
                  Your medical details remain 100% confidential under medical secrecy regulations. We do not share patient data with third parties.
                </p>
              </div>

            </div>

            {/* RIGHT 7 COLS: FORM */}
            <div className="lg:col-span-7">
              <div className="bg-[#FAF8FC] rounded-3xl p-6 sm:p-10 border border-purple-200 shadow-lg space-y-6">
                
                <div>
                  <h3 className="text-xl font-extrabold text-[#2D2D2D] font-heading">
                    Consultation Request Form
                  </h3>
                  <p className="text-xs text-gray-500 mt-1">
                    Fill out all required fields marked with an asterisk (*)
                  </p>
                </div>

                {submitted ? (
                  <div className="p-8 bg-emerald-50 rounded-2xl border border-emerald-200 text-center space-y-4 animate-fade-in">
                    <div className="w-12 h-12 bg-emerald-100 text-emerald-700 rounded-full flex items-center justify-center mx-auto">
                      <CheckCircle2 className="w-8 h-8" />
                    </div>
                    <h3 className="text-lg font-extrabold text-emerald-950">Thank You, {formData.patientName}!</h3>
                    <p className="text-xs text-emerald-800 leading-relaxed">
                      Your consultation enquiry has been recorded. Our senior clinic coordinator will contact you at <span className="font-bold">{formData.phone}</span> shortly to confirm your booking slot.
                    </p>
                    <button
                      onClick={() => onNavigatePage('thank-you')}
                      className="px-6 py-2.5 bg-emerald-700 text-white rounded-xl text-xs font-bold cursor-pointer"
                    >
                      View Patient Confirmation & Instructions
                    </button>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-4">
                    
                    {/* Patient Name & Spouse Name */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-xs font-bold text-gray-700 mb-1">Patient Full Name *</label>
                        <input
                          type="text"
                          required
                          placeholder="e.g. Lakshmi Rao"
                          value={formData.patientName}
                          onChange={(e) => setFormData({ ...formData, patientName: e.target.value })}
                          className="w-full px-4 py-3 rounded-2xl bg-white border border-purple-200 text-xs font-medium focus:outline-none focus:ring-2 focus:ring-[#582C83] min-h-[44px]"
                        />
                      </div>

                      <div>
                        <label className="block text-xs font-bold text-gray-700 mb-1">Spouse Name (Optional)</label>
                        <input
                          type="text"
                          placeholder="e.g. Srinivas Rao"
                          value={formData.spouseName}
                          onChange={(e) => setFormData({ ...formData, spouseName: e.target.value })}
                          className="w-full px-4 py-3 rounded-2xl bg-white border border-purple-200 text-xs font-medium focus:outline-none focus:ring-2 focus:ring-[#582C83] min-h-[44px]"
                        />
                      </div>
                    </div>

                    {/* Phone & Email */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-xs font-bold text-gray-700 mb-1">Mobile / WhatsApp Number *</label>
                        <input
                          type="tel"
                          required
                          placeholder="e.g. 70953 46063"
                          value={formData.phone}
                          onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                          className="w-full px-4 py-3 rounded-2xl bg-white border border-purple-200 text-xs font-medium focus:outline-none focus:ring-2 focus:ring-[#582C83] min-h-[44px]"
                        />
                      </div>

                      <div>
                        <label className="block text-xs font-bold text-gray-700 mb-1">Email Address</label>
                        <input
                          type="email"
                          placeholder="e.g. patient@gmail.com"
                          value={formData.email}
                          onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                          className="w-full px-4 py-3 rounded-2xl bg-white border border-purple-200 text-xs font-medium focus:outline-none focus:ring-2 focus:ring-[#582C83] min-h-[44px]"
                        />
                      </div>
                    </div>

                    {/* City & Medical Concern */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-xs font-bold text-gray-700 mb-1">City / Location</label>
                        <input
                          type="text"
                          placeholder="e.g. Vijayawada / Guntur / Vizag"
                          value={formData.city}
                          onChange={(e) => setFormData({ ...formData, city: e.target.value })}
                          className="w-full px-4 py-3 rounded-2xl bg-white border border-purple-200 text-xs font-medium focus:outline-none focus:ring-2 focus:ring-[#582C83] min-h-[44px]"
                        />
                      </div>

                      <div>
                        <label className="block text-xs font-bold text-gray-700 mb-1">Reason for Consultation</label>
                        <select
                          value={formData.concern}
                          onChange={(e) => setFormData({ ...formData, concern: e.target.value })}
                          className="w-full px-4 py-3 rounded-2xl bg-white border border-purple-200 text-xs font-medium focus:outline-none focus:ring-2 focus:ring-[#582C83] min-h-[44px]"
                        >
                          <option value="General Consultation">General Natural Fertility Advice</option>
                          <option value="PCOS Reversal">PCOS / PCOD Reversal Protocol</option>
                          <option value="Tubal Block">Fallopian Tubal Blockage Treatment</option>
                          <option value="Male Infertility">Low Sperm Count / Motility Reversal</option>
                          <option value="Repeated IVF Failure">Repeated IVF/IUI Failure Recovery</option>
                          <option value="Outstation Courier">Outstation Medicine Courier Request</option>
                        </select>
                      </div>
                    </div>

                    {/* Preferred Date & Time */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-xs font-bold text-gray-700 mb-1">Preferred Appointment Date</label>
                        <input
                          type="date"
                          value={formData.preferredDate}
                          onChange={(e) => setFormData({ ...formData, preferredDate: e.target.value })}
                          className="w-full px-4 py-3 rounded-2xl bg-white border border-purple-200 text-xs font-medium focus:outline-none focus:ring-2 focus:ring-[#582C83] min-h-[44px]"
                        />
                      </div>

                      <div>
                        <label className="block text-xs font-bold text-gray-700 mb-1">Preferred Time Slot</label>
                        <select
                          value={formData.preferredTime}
                          onChange={(e) => setFormData({ ...formData, preferredTime: e.target.value })}
                          className="w-full px-4 py-3 rounded-2xl bg-white border border-purple-200 text-xs font-medium focus:outline-none focus:ring-2 focus:ring-[#582C83] min-h-[44px]"
                        >
                          <option value="Morning (9 AM - 1 PM)">Morning Session (9:00 AM - 1:00 PM)</option>
                          <option value="Afternoon (1 PM - 5 PM)">Afternoon Session (1:00 PM - 5:00 PM)</option>
                        </select>
                      </div>
                    </div>

                    {/* Message */}
                    <div>
                      <label className="block text-xs font-bold text-gray-700 mb-1">Additional Notes / History Brief</label>
                      <textarea
                        rows={3}
                        placeholder="Mention marriage duration, past treatment reports, or questions..."
                        value={formData.message}
                        onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                        className="w-full px-4 py-3 rounded-2xl bg-white border border-purple-200 text-xs font-medium focus:outline-none focus:ring-2 focus:ring-[#582C83]"
                      />
                    </div>

                    {/* Privacy Note */}
                    <p className="text-[11px] text-gray-500 italic">
                      * Privacy Note: Your medical details remain 100% confidential under medical secrecy regulations.
                    </p>

                    <button
                      type="submit"
                      className="w-full py-4 bg-[#582C83] hover:bg-[#48236E] text-white rounded-2xl font-bold text-xs sm:text-sm shadow-xl shadow-purple-200 cursor-pointer transition-all flex items-center justify-center gap-2 min-h-[48px]"
                    >
                      <Send className="w-4 h-4" />
                      <span>Submit Appointment Request</span>
                    </button>

                  </form>
                )}

              </div>
            </div>

          </div>

        </div>
      </section>

      {/* 4. GOOGLE MAPS SECTION */}
      <section className="py-12 bg-[#FAF8FC]">
        <div className="max-w-7xl mx-auto px-4 sm:px-8 space-y-6">
          <div className="text-center max-w-xl mx-auto space-y-2">
            <h2 className="text-xl sm:text-2xl font-extrabold text-[#2D2D2D] font-heading">
              Clinic Map & Location
            </h2>
            <p className="text-xs sm:text-sm text-gray-600">
              Dr. Y.S. Babu Trust Clinic is located on Ravindra Bharathi School Road, BMPS Road, Prasadampadu, Vijayawada Rural.
            </p>
          </div>

          <div className="rounded-3xl overflow-hidden border border-purple-200 shadow-md h-96 bg-purple-50 relative flex items-center justify-center text-center p-6">
            <div className="space-y-4 max-w-lg bg-white/90 backdrop-blur-md p-6 sm:p-8 rounded-3xl border border-purple-100 shadow-lg">
              <MapPin className="w-10 h-10 text-[#582C83] mx-auto animate-bounce" />
              <h3 className="font-extrabold text-base text-[#2D2D2D] font-heading">{CLINIC_CONTACT.name}</h3>
              <p className="text-xs text-gray-700 leading-relaxed">{CLINIC_CONTACT.address}</p>
              <div className="pt-2">
                <a
                  href={CLINIC_CONTACT.googleMapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-6 py-3 bg-[#582C83] hover:bg-[#48236E] text-white rounded-full text-xs font-bold inline-flex items-center gap-2 cursor-pointer shadow-md transition-all min-h-[44px]"
                >
                  <Navigation className="w-4 h-4" />
                  <span>Get Directions in Google Maps</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 5. CLINIC GALLERY */}
      <section className="py-16 bg-white border-t border-purple-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-8 space-y-8">
          <div className="text-center max-w-xl mx-auto space-y-2">
            <span className="text-xs font-bold uppercase tracking-wider text-purple-700 bg-purple-50 px-3 py-1 rounded-full border border-purple-100">
              Clinic Tour & Infrastructure
            </span>
            <h2 className="text-2xl font-extrabold text-[#2D2D2D] font-heading">
              Our Modern Vijayawada Premises
            </h2>
            <p className="text-xs text-gray-500">
              Clean, hygienic, and welcoming clinical environment designed for patient comfort.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-5">
            {galleryImages.map((g, idx) => (
              <div key={idx} className="bg-[#FAF8FC] rounded-3xl overflow-hidden border border-purple-100 shadow-sm space-y-2 p-3">
                <div className="h-40 rounded-2xl overflow-hidden bg-gray-100">
                  <img 
                    src={g.img} 
                    alt={g.title}
                    className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
                    loading="lazy"
                  />
                </div>
                <div className="p-1">
                  <span className="text-[10px] font-bold text-purple-700 uppercase">{g.category}</span>
                  <h3 className="text-xs font-extrabold text-[#2D2D2D] font-heading leading-tight">{g.title}</h3>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

    </div>
  );
};

