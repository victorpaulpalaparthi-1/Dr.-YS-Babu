import { defineConfig } from 'vite';
import { resolve } from 'path';

export default defineConfig({
  server: {
    port: 3000,
    host: '0.0.0.0',
  },
  preview: {
    port: 3000,
    host: '0.0.0.0',
  },
  build: {
    rollupOptions: {
      input: {
        main: resolve(__dirname, 'index.html'),
        about: resolve(__dirname, 'about.html'),
        awards: resolve(__dirname, 'awards.html'),
        books: resolve(__dirname, 'books.html'),
        contact: resolve(__dirname, 'contact.html'),
        faq: resolve(__dirname, 'faq.html'),
        mediaCoverage: resolve(__dirname, 'media-coverage.html'),
        medicalDisclaimer: resolve(__dirname, 'medical-disclaimer.html'),
        outstationPatients: resolve(__dirname, 'outstation-patients.html'),
        patientJourney: resolve(__dirname, 'patient-journey.html'),
        privacyPolicy: resolve(__dirname, 'privacy-policy.html'),
        successStories: resolve(__dirname, 'success-stories.html'),
        termsConditions: resolve(__dirname, 'terms-conditions.html'),
        treatments: resolve(__dirname, 'treatments.html'),
        notFound: resolve(__dirname, '404.html'),
      },
    },
  },
});
