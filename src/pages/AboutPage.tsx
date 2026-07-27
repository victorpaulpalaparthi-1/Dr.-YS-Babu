import React from 'react';
import { 
  Sparkles, 
  Award, 
  CheckCircle2, 
  BookOpen, 
  Heart, 
  Users, 
  MapPin, 
  Clock, 
  Phone, 
  MessageCircle, 
  Calendar, 
  Trophy, 
  GraduationCap, 
  ShieldCheck, 
  ChevronRight,
  Stethoscope,
  Building,
  Star
} from 'lucide-react';
import { CLINIC_CONTACT, DOCTOR_PROFILE, AWARDS } from '../data/clinicData';

interface AboutPageProps {
  onBookAppointment: () => void;
  onNavigatePage: (pageId: string) => void;
}

export const AboutPage: React.FC<AboutPageProps> = ({ onBookAppointment, onNavigatePage }) => {
  const schemaJsonLd = {
    "@context": "https://schema.org",
    "@type": "Physician",
    "name": DOCTOR_PROFILE.name,
    "medicalSpecialty": "Gynecologist & Infertility Specialist",
    "description": DOCTOR_PROFILE.bio,
    "address": {
      "@type": "PostalAddress",
      "streetAddress": "Ravindra Bharathi School Road, BMPS Road, Prasadampadu",
      "addressLocality": "Vijayawada Rural",
      "addressRegion": "Andhra Pradesh",
      "postalCode": "521108",
      "addressCountry": "IN"
    },
    "telephone": CLINIC_CONTACT.phonePrimary
  };

  const journeyTimeline = [
    {
      year: "1993",
      title: "Medical Graduation (MBBS)",
      description: "Graduated with honors in Medicine, specializing in Obstetrics and Gynecological sciences."
    },
    {
      year: "1996",
      title: "Post-Graduate Specialization (DGO)",
      description: "Completed DGO with a focus on reproductive endocrinology and conservative fertility protocols."
    },
    {
      year: "1998",
      title: "Founding Dr. Y.S. Babu Trust Clinic in Vijayawada",
      description: "Established the primary healthcare institution in Vijayawada to serve couples seeking evidence-based natural fertility care."
    },
    {
      year: "2010",
      title: "Milestone: 5,000 Natural Conceives",
      description: "Achieved widespread recognition across Coastal Andhra Pradesh for pioneering non-surgical tubal and PCOS protocols."
    },
    {
      year: "2018",
      title: "Publication of Medical Literature & Books",
      description: "Authored landmark guides educating patients on natural conception and metabolic reproductive health."
    },
    {
      year: "2023",
      title: "Lifetime Achievement Honor & 15,000+ Successes",
      description: "Conferred state-level honors for 30+ years of clinical service enabling over 15,000 natural pregnancies."
    }
  ];

  const leadershipPositions = [
    {
      title: "Founder & Chief Infertility Specialist",
      organization: "Dr. Y.S. Babu Trust Clinic, Vijayawada",
      period: "1998 – Present"
    },
    {
      title: "Senior Executive Member",
      organization: "Vijayawada Obstetrics & Gynaecology Society (VOGS)",
      period: "2012 – Present"
    },
    {
      title: "Managing Trustee",
      organization: "Y.S. Babu Charitable Healthcare Trust",
      period: "2005 – Present"
    },
    {
      title: "Keynote Faculty & Speaker",
      organization: "Andhra Pradesh State Infertility Symposia",
      period: "2015 – Present"
    }
  ];

  const galleryImages = [
    {
      url: "/clinic-ultrasound-suite.jpg",
      title: "Modern Diagnostic Consultation Room"
    },
    {
      url: "https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?auto=format&fit=crop&q=80&w=800",
      title: "High-Resolution Follicular Ultrasound Suite"
    },
    {
      url: "/clinic-couple-hope.jpg",
      title: "Patient Reassurance & Counseling Bay"
    },
    {
      url: "https://images.unsplash.com/photo-1584515979956-d9f6e5d09982?auto=format&fit=crop&q=80&w=800",
      title: "Pan-India Courier & Pharmacy Dispatch Unit"
    }
  ];

  return (
    <div className="min-h-screen bg-[#FAF8FC] text-[#1F192F] font-sans animate-fade-in">
      
      {/* Schema Markup */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schemaJsonLd) }}
      />

      {/* Hero Banner */}
      <section className="relative py-16 sm:py-20 lg:py-24 bg-gradient-to-b from-[#1F192F] via-[#2A223E] to-[#1F192F] text-white overflow-hidden">
        <div className="absolute top-0 right-0 w-96 h-96 bg-[#582C83]/30 rounded-full blur-3xl pointer-events-none" />
        
        <div className="max-w-7xl mx-auto px-4 sm:px-8 relative z-10">
          
          <nav className="flex items-center gap-2 text-xs text-purple-300 mb-8 font-medium">
            <button onClick={() => onNavigatePage('home')} className="hover:text-white transition-colors cursor-pointer">Home</button>
            <span>/</span>
            <span className="text-amber-300 font-semibold">About Dr. Y.S. Babu</span>
          </nav>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-7 space-y-6">
              
              <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-purple-900/80 border border-purple-700/60 text-purple-200 text-xs font-bold uppercase tracking-wider">
                <Sparkles className="w-4 h-4 text-amber-300" />
                <span>30+ Years Clinical Mastery</span>
              </div>

              <h1 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-white tracking-tight font-display leading-tight">
                About Dr. Yakkati Sudhakar Babu
              </h1>

              <p className="text-base sm:text-lg text-purple-100/90 leading-relaxed font-sans max-w-2xl">
                Senior Gynecologist & Fertility Specialist in Vijayawada. Pioneer of the evidence-based allopathic natural fertility protocol that has enabled over 15,000 families to conceive without surgery or unnecessary IVF.
              </p>

              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-2">
                <div className="bg-white/10 backdrop-blur-md rounded-2xl p-3 border border-white/10 text-center">
                  <div className="text-xl font-extrabold text-amber-300 font-display">30+ Yrs</div>
                  <div className="text-[11px] font-semibold text-purple-200">Practice</div>
                </div>
                <div className="bg-white/10 backdrop-blur-md rounded-2xl p-3 border border-white/10 text-center">
                  <div className="text-xl font-extrabold text-amber-300 font-display">15,000+</div>
                  <div className="text-[11px] font-semibold text-purple-200">Natural Conceives</div>
                </div>
                <div className="bg-white/10 backdrop-blur-md rounded-2xl p-3 border border-white/10 text-center">
                  <div className="text-xl font-extrabold text-amber-300 font-display">MBBS, DGO</div>
                  <div className="text-[11px] font-semibold text-purple-200">Qualifications</div>
                </div>
                <div className="bg-white/10 backdrop-blur-md rounded-2xl p-3 border border-white/10 text-center">
                  <div className="text-xl font-extrabold text-amber-300 font-display">4.9 ★</div>
                  <div className="text-[11px] font-semibold text-purple-200">1,840+ Reviews</div>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-4 pt-4">
                <button
                  onClick={onBookAppointment}
                  className="px-8 py-4 bg-[#582C83] hover:bg-[#6D28D9] text-white rounded-full font-bold text-xs sm:text-sm shadow-xl shadow-purple-950/50 flex items-center gap-2.5 transition-all hover:scale-105 cursor-pointer min-h-[48px]"
                >
                  <Calendar className="w-4 h-4 text-amber-300" />
                  <span>Book Consultation in Vijayawada</span>
                </button>

                <a
                  href={`https://wa.me/${CLINIC_CONTACT.whatsappNumber}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-7 py-4 bg-white/10 hover:bg-white/20 border border-white/20 text-white rounded-full font-bold text-xs sm:text-sm flex items-center gap-2.5 transition-all backdrop-blur-md min-h-[48px]"
                >
                  <MessageCircle className="w-4 h-4 text-emerald-400" />
                  <span>WhatsApp OPD</span>
                </a>
              </div>

            </div>

            <div className="lg:col-span-5 relative">
              <div className="relative rounded-3xl overflow-hidden border-2 border-purple-500/30 shadow-2xl">
                <img
                  src="/dr-ys-babu.jpg"
                  alt="Dr. Yakkati Sudhakar Babu"
                  className="w-full h-96 sm:h-[450px] object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#1F192F] via-transparent to-transparent opacity-80" />
                <div className="absolute bottom-4 left-4 right-4 bg-white/95 backdrop-blur-md rounded-2xl p-4 text-[#1F192F] border border-purple-100">
                  <h3 className="font-extrabold text-sm text-[#582C83]">{DOCTOR_PROFILE.name}</h3>
                  <p className="text-xs text-gray-600 font-medium">{DOCTOR_PROFILE.qualifications}</p>
                </div>
              </div>
            </div>
          </div>

        </div>
      </section>

      {/* Biography & Philosophy of Care */}
      <section className="py-16 bg-white border-b border-purple-50">
        <div className="max-w-5xl mx-auto px-4 sm:px-8 space-y-12">
          
          <div className="space-y-4">
            <span className="text-xs font-bold uppercase tracking-wider text-purple-700 bg-purple-50 px-3.5 py-1 rounded-full border border-purple-100">
              Professional Biography
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-[#2D2D2D] font-heading">
              A Legacy of Compassionate & Evidence-Based Reproductive Care
            </h2>
            <p className="text-sm sm:text-base text-gray-700 leading-relaxed font-sans">
              {DOCTOR_PROFILE.bio}
            </p>
          </div>

          {/* Mission & Vision Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="bg-[#FDFCFB] p-8 rounded-3xl border border-purple-100 shadow-sm space-y-3">
              <div className="w-12 h-12 rounded-2xl bg-purple-50 text-[#582C83] flex items-center justify-center font-bold">
                <Heart className="w-6 h-6" />
              </div>
              <h3 className="text-xl font-extrabold text-[#2D2D2D] font-heading">Our Mission</h3>
              <p className="text-xs sm:text-sm text-gray-600 leading-relaxed font-sans">
                {DOCTOR_PROFILE.mission}
              </p>
            </div>

            <div className="bg-[#FDFCFB] p-8 rounded-3xl border border-purple-100 shadow-sm space-y-3">
              <div className="w-12 h-12 rounded-2xl bg-emerald-50 text-emerald-700 flex items-center justify-center font-bold">
                <ShieldCheck className="w-6 h-6" />
              </div>
              <h3 className="text-xl font-extrabold text-[#2D2D2D] font-heading">Our Vision</h3>
              <p className="text-xs sm:text-sm text-gray-600 leading-relaxed font-sans">
                To eliminate the fear and financial exploitation surrounding infertility by making precision allopathic natural conception accessible to every family across Andhra Pradesh, Telangana, and beyond.
              </p>
            </div>
          </div>

        </div>
      </section>

      {/* Professional Journey Timeline */}
      <section className="py-16 bg-[#FDFCFB] border-b border-purple-50">
        <div className="max-w-4xl mx-auto px-4 sm:px-8 space-y-12">
          
          <div className="text-center space-y-2">
            <span className="text-xs font-bold uppercase tracking-wider text-purple-700 bg-purple-50 px-3.5 py-1 rounded-full border border-purple-100">
              Clinical Milestones
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-[#2D2D2D] font-heading">
              Professional Journey Timeline
            </h2>
          </div>

          <div className="relative border-l-2 border-purple-200 ml-4 sm:ml-8 pl-6 sm:pl-8 space-y-10">
            {journeyTimeline.map((item, idx) => (
              <div key={idx} className="relative group">
                <div className="absolute -left-[31px] sm:-left-[39px] top-1 w-6 h-6 rounded-full bg-[#582C83] text-white flex items-center justify-center text-xs font-bold shadow-md">
                  <CheckCircle2 className="w-4 h-4" />
                </div>
                <div className="bg-white p-6 rounded-2xl border border-purple-100 shadow-sm hover:shadow-md transition-shadow space-y-2">
                  <span className="text-xs font-extrabold text-purple-700 bg-purple-50 px-3 py-1 rounded-full border border-purple-100">
                    {item.year}
                  </span>
                  <h4 className="font-extrabold text-base text-[#2D2D2D] font-heading">{item.title}</h4>
                  <p className="text-xs text-gray-600 leading-relaxed">{item.description}</p>
                </div>
              </div>
            ))}
          </div>

        </div>
      </section>

      {/* Leadership Positions & Authored Books */}
      <section className="py-16 bg-white border-b border-purple-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-8 grid grid-cols-1 lg:grid-cols-2 gap-12">
          
          {/* Leadership Positions */}
          <div className="space-y-6">
            <div>
              <span className="text-xs font-bold uppercase tracking-wider text-indigo-700 bg-indigo-50 px-3.5 py-1 rounded-full border border-indigo-100">
                Healthcare Governance
              </span>
              <h2 className="text-2xl font-extrabold text-[#2D2D2D] font-heading mt-2">
                Leadership Positions
              </h2>
            </div>

            <div className="space-y-4">
              {leadershipPositions.map((pos, i) => (
                <div key={i} className="p-5 bg-indigo-50/40 rounded-2xl border border-indigo-100 flex items-start gap-4">
                  <Building className="w-6 h-6 text-indigo-600 flex-shrink-0 mt-1" />
                  <div>
                    <h4 className="font-extrabold text-base text-[#2D2D2D] font-heading">{pos.title}</h4>
                    <p className="text-xs font-semibold text-purple-700 mt-0.5">{pos.organization}</p>
                    <span className="text-[11px] text-gray-500">{pos.period}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Authored Books */}
          <div className="space-y-6">
            <div>
              <span className="text-xs font-bold uppercase tracking-wider text-purple-700 bg-purple-50 px-3.5 py-1 rounded-full border border-purple-100">
                Publications
              </span>
              <h2 className="text-2xl font-extrabold text-[#2D2D2D] font-heading mt-2">
                Books Authored by Dr. Y.S. Babu
              </h2>
            </div>

            <div className="space-y-4">
              {DOCTOR_PROFILE.books.map((bk, i) => (
                <div key={i} className="p-5 bg-purple-50/40 rounded-2xl border border-purple-100 flex items-start gap-4">
                  <BookOpen className="w-6 h-6 text-[#582C83] flex-shrink-0 mt-1" />
                  <div>
                    <div className="flex items-center gap-2">
                      <h4 className="font-extrabold text-base text-[#2D2D2D] font-heading">{bk.title}</h4>
                      <span className="text-[10px] font-bold bg-purple-100 text-[#582C83] px-2 py-0.5 rounded-full">{bk.year}</span>
                    </div>
                    <p className="text-xs text-gray-600 mt-1 leading-relaxed">{bk.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

        </div>
      </section>

      {/* Community Service */}
      <section className="py-16 bg-[#FDFCFB] border-b border-purple-50">
        <div className="max-w-5xl mx-auto px-4 sm:px-8 space-y-6">
          <div className="text-center space-y-2">
            <span className="text-xs font-bold uppercase tracking-wider text-emerald-800 bg-emerald-50 px-3.5 py-1 rounded-full border border-emerald-100">
              Social Service
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-[#2D2D2D] font-heading">
              Community Initiatives & Rural Awareness
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {DOCTOR_PROFILE.communityWork.map((work, idx) => (
              <div key={idx} className="bg-white p-6 rounded-3xl border border-purple-100 shadow-sm space-y-3">
                <div className="w-10 h-10 rounded-2xl bg-emerald-50 text-emerald-700 flex items-center justify-center font-bold">
                  <Users className="w-5 h-5" />
                </div>
                <p className="text-xs text-gray-700 leading-relaxed font-sans">{work}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Clinic Photo Gallery */}
      <section className="py-16 bg-white border-b border-purple-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-8 space-y-8">
          <div className="text-center space-y-2">
            <span className="text-xs font-bold uppercase tracking-wider text-purple-700 bg-purple-50 px-3.5 py-1 rounded-full border border-purple-100">
              Infrastructure & Facility
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-[#2D2D2D] font-heading">
              Clinic Photo Gallery
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {galleryImages.map((img, i) => (
              <div key={i} className="rounded-3xl overflow-hidden border border-purple-100 shadow-sm group">
                <div className="relative h-48 bg-gray-100 overflow-hidden">
                  <img
                    src={img.url}
                    alt={img.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                </div>
                <div className="p-4 bg-white text-xs font-bold text-[#2D2D2D] text-center font-heading">
                  {img.title}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Call To Action */}
      <section className="py-16 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-8 text-center space-y-6">
          <h2 className="text-2xl sm:text-3xl font-extrabold text-[#2D2D2D] font-heading">
            Schedule a Personal Consultation with Dr. Y.S. Babu
          </h2>
          <p className="text-xs sm:text-sm text-gray-600 max-w-xl mx-auto">
            Experience 30+ years of clinical excellence and transparent natural fertility care in Vijayawada or online.
          </p>
          <button
            onClick={onBookAppointment}
            className="px-8 py-4 bg-[#582C83] hover:bg-[#48236E] text-white rounded-full font-bold text-xs sm:text-sm shadow-xl shadow-purple-200 cursor-pointer min-h-[48px]"
          >
            Book Appointment
          </button>
        </div>
      </section>

    </div>
  );
};
