import React, { useState } from 'react';
import { 
  Sparkles, 
  CheckCircle2, 
  Calendar, 
  MessageCircle, 
  Phone, 
  MapPin, 
  Clock, 
  ChevronDown, 
  ChevronUp, 
  ArrowRight, 
  Activity, 
  ShieldCheck, 
  Award, 
  Heart, 
  UserCheck, 
  HelpCircle, 
  BookOpen, 
  Stethoscope, 
  FileText, 
  Star,
  Users,
  ChevronRight
} from 'lucide-react';
import { ServicePageData, TREATMENT_DETAILS_DATA } from '../data/treatmentDetailsData';
import { CLINIC_CONTACT, DOCTOR_PROFILE } from '../data/clinicData';

interface ServicePageTemplateProps {
  data: ServicePageData;
  onBookAppointment: (concern?: string) => void;
  onNavigatePage: (pageId: string) => void;
}

export const ServicePageTemplate: React.FC<ServicePageTemplateProps> = ({
  data,
  onBookAppointment,
  onNavigatePage
}) => {
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);

  const toggleFaq = (idx: number) => {
    setOpenFaqIndex(openFaqIndex === idx ? null : idx);
  };

  // Schema JSON-LD object for SEO
  const schemaJsonLd = {
    "@context": "https://schema.org",
    "@type": "MedicalWebPage",
    "name": data.seoTitle,
    "description": data.seoDescription,
    "url": `https://drysbabutrustclinic.com/#${data.slug}`,
    "mainEntity": {
      "@type": "MedicalCondition",
      "name": data.title,
      "possibleTreatment": {
        "@type": "MedicalTherapy",
        "name": "Non-Surgical Allopathic Natural Fertility Management",
        "operatedBy": {
          "@type": "Physician",
          "name": DOCTOR_PROFILE.name,
          "jobTitle": "Senior Gynecologist & Infertility Specialist",
          "address": {
            "@type": "PostalAddress",
            "streetAddress": "Ravindra Bharathi School Road, BMPS Road, Prasadampadu",
            "addressLocality": "Vijayawada Rural",
            "addressRegion": "Andhra Pradesh",
            "postalCode": "521108",
            "addressCountry": "IN"
          }
        }
      }
    }
  };

  return (
    <div className="min-h-screen bg-[#FAF8FC] text-[#1F192F] font-sans animate-fade-in">
      
      {/* Dynamic SEO JSON-LD Schema Script */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schemaJsonLd) }}
      />

      {/* 1. HERO BANNER */}
      <section className="relative py-16 sm:py-20 lg:py-24 bg-gradient-to-b from-[#1F192F] via-[#2A223E] to-[#1F192F] text-white overflow-hidden">
        {/* Subtle Background Glow Elements */}
        <div className="absolute top-0 right-0 w-96 h-96 bg-[#582C83]/30 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute bottom-0 left-10 w-80 h-80 bg-amber-500/10 rounded-full blur-3xl pointer-events-none" />

        <div className="max-w-7xl mx-auto px-4 sm:px-8 relative z-10">
          
          {/* Breadcrumb Navigation */}
          <nav className="flex items-center gap-2 text-xs text-purple-300 mb-8 font-medium">
            <button onClick={() => onNavigatePage('home')} className="hover:text-white transition-colors cursor-pointer">Home</button>
            <span>/</span>
            <button onClick={() => onNavigatePage('treatments-overview')} className="hover:text-white transition-colors cursor-pointer">Treatments</button>
            <span>/</span>
            <span className="text-amber-300 font-semibold">{data.title}</span>
          </nav>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            
            {/* Left Column: Text & CTAs */}
            <div className="lg:col-span-7 space-y-6">
              
              <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-purple-900/80 border border-purple-700/60 text-purple-200 text-xs font-bold uppercase tracking-wider">
                <Sparkles className="w-4 h-4 text-amber-300" />
                <span>{data.category}</span>
              </div>

              <h1 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-white tracking-tight font-display leading-tight">
                {data.h1}
              </h1>

              <p className="text-base sm:text-lg text-purple-100/90 leading-relaxed font-sans max-w-2xl">
                {data.subtitle}
              </p>

              {/* Quick Stats Badges */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-2">
                {data.overviewStats.map((st, i) => (
                  <div key={i} className="bg-white/10 backdrop-blur-md rounded-2xl p-3 border border-white/10 text-center">
                    <div className="text-lg font-extrabold text-amber-300 font-display">{st.value}</div>
                    <div className="text-[11px] font-semibold text-purple-200">{st.label}</div>
                  </div>
                ))}
              </div>

              {/* Action Buttons */}
              <div className="flex flex-wrap items-center gap-4 pt-4">
                <button
                  onClick={() => onBookAppointment(data.title)}
                  className="px-8 py-4 bg-[#582C83] hover:bg-[#6D28D9] text-white rounded-full font-bold text-xs sm:text-sm shadow-xl shadow-purple-950/50 flex items-center gap-2.5 transition-all hover:scale-105 cursor-pointer min-h-[48px]"
                >
                  <Calendar className="w-4 h-4 text-amber-300" />
                  <span>Book OPD Consultation</span>
                </button>

                <a
                  href={`https://wa.me/${CLINIC_CONTACT.whatsappNumber}?text=Hello%20Dr.%20Y.S.%20Babu%20Clinic,%20I%20am%20interested%20in%20learning%20more%20about%20${encodeURIComponent(data.title)}.`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-7 py-4 bg-white/10 hover:bg-white/20 border border-white/20 text-white rounded-full font-bold text-xs sm:text-sm flex items-center gap-2.5 transition-all backdrop-blur-md min-h-[48px]"
                >
                  <MessageCircle className="w-4 h-4 text-emerald-400" />
                  <span>WhatsApp Doctor</span>
                </a>
              </div>

            </div>

            {/* Right Column: Hero Image Card */}
            <div className="lg:col-span-5 relative">
              <div className="relative rounded-3xl overflow-hidden border-2 border-purple-500/30 shadow-2xl group">
                <img
                  src={data.heroImage}
                  alt={data.title}
                  className="w-full h-80 sm:h-96 object-cover group-hover:scale-105 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#1F192F] via-transparent to-transparent opacity-80" />
                
                {/* Overlay Card */}
                <div className="absolute bottom-4 left-4 right-4 bg-white/95 backdrop-blur-md rounded-2xl p-4 text-[#1F192F] shadow-lg border border-purple-100 flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-xl bg-purple-50 text-[#582C83] flex items-center justify-center font-bold">
                      <ShieldCheck className="w-6 h-6" />
                    </div>
                    <div>
                      <div className="text-xs font-extrabold text-[#582C83]">Dr. Y.S. Babu Trust Protocol</div>
                      <div className="text-[11px] text-gray-600 font-medium">Vijayawada • 30+ Yrs Mastery</div>
                    </div>
                  </div>
                  <span className="text-[10px] font-bold bg-emerald-100 text-emerald-800 px-2.5 py-1 rounded-full border border-emerald-200">
                    Non-Surgical
                  </span>
                </div>
              </div>
            </div>

          </div>

        </div>
      </section>

      {/* 2. OVERVIEW SECTION */}
      <section className="py-16 bg-white border-b border-purple-50">
        <div className="max-w-5xl mx-auto px-4 sm:px-8 space-y-8">
          <div className="space-y-3">
            <span className="text-xs font-bold uppercase tracking-wider text-purple-700 bg-purple-50 px-3.5 py-1 rounded-full border border-purple-100">
              Clinical Overview
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-[#2D2D2D] font-heading">
              {data.overviewHeading}
            </h2>
          </div>

          <div className="space-y-5 text-sm sm:text-base text-gray-700 leading-relaxed font-sans">
            {data.overviewParagraphs.map((para, i) => (
              <p key={i}>{para}</p>
            ))}
          </div>
        </div>
      </section>

      {/* 3. WHO CAN BENEFIT */}
      <section className="py-16 bg-[#FDFCFB] border-b border-purple-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-8">
          <div className="text-center max-w-2xl mx-auto mb-12 space-y-2">
            <span className="text-xs font-bold uppercase tracking-wider text-purple-700 bg-purple-50 px-3.5 py-1 rounded-full border border-purple-100">
              Patient Profiles
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-[#2D2D2D] font-heading">
              Who Can Benefit From This Treatment?
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {data.whoCanBenefit.map((item, idx) => (
              <div key={idx} className="bg-white p-6 rounded-3xl border border-purple-100 shadow-sm hover:shadow-md transition-all space-y-3">
                <div className="w-10 h-10 rounded-xl bg-purple-50 text-[#582C83] flex items-center justify-center font-bold">
                  <UserCheck className="w-5 h-5" />
                </div>
                <h3 className="font-extrabold text-base text-[#2D2D2D] font-heading">{item.title}</h3>
                <p className="text-xs text-gray-600 leading-relaxed font-sans">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. COMMON SYMPTOMS & 5. POSSIBLE CAUSES */}
      <section className="py-16 bg-white border-b border-purple-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-8 grid grid-cols-1 lg:grid-cols-2 gap-12">
          
          {/* Left: Symptoms */}
          <div className="space-y-6">
            <div>
              <span className="text-xs font-bold uppercase tracking-wider text-rose-700 bg-rose-50 px-3.5 py-1 rounded-full border border-rose-100">
                Clinical Signs
              </span>
              <h2 className="text-2xl font-extrabold text-[#2D2D2D] font-heading mt-2">
                Common Symptoms
              </h2>
            </div>

            <div className="space-y-3">
              {data.symptoms.map((symptom, i) => (
                <div key={i} className="p-4 bg-rose-50/40 rounded-2xl border border-rose-100 flex items-start gap-3">
                  <Activity className="w-5 h-5 text-rose-600 flex-shrink-0 mt-0.5" />
                  <div>
                    <h4 className="font-extrabold text-sm text-[#2D2D2D]">{symptom.name}</h4>
                    <p className="text-xs text-gray-600 mt-1">{symptom.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right: Possible Causes */}
          <div className="space-y-6">
            <div>
              <span className="text-xs font-bold uppercase tracking-wider text-indigo-700 bg-indigo-50 px-3.5 py-1 rounded-full border border-indigo-100">
                Root Physiological Factors
              </span>
              <h2 className="text-2xl font-extrabold text-[#2D2D2D] font-heading mt-2">
                Possible Underlying Causes
              </h2>
            </div>

            <div className="space-y-3">
              {data.causes.map((cause, i) => (
                <div key={i} className="p-4 bg-indigo-50/40 rounded-2xl border border-indigo-100 flex items-start gap-3">
                  <Stethoscope className="w-5 h-5 text-indigo-600 flex-shrink-0 mt-0.5" />
                  <div>
                    <h4 className="font-extrabold text-sm text-[#2D2D2D]">{cause.title}</h4>
                    <p className="text-xs text-gray-600 mt-1">{cause.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

        </div>
      </section>

      {/* 6. DIAGNOSIS METHODS */}
      <section className="py-16 bg-[#FDFCFB] border-b border-purple-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-8">
          <div className="text-center max-w-2xl mx-auto mb-12 space-y-2">
            <span className="text-xs font-bold uppercase tracking-wider text-purple-700 bg-purple-50 px-3.5 py-1 rounded-full border border-purple-100">
              Diagnostic Precision
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-[#2D2D2D] font-heading">
              How We Diagnose Root Causes
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {data.diagnosisMethods.map((diag, i) => (
              <div key={i} className="bg-white p-6 rounded-3xl border border-purple-100 shadow-sm space-y-3">
                <div className="w-8 h-8 rounded-full bg-purple-100 text-[#582C83] flex items-center justify-center font-bold text-xs">
                  {i + 1}
                </div>
                <h3 className="font-extrabold text-sm text-[#2D2D2D] font-heading">{diag.title}</h3>
                <p className="text-xs text-gray-600 leading-relaxed">{diag.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 7. TREATMENT PHILOSOPHY & 8. PROCESS STEPS */}
      <section className="py-16 bg-white border-b border-purple-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-8 space-y-16">
          
          {/* Philosophy Banner */}
          <div className="bg-gradient-to-r from-purple-900 via-[#582C83] to-purple-900 rounded-3xl p-8 sm:p-10 text-white shadow-xl space-y-6">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 text-amber-300 text-xs font-bold uppercase">
              <Award className="w-4 h-4" />
              <span>Evidence-Based Allopathic Approach</span>
            </div>
            
            <h2 className="text-2xl sm:text-3xl font-extrabold font-heading text-white">
              {data.philosophyHeading}
            </h2>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs sm:text-sm text-purple-100 font-medium">
              {data.philosophyPoints.map((pt, i) => (
                <div key={i} className="flex items-start gap-2 bg-white/10 p-3.5 rounded-2xl border border-white/10">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400 flex-shrink-0 mt-0.5" />
                  <span>{pt}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Process Steps Timeline */}
          <div>
            <div className="text-center max-w-2xl mx-auto mb-12 space-y-2">
              <span className="text-xs font-bold uppercase tracking-wider text-purple-700 bg-purple-50 px-3.5 py-1 rounded-full border border-purple-100">
                Step-by-Step Pathway
              </span>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-[#2D2D2D] font-heading">
                The Treatment Process
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
              {data.processSteps.map((step, idx) => (
                <div key={idx} className="bg-[#FDFCFB] p-5 rounded-2xl border border-purple-100 relative space-y-2">
                  <span className="text-2xl font-extrabold text-amber-500 font-display">{step.stepNumber}</span>
                  <h4 className="font-extrabold text-sm text-[#2D2D2D] font-heading">{step.title}</h4>
                  <p className="text-xs text-gray-600 leading-relaxed">{step.description}</p>
                </div>
              ))}
            </div>
          </div>

        </div>
      </section>

      {/* 9. BENEFITS SECTION */}
      <section className="py-16 bg-[#FDFCFB] border-b border-purple-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-8">
          <div className="text-center max-w-2xl mx-auto mb-12 space-y-2">
            <span className="text-xs font-bold uppercase tracking-wider text-emerald-800 bg-emerald-50 px-3.5 py-1 rounded-full border border-emerald-100">
              Why Patients Choose Us
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-[#2D2D2D] font-heading">
              Key Treatment Benefits
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {data.benefits.map((b, i) => (
              <div key={i} className="bg-white p-6 rounded-3xl border border-purple-100 shadow-sm space-y-3">
                <div className="w-10 h-10 rounded-2xl bg-emerald-50 text-emerald-700 flex items-center justify-center font-bold">
                  <CheckCircle2 className="w-6 h-6" />
                </div>
                <h3 className="font-extrabold text-base text-[#2D2D2D] font-heading">{b.title}</h3>
                <p className="text-xs text-gray-600 leading-relaxed">{b.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 10. FREQUENTLY ASKED QUESTIONS */}
      <section className="py-16 bg-white border-b border-purple-50">
        <div className="max-w-4xl mx-auto px-4 sm:px-8 space-y-8">
          <div className="text-center space-y-2">
            <span className="text-xs font-bold uppercase tracking-wider text-purple-700 bg-purple-50 px-3.5 py-1 rounded-full border border-purple-100">
              Got Questions?
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-[#2D2D2D] font-heading">
              Frequently Asked Questions
            </h2>
          </div>

          <div className="space-y-4">
            {data.faqs.map((faq, idx) => (
              <div
                key={idx}
                className="border border-purple-100 rounded-2xl overflow-hidden transition-all bg-[#FDFCFB]"
              >
                <button
                  onClick={() => toggleFaq(idx)}
                  className="w-full p-5 text-left font-extrabold text-sm sm:text-base text-[#2D2D2D] flex items-center justify-between gap-4 cursor-pointer hover:bg-purple-50/50 transition-colors min-h-[48px]"
                >
                  <span className="flex items-center gap-2">
                    <HelpCircle className="w-4 h-4 text-[#582C83]" />
                    {faq.question}
                  </span>
                  {openFaqIndex === idx ? <ChevronUp className="w-5 h-5 text-[#582C83]" /> : <ChevronDown className="w-5 h-5 text-gray-400" />}
                </button>

                {openFaqIndex === idx && (
                  <div className="px-5 pb-5 pt-1 text-xs sm:text-sm text-gray-600 leading-relaxed border-t border-purple-100/60 bg-white">
                    {faq.answer}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 11. PATIENT TESTIMONIAL CARD */}
      <section className="py-16 bg-[#FDFCFB] border-b border-purple-50">
        <div className="max-w-4xl mx-auto px-4 sm:px-8">
          <div className="bg-white p-8 rounded-3xl border border-purple-100 shadow-md space-y-6">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold text-amber-800 bg-amber-50 border border-amber-200 px-3 py-1 rounded-full flex items-center gap-1">
                <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400" /> Patient Success Story
              </span>
              <span className="text-xs text-gray-500 font-medium">{data.testimonial.location}</span>
            </div>

            <p className="text-sm sm:text-base text-gray-700 italic leading-relaxed font-sans">
              "{data.testimonial.story}"
            </p>

            <div className="flex items-center gap-4 pt-2 border-t border-purple-50">
              <img
                src={data.testimonial.image}
                alt={data.testimonial.patientNames}
                className="w-12 h-12 rounded-full object-cover border-2 border-purple-200"
              />
              <div>
                <h4 className="font-extrabold text-sm text-[#2D2D2D]">{data.testimonial.patientNames}</h4>
                <div className="text-xs text-purple-700 font-semibold">{data.testimonial.babyName} • {data.testimonial.duration}</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 12. RELATED TREATMENTS */}
      <section className="py-16 bg-white border-b border-purple-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-8 space-y-8">
          <div className="text-center space-y-2">
            <span className="text-xs font-bold uppercase tracking-wider text-purple-700 bg-purple-50 px-3.5 py-1 rounded-full border border-purple-100">
              Explore Options
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-[#2D2D2D] font-heading">
              Related Fertility Services
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {data.relatedTreatmentSlugs.map((slug) => {
              const rel = TREATMENT_DETAILS_DATA[slug];
              if (!rel) return null;
              return (
                <div
                  key={slug}
                  onClick={() => {
                    onNavigatePage(slug);
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                  }}
                  className="bg-[#FDFCFB] p-5 rounded-3xl border border-purple-100 hover:border-purple-300 hover:shadow-md transition-all cursor-pointer group flex flex-col justify-between"
                >
                  <div className="space-y-2">
                    <span className="text-[10px] font-bold text-purple-700 uppercase bg-purple-50 px-2.5 py-0.5 rounded-full border border-purple-100">
                      {rel.category}
                    </span>
                    <h4 className="font-extrabold text-sm text-[#2D2D2D] group-hover:text-[#582C83] transition-colors">
                      {rel.title}
                    </h4>
                    <p className="text-xs text-gray-600 line-clamp-2">{rel.subtitle}</p>
                  </div>

                  <div className="pt-4 mt-3 border-t border-purple-50 flex items-center justify-between text-xs font-bold text-[#582C83]">
                    <span>Learn More</span>
                    <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 13. EDUCATIONAL RESOURCES */}
      <section className="py-16 bg-[#FDFCFB] border-b border-purple-50">
        <div className="max-w-5xl mx-auto px-4 sm:px-8 space-y-8">
          <div className="text-center space-y-2">
            <span className="text-xs font-bold uppercase tracking-wider text-purple-700 bg-purple-50 px-3.5 py-1 rounded-full border border-purple-100">
              Patient Education
            </span>
            <h2 className="text-2xl font-extrabold text-[#2D2D2D] font-heading">
              Recommended Reading
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            {data.educationalResources.map((res, i) => (
              <div key={i} className="bg-white p-6 rounded-3xl border border-purple-100 shadow-sm space-y-3">
                <div className="flex items-center justify-between text-xs text-purple-700 font-semibold">
                  <span className="flex items-center gap-1"><BookOpen className="w-3.5 h-3.5" /> Medical Guide</span>
                  <span>{res.readTime}</span>
                </div>
                <h4 className="font-extrabold text-base text-[#2D2D2D] font-heading">{res.title}</h4>
                <p className="text-xs text-gray-600 leading-relaxed">{res.excerpt}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 14. BOOK APPOINTMENT CTA BANNER */}
      <section className="py-16 bg-white border-b border-purple-50">
        <div className="max-w-4xl mx-auto px-4 sm:px-8">
          <div className="bg-gradient-to-r from-purple-900 via-[#582C83] to-purple-900 rounded-3xl p-8 sm:p-12 text-white shadow-2xl text-center space-y-6 relative overflow-hidden">
            <div className="absolute top-0 right-0 w-48 h-48 bg-purple-500/20 rounded-full blur-2xl pointer-events-none" />

            <span className="text-xs font-bold text-amber-300 uppercase tracking-widest bg-white/10 px-4 py-1.5 rounded-full border border-white/10">
              Compassionate Allopathic Care
            </span>

            <h2 className="text-2xl sm:text-3xl md:text-4xl font-extrabold font-heading text-white">
              Take the First Step Toward Your Natural Pregnancy Today
            </h2>

            <p className="text-xs sm:text-sm text-purple-100 max-w-xl mx-auto leading-relaxed">
              Consult with Dr. Y.S. Babu in Vijayawada or book a Video Tele-Consultation with Pan-India Courier Medicine Support.
            </p>

            <div className="flex flex-wrap items-center justify-center gap-4 pt-2">
              <button
                onClick={() => onBookAppointment(data.title)}
                className="px-8 py-4 bg-white text-[#582C83] hover:bg-purple-50 rounded-full font-bold text-xs sm:text-sm shadow-lg transition-all hover:scale-105 cursor-pointer min-h-[48px]"
              >
                Book OPD Consultation
              </button>

              <a
                href={`https://wa.me/${CLINIC_CONTACT.whatsappNumber}`}
                target="_blank"
                rel="noopener noreferrer"
                className="px-7 py-4 bg-emerald-600 hover:bg-emerald-700 text-white rounded-full font-bold text-xs sm:text-sm shadow-md transition-all flex items-center gap-2 cursor-pointer min-h-[48px]"
              >
                <MessageCircle className="w-4 h-4" />
                <span>WhatsApp Instant Help</span>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* 15. DOCTOR QUICK PROFILE & 16. CONTACT INFORMATION */}
      <section className="py-16 bg-[#FDFCFB]">
        <div className="max-w-7xl mx-auto px-4 sm:px-8 grid grid-cols-1 lg:grid-cols-12 gap-8">
          
          {/* Doctor Quick Profile */}
          <div className="lg:col-span-7 bg-white p-8 rounded-3xl border border-purple-100 shadow-sm flex flex-col sm:flex-row items-center gap-6">
            <div className="w-28 h-28 rounded-2xl overflow-hidden bg-purple-100 flex-shrink-0 border-2 border-purple-200">
              <img
                src="/dr-ys-babu.jpg"
                alt={DOCTOR_PROFILE.name}
                className="w-full h-full object-cover"
              />
            </div>
            <div className="space-y-2 text-center sm:text-left">
              <div className="text-xs font-bold text-purple-700 bg-purple-50 px-3 py-1 rounded-full inline-block">
                Senior Infertility Specialist
              </div>
              <h3 className="text-xl font-extrabold text-[#2D2D2D] font-heading">{DOCTOR_PROFILE.name}</h3>
              <p className="text-xs font-semibold text-gray-500">{DOCTOR_PROFILE.qualifications}</p>
              <p className="text-xs text-gray-600 leading-relaxed">{DOCTOR_PROFILE.bio}</p>
            </div>
          </div>

          {/* Contact Info Card */}
          <div className="lg:col-span-5 bg-white p-8 rounded-3xl border border-purple-100 shadow-sm space-y-4">
            <h3 className="text-lg font-extrabold text-[#2D2D2D] font-heading flex items-center gap-2">
              <MapPin className="w-5 h-5 text-[#582C83]" />
              <span>Clinic Location & Contact</span>
            </h3>

            <div className="space-y-3 text-xs text-gray-700">
              <div className="flex items-start gap-2">
                <MapPin className="w-4 h-4 text-purple-700 flex-shrink-0 mt-0.5" />
                <span>{CLINIC_CONTACT.address}</span>
              </div>
              <div className="flex items-center gap-2">
                <Clock className="w-4 h-4 text-purple-700 flex-shrink-0" />
                <span>{CLINIC_CONTACT.timings}</span>
              </div>
              <div className="flex items-center gap-2">
                <Phone className="w-4 h-4 text-emerald-600 flex-shrink-0" />
                <span>{CLINIC_CONTACT.phonePrimary}</span>
              </div>
            </div>

            <div className="pt-2 border-t border-purple-50 flex gap-3">
              <a
                href={CLINIC_CONTACT.googleMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 py-2.5 px-3 bg-purple-50 text-[#582C83] rounded-xl text-xs font-bold text-center border border-purple-100 hover:bg-purple-100 transition-colors"
              >
                Open Google Maps
              </a>
              <button
                onClick={() => onBookAppointment(data.title)}
                className="flex-1 py-2.5 px-3 bg-[#582C83] text-white rounded-xl text-xs font-bold text-center hover:bg-[#48236E] transition-colors"
              >
                Book Visit
              </button>
            </div>
          </div>

        </div>
      </section>

    </div>
  );
};
