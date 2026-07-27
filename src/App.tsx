import React, { useState, useEffect } from 'react';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { FeaturedInSection } from './components/FeaturedInSection';
import { ProblemSection } from './components/ProblemSection';
import { WhyChooseSection } from './components/WhyChooseSection';
import { TreatmentsSection } from './components/TreatmentsSection';
import { TreatmentJourney } from './components/TreatmentJourney';
import { SuccessStoriesSection } from './components/SuccessStoriesSection';
import { AwardsSection } from './components/AwardsSection';
import { DoctorBioSection } from './components/DoctorBioSection';
import { PatientEducationSection } from './components/PatientEducationSection';
import { FAQSection } from './components/FAQSection';
import { FinalCTASection } from './components/FinalCTASection';
import { Footer } from './components/Footer';
import { AppointmentModal } from './components/AppointmentModal';
import { FloatingCTA } from './components/FloatingCTA';
import { AboutPage } from './pages/AboutPage';
import { TreatmentsOverviewPage } from './pages/TreatmentsOverviewPage';
import { SuccessStoriesPage } from './pages/SuccessStoriesPage';
import { AwardsPage } from './pages/AwardsPage';
import { MediaCoveragePage } from './pages/MediaCoveragePage';
import { BooksPage } from './pages/BooksPage';
import { PatientJourneyPage } from './pages/PatientJourneyPage';
import { OutstationPatientsPage } from './pages/OutstationPatientsPage';
import { BlogHomePage } from './pages/BlogHomePage';
import { BlogArticlePage } from './pages/BlogArticlePage';
import { FaqPage } from './pages/FaqPage';
import { ContactUsPage } from './pages/ContactUsPage';
import { BookAppointmentPage } from './pages/BookAppointmentPage';
import { ThankYouPage } from './pages/ThankYouPage';
import { NotFoundPage } from './pages/NotFoundPage';
import { PrivacyPolicyPage } from './pages/PrivacyPolicyPage';
import { TermsConditionsPage } from './pages/TermsConditionsPage';
import { MedicalDisclaimerPage } from './pages/MedicalDisclaimerPage';
import { ServicePageTemplate } from './components/ServicePageTemplate';
import { TREATMENT_DETAILS_DATA } from './data/treatmentDetailsData';
import { Treatment } from './types';

