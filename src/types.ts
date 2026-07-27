export interface Treatment {
  id: string;
  title: string;
  category: 'female' | 'male' | 'advanced';
  shortDesc: string;
  detailedDesc: string;
  keyFacts: string[];
  successRate: string;
  iconName: string;
  badge?: string;
  image: string;
}

export interface Testimonial {
  id: string;
  patientNames: string;
  location: string;
  duration: string;
  condition: string;
  story: string;
  videoUrl?: string;
  thumbnail: string;
  babyName?: string;
  rating: number;
}

export interface AwardItem {
  id: string;
  year: string;
  title: string;
  organization: string;
  description: string;
  badge: string;
  image: string;
}

export interface FAQItem {
  id: string;
  category: 'general' | 'treatment' | 'consultation' | 'courier';
  question: string;
  answer: string;
}

export interface DoctorProfile {
  name: string;
  qualifications: string;
  experienceYears: number;
  naturalPregnanciesCount: string;
  specialization: string;
  bio: string;
  mission: string;
  books: { title: string; desc: string; year: string }[];
  communityWork: string[];
  location: string;
  image?: string;
}

export interface AppointmentFormData {
  fullName: string;
  phone: string;
  email: string;
  city: string;
  consultationType: 'opd_vijayawada' | 'online_courier';
  preferredDate: string;
  healthConcern: string;
  previousTreatments: string;
}