export default function App() {
  const [currentPage, setCurrentPage] = useState<string>('home');
  const [activeArticleSlug, setActiveArticleSlug] = useState<string>('pcos-natural-pregnancy-without-ivf');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedTreatment, setSelectedTreatment] = useState<Treatment | null>(null);
  const [appointmentConcern, setAppointmentConcern] = useState<string>('');

  // Synchronize hash with page state for deep-linking & SEO friendliness
  useEffect(() => {
    const handleHashChange = () => {
      const hash = window.location.hash.replace('#', '');
      const validPages = [
        'about-dr-ys-babu', 
        'treatments-overview', 
        'success-stories', 
        'awards-recognition', 
        'media-coverage', 
        'books', 
        'patient-journey', 
        'outstation-patients',
        'blog',
        'faqs-page',
        'contact-us',
        'book-appointment',
        'thank-you',
        '404',
        'privacy-policy',
        'terms-and-conditions',
        'medical-disclaimer'
      ];
      if (hash && hash.startsWith('blog/')) {
        const slug = hash.replace('blog/', '');
        setActiveArticleSlug(slug);
        setCurrentPage('blog-article');
      } else if (hash && (validPages.includes(hash) || TREATMENT_DETAILS_DATA[hash])) {
        setCurrentPage(hash);
      } else if (!hash || hash.startsWith('why-choose') || hash.startsWith('journey') || hash.startsWith('testimonials') || hash.startsWith('faqs') || hash.startsWith('awards')) {
        setCurrentPage('home');
      }
    };

    handleHashChange();
    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  const handleNavigatePage = (pageId: string) => {
    if (pageId.startsWith('blog/')) {
      const slug = pageId.replace('blog/', '');
      setActiveArticleSlug(slug);
      setCurrentPage('blog-article');
      window.location.hash = pageId;
    } else {
      setCurrentPage(pageId);
      window.location.hash = pageId;
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleOpenAppointment = (treatment?: Treatment, concern?: string) => {
    if (treatment) {
      setSelectedTreatment(treatment);
      setAppointmentConcern(treatment.title);
    } else if (concern) {
      setSelectedTreatment(null);
      setAppointmentConcern(concern);
    } else {
      setSelectedTreatment(null);
      setAppointmentConcern('');
    }
    setIsModalOpen(true);
  };

  // Render content based on current route
  const renderMainContent = () => {
    if (currentPage === 'about-dr-ys-babu') {
      return (
        <AboutPage
          onBookAppointment={() => handleOpenAppointment(undefined, 'General OPD Consultation')}
          onNavigatePage={handleNavigatePage}
        />
      );
    }

    if (currentPage === 'treatments-overview') {
      return (
        <TreatmentsOverviewPage
          onBookAppointment={(concern) => handleOpenAppointment(undefined, concern || 'Treatments Overview')}
          onNavigatePage={handleNavigatePage}
        />
      );
    }

    if (currentPage === 'success-stories') {
      return (
        <SuccessStoriesPage
          onBookAppointment={(concern) => handleOpenAppointment(undefined, concern || 'Success Stories Consultation')}
          onNavigatePage={handleNavigatePage}
        />
      );
    }

    if (currentPage === 'awards-recognition') {
      return (
        <AwardsPage
          onBookAppointment={(concern) => handleOpenAppointment(undefined, concern || 'Awards Consultation')}
          onNavigatePage={handleNavigatePage}
        />
      );
    }

    if (currentPage === 'media-coverage') {
      return (
        <MediaCoveragePage
          onBookAppointment={(concern) => handleOpenAppointment(undefined, concern || 'Media Inquiry Consultation')}
          onNavigatePage={handleNavigatePage}
        />
      );
    }

    if (currentPage === 'books') {
      return (
        <BooksPage
          onBookAppointment={(concern) => handleOpenAppointment(undefined, concern || 'Book Reader Consultation')}
          onNavigatePage={handleNavigatePage}
        />
      );
    }

    if (currentPage === 'patient-journey') {
      return (
        <PatientJourneyPage
          onBookAppointment={(concern) => handleOpenAppointment(undefined, concern || 'Patient Journey Step 1')}
          onNavigatePage={handleNavigatePage}
        />
      );
    }

    if (currentPage === 'outstation-patients') {
      return (
        <OutstationPatientsPage
          onBookAppointment={(concern) => handleOpenAppointment(undefined, concern || 'Outstation Consultation')}
          onNavigatePage={handleNavigatePage}
        />
      );
    }

    if (currentPage === 'blog') {
      return (
        <BlogHomePage
          onSelectArticle={(slug) => handleNavigatePage(`blog/${slug}`)}
          onBookAppointment={(concern) => handleOpenAppointment(undefined, concern || 'Blog Consultation')}
          onNavigatePage={handleNavigatePage}
        />
      );
    }

    if (currentPage === 'blog-article') {
      return (
        <BlogArticlePage
          articleSlug={activeArticleSlug}
          onNavigateBlog={(slug) => handleNavigatePage(`blog/${slug}`)}
          onBookAppointment={(concern) => handleOpenAppointment(undefined, concern)}
          onNavigatePage={handleNavigatePage}
        />
      );
    }

    if (currentPage === 'faqs-page') {
      return (
        <FaqPage
          onBookAppointment={(concern) => handleOpenAppointment(undefined, concern || 'FAQ Enquiry')}
          onNavigatePage={handleNavigatePage}
        />
      );
    }

    if (currentPage === 'contact-us') {
      return (
        <ContactUsPage
          onBookAppointment={(concern) => handleOpenAppointment(undefined, concern || 'Contact Page Enquiry')}
          onNavigatePage={handleNavigatePage}
        />
      );
    }

    if (currentPage === 'book-appointment') {
      return (
        <BookAppointmentPage
          initialConcern={appointmentConcern}
          onNavigatePage={handleNavigatePage}
        />
      );
    }

    if (currentPage === 'thank-you') {
      return (
        <ThankYouPage
          onNavigatePage={handleNavigatePage}
        />
      );
    }

    if (currentPage === '404') {
      return (
        <NotFoundPage
          onNavigatePage={handleNavigatePage}
          onBookAppointment={(concern) => handleOpenAppointment(undefined, concern)}
        />
      );
    }

    if (currentPage === 'privacy-policy') {
      return (
        <PrivacyPolicyPage
          onNavigatePage={handleNavigatePage}
        />
      );
    }

    if (currentPage === 'terms-and-conditions') {
      return (
        <TermsConditionsPage
          onNavigatePage={handleNavigatePage}
        />
      );
    }

    if (currentPage === 'medical-disclaimer') {
      return (
        <MedicalDisclaimerPage
          onNavigatePage={handleNavigatePage}
          onBookAppointment={(concern) => handleOpenAppointment(undefined, concern)}
        />
      );
    }

    if (TREATMENT_DETAILS_DATA[currentPage]) {
      return (
        <ServicePageTemplate
          data={TREATMENT_DETAILS_DATA[currentPage]}
          onBookAppointment={(concern) => handleOpenAppointment(undefined, concern)}
          onNavigatePage={handleNavigatePage}
        />
      );
    }

    // Default: Approved Homepage
    return (
      <main>
        {/* 1. Hero Section */}
        <HeroSection onBookAppointment={() => handleOpenAppointment()} />

        {/* 2. Featured In Section (Credibility & Media) */}
        <FeaturedInSection onBookAppointment={() => handleOpenAppointment()} />

        {/* 3. The Problem Section */}
        <ProblemSection onBookAppointment={() => handleOpenAppointment()} />

        {/* 4. Why Choose Dr. Y.S. Babu */}
        <WhyChooseSection onBookAppointment={() => handleOpenAppointment()} />

        {/* 5. Treatments Card Grid */}
        <TreatmentsSection
          onSelectTreatment={(t) => handleOpenAppointment(t)}
          onBookAppointment={() => handleOpenAppointment()}
          onNavigatePage={handleNavigatePage}
        />

        {/* 6. Treatment Journey 5-Step Timeline */}
        <TreatmentJourney onBookAppointment={() => handleOpenAppointment()} />

        {/* 7. Success Stories, Testimonials & Baby Wall */}
        <SuccessStoriesSection />

        {/* 8. Awards, Recognition & Media */}
        <AwardsSection />

        {/* 9. Meet Dr. Y.S. Babu (Doctor Spotlight) */}
        <DoctorBioSection onBookAppointment={() => handleOpenAppointment()} />

        {/* 10. Patient Education Centre */}
        <PatientEducationSection onBookAppointment={() => handleOpenAppointment()} />

        {/* 11. Frequently Asked Questions Accordion */}
        <FAQSection />

        {/* 12. Final Hopeful CTA & Appointment Form */}
        <FinalCTASection initialConcern={appointmentConcern || (selectedTreatment ? selectedTreatment.title : '')} />
      </main>
    );
  };

  return (
    <div className="min-h-screen bg-[#FAF8FC] text-[#1F192F] font-sans relative selection:bg-[#582C83] selection:text-white">
      {/* Top Header & Navigation */}
      <Navbar
        currentPage={currentPage}
        onNavigatePage={handleNavigatePage}
        onBookAppointment={() => handleNavigatePage('book-appointment')}
      />

      {/* Page Content */}
      {renderMainContent()}

      {/* Footer */}
      <Footer onNavigatePage={handleNavigatePage} />

      {/* Interactive Floating CTAs & Appointment Modal */}
      <FloatingCTA onBookAppointment={() => handleOpenAppointment()} />
      
      <AppointmentModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        selectedTreatment={selectedTreatment}
      />
    </div>
  );
}

