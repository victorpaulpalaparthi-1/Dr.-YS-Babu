export interface VideoTestimonial {
  id: string;
  patientNames: string;
  location: string;
  condition: string;
  videoDuration: string;
  thumbnail: string;
  youtubeUrl: string;
  quote: string;
  babyName: string;
}

export interface MediaArticle {
  id: string;
  publication: string;
  logo: string;
  headline: string;
  date: string;
  excerpt: string;
  category: 'newspaper' | 'tv' | 'column' | 'press_release';
  image: string;
  readMoreUrl?: string;
}

export interface DetailedBook {
  id: string;
  title: string;
  subtitle: string;
  year: string;
  pages: number;
  language: string;
  coverImage: string;
  synopsis: string;
  targetAudience: string;
  keyChapters: string[];
  readerTestimonials: { readerName: string; location: string; comment: string; rating: number }[];
}

export const BATCH2_SUCCESS_STORIES = {
  hero: {
    title: "15,000+ Stories of Hope, Natural Conception & Happiness",
    subtitle: "Real stories from couples in Vijayawada, Andhra Pradesh, Telangana, and across India who achieved spontaneous pregnancy through Dr. Y.S. Babu's non-surgical allopathic care.",
    stats: [
      { value: "15,000+", label: "Natural Conceives" },
      { value: "92%", label: "PCOS Ovulation Rate" },
      { value: "85%", label: "Sperm Motility Elevation" },
      { value: "30+ Yrs", label: "Trusted Practice" }
    ]
  },
  featuredStories: [
    {
      id: "fs1",
      names: "Lakshmi & Srinivas Rao",
      location: "Guntur, Andhra Pradesh",
      duration: "Married 6 Years",
      condition: "Severe PCOS + Low Sperm Count",
      storyBefore: "Spent over ₹4 Lakhs on 2 failed IVF cycles in Hyderabad. Tensions and emotional stress were overwhelming.",
      storyAfter: "4 months of targeted insulin-sensitizing medication and sperm motility boosters with Dr. Y.S. Babu led to spontaneous natural conception.",
      babyName: "Baby Master Mokshith (Born 2024)",
      image: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&q=80&w=800"
    },
    {
      id: "fs2",
      names: "Anusha & Rajesh Kumar",
      location: "Vijayawada, Andhra Pradesh",
      duration: "Married 4.5 Years",
      condition: "Bilateral Fallopian Tubal Occlusion",
      storyBefore: "Told by two corporate hospitals that laparoscopic surgery or immediate IVF were their only choices.",
      storyAfter: "Underwent 5 months of anti-inflammatory micro-circulation therapy under Dr. Babu. HSG scan confirmed clear tubes, followed by immediate natural pregnancy.",
      babyName: "Baby Girl Sahasra",
      image: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80&w=800"
    },
    {
      id: "fs3",
      names: "Priyanka & Venkatesh",
      location: "Eluru, Andhra Pradesh",
      duration: "Married 8 Years",
      condition: "3 Failed IVF Attempts",
      storyBefore: "Faced 3 failed IVF cycles with poor endometrial lining response. Almost surrendered all hopes.",
      storyAfter: "Dr. Babu restored endometrial blood flow and uterine receptivity. Courier medicine support made treatments seamless from Eluru. Conceived twins naturally in 6 months!",
      babyName: "Twins Aadvik & Ananya",
      image: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=800"
    },
    {
      id: "fs4",
      names: "Sravanthi & Phanindra",
      location: "Hyderabad, Telangana (Courier Patient)",
      duration: "Married 5 Years",
      condition: "Severe Oligoasthenospermia (Motility < 10%)",
      storyBefore: "Advised to go for ICSI-IVF due to severe male factor infertility.",
      storyAfter: "Dr. Babu started a 90-day medical spermatogenesis regimen. Active motility jumped from 8% to 62%, resulting in natural pregnancy in month 4.",
      babyName: "Baby Boy Reyansh",
      image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=800"
    }
  ],
  videoTestimonials: [
    {
      id: "vt1",
      patientNames: "Kavitha & Ramesh",
      location: "Tirupati, AP",
      condition: "5 Years Infertility • PCOS Reversal",
      videoDuration: "3:45 min",
      thumbnail: "https://images.unsplash.com/photo-1516549655169-df83a0774514?auto=format&fit=crop&q=80&w=800",
      youtubeUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ",
      quote: "Dr. Y.S. Babu gave us clear hope when everyone else recommended IVF. Within 4 months, my ovulation normalized!",
      babyName: "Baby Girl Hasini"
    },
    {
      id: "vt2",
      patientNames: "Bhavani & Prasad",
      location: "Rajahmundry, AP",
      condition: "Tubal Block Reversal",
      videoDuration: "4:12 min",
      thumbnail: "https://images.unsplash.com/photo-1579684385127-1ef15d508118?auto=format&fit=crop&q=80&w=800",
      youtubeUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ",
      quote: "No surgery was needed! Dr. Babu's non-surgical tubal medicine opened my blockage in 5 months.",
      babyName: "Baby Boy Charvik"
    },
    {
      id: "vt3",
      patientNames: "Deepika & Murali",
      location: "Visakhapatnam, AP",
      condition: "Low Sperm Count Recovery",
      videoDuration: "3:20 min",
      thumbnail: "https://images.unsplash.com/photo-1584515979956-d9f6e5d09982?auto=format&fit=crop&q=80&w=800",
      youtubeUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ",
      quote: "Sperm count improved from 6 million to 45 million in 3 months. Courier medicine was delivered promptly every month.",
      babyName: "Baby Boy Karthikeya"
    }
  ],
  babyWall: [
    {
      babyName: "Baby Mokshith",
      parents: "Lakshmi & Srinivas",
      location: "Guntur",
      year: "2024",
      image: "https://images.unsplash.com/photo-1555252333-9f8e92e65df9?auto=format&fit=crop&q=80&w=600"
    },
    {
      babyName: "Baby Sahasra",
      parents: "Anusha & Rajesh",
      location: "Vijayawada",
      year: "2023",
      image: "https://images.unsplash.com/photo-1519689680058-324335c77eba?auto=format&fit=crop&q=80&w=600"
    },
    {
      babyName: "Twins Aadvik & Ananya",
      parents: "Priyanka & Venkatesh",
      location: "Eluru",
      year: "2023",
      image: "https://images.unsplash.com/photo-1522771739844-6a9f6d5f14af?auto=format&fit=crop&q=80&w=600"
    },
    {
      babyName: "Baby Reyansh",
      parents: "Sravanthi & Phanindra",
      location: "Hyderabad",
      year: "2024",
      image: "https://images.unsplash.com/photo-1546015720-b8b30df5857f?auto=format&fit=crop&q=80&w=600"
    }
  ],
  faqs: [
    {
      id: "sf1",
      category: "general" as const,
      question: "How are these success stories verified?",
      answer: "Every success story on our website represents a real patient treated at Dr. Y.S. Babu Trust Clinic in Vijayawada. Medical documentation, including pre-treatment diagnostic scans (HSG, Semen Analysis, Follicular USG) and post-conception obstetric scan reports, are maintained confidentially in our clinical database."
    },
    {
      id: "sf2",
      category: "general" as const,
      question: "What is the average timeline to achieve natural pregnancy?",
      answer: "Most couples achieve natural conception between 3 to 6 months of starting treatment. The timeline depends on underlying root causes: hormonal ovulation balance takes 2–4 menstrual cycles, while spermatogenesis (sperm production cycle) requires 60–90 days."
    },
    {
      id: "sf3",
      category: "courier" as const,
      question: "Do outstation patients achieve the same high success rate?",
      answer: "Yes! Over 40% of our successful pregnancies are couples living in Hyderabad, Vizag, Bangalore, Chennai, and abroad who received monthly medicine dispatches via our fast courier support system following video tele-consultations."
    }
  ]
};

export const BATCH2_AWARDS = {
  hero: {
    title: "Awards, Honors & Medical Recognition",
    subtitle: "Over 30 years of clinical excellence, pioneering research, and dedicated service in natural reproductive healthcare recognized across Andhra Pradesh and India.",
    stats: [
      { value: "18+", label: "Medical Awards" },
      { value: "30+ Yrs", label: "Clinical Dedicated Care" },
      { value: "100+", label: "Free Health Camps" },
      { value: "State Honor", label: "Lifetime Achievement" }
    ]
  },
  accreditations: [
    { name: "Vijayawada Obstetrics & Gynaecology Society (VOGS)", role: "Senior Executive Council Member" },
    { name: "Federation of Obstetric & Gynaecological Societies of India (FOGSI)", role: "Life Member" },
    { name: "Indian Medical Association (IMA) Vijayawada", role: "Active Senior Member" },
    { name: "Andhra Pradesh Medical Council", role: "Registered Medical Practitioner (APMC)" },
    { name: "Indian Fertility Society (IFS)", role: "Senior Member" }
  ],
  awardsList: [
    {
      year: "2023",
      title: "Lifetime Achievement Award in Reproductive Medicine",
      organization: "Andhra Pradesh Medical Association & Health Forum",
      description: "Conferred for pioneering non-surgical allopathic fertility protocols that enabled over 15,000 families to conceive naturally without surgery or unnecessary IVF.",
      badge: "State Level Honor",
      image: "https://images.unsplash.com/photo-1578574577315-3fbeb0cecdc2?auto=format&fit=crop&q=80&w=800"
    },
    {
      year: "2021",
      title: "Excellence in Gynecological Care Award",
      organization: "Vijayawada Healthcare Leadership Excellence Summit",
      description: "Honored as the most trusted senior gynecologist and fertility specialist in Coastal Andhra for transparent and ethical patient care.",
      badge: "Excellence Award",
      image: "https://images.unsplash.com/photo-1567427017947-545c5f8d16ad?auto=format&fit=crop&q=80&w=800"
    },
    {
      year: "2018",
      title: "Pioneer in Non-Surgical Fallopian Tubal Care",
      organization: "South Indian Reproductive Medicine Congress",
      description: "Awarded for groundbreaking clinical presentation demonstrating medical anti-inflammatory tubal resolution without surgical intervention.",
      badge: "Research Award",
      image: "https://images.unsplash.com/photo-1581056771107-24ca5f033842?auto=format&fit=crop&q=80&w=800"
    },
    {
      year: "2015",
      title: "Community Healthcare Hero Award",
      organization: "Krishna District Rotary International Trust",
      description: "Acknowledging over 100 free rural healthcare and fertility screening camps conducted for underprivileged couples across Andhra Pradesh.",
      badge: "Social Service",
      image: "https://images.unsplash.com/photo-1532938911079-1b06ac7ceec7?auto=format&fit=crop&q=80&w=800"
    }
  ]
};

export const BATCH2_MEDIA = {
  hero: {
    title: "Media Coverage, Press & Health Broadcasts",
    subtitle: "Dr. Y.S. Babu's medical insights and public health awareness initiatives featured across leading newspapers, TV channels, and medical journals.",
  },
  pressArticles: [
    {
      id: "pa1",
      publication: "Eenadu Daily",
      logo: "Eenadu",
      headline: "Non-Surgical Natural Conception: A New Hope for Infertile Couples in Andhra Pradesh",
      date: "October 14, 2023",
      excerpt: "Dr. Y.S. Babu explains how 80% of couples struggling with PCOS or tubal inflammation can achieve natural pregnancy through precision allopathic therapy without expensive IVF.",
      category: "newspaper" as const,
      image: "https://images.unsplash.com/photo-1585829365295-ab7cd400c167?auto=format&fit=crop&q=80&w=800"
    },
    {
      id: "pa2",
      publication: "Sakshi Healthcare",
      logo: "Sakshi",
      headline: "Addressing Male Factor Infertility: Sperm Count & Motility Can Be Improved Naturally",
      date: "May 22, 2023",
      excerpt: "Exclusive interview with senior specialist Dr. Y.S. Babu on anti-oxidant protocols and endocrinological management of Oligospermia.",
      category: "newspaper" as const,
      image: "https://images.unsplash.com/photo-1504711434969-e33886168f5c?auto=format&fit=crop&q=80&w=800"
    },
    {
      id: "pa3",
      publication: "Andhra Jyothy",
      logo: "Andhra Jyothy",
      headline: "Understanding Tubal Occlusion: Why Surgery Isn't Always the First Step",
      date: "January 18, 2022",
      excerpt: "Clinical feature on non-invasive medical resolution of pelvic inflammatory disease and tubal patency restoration in Vijayawada.",
      category: "newspaper" as const,
      image: "https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?auto=format&fit=crop&q=80&w=800"
    },
    {
      id: "pa4",
      publication: "The Hindu (Health Feature)",
      logo: "The Hindu",
      headline: "Ethical Infertility Management in Regional India",
      date: "August 09, 2021",
      excerpt: "A profile on Dr. Y.S. Babu Trust Clinic's 30-year journey of providing transparent, affordable healthcare in Krishna district.",
      category: "newspaper" as const,
      image: "https://images.unsplash.com/photo-1516549655169-df83a0774514?auto=format&fit=crop&q=80&w=800"
    }
  ],
  tvInterviews: [
    {
      id: "tv1",
      title: "TV9 Doctor Live: Overcoming PCOS & Conceiving Naturally",
      channel: "TV9 Telugu",
      date: "2023",
      duration: "18:45 min",
      description: "Dr. Y.S. Babu addresses caller queries live on TV9, explaining follicular tracking and lifestyle metabolic regulation.",
      thumbnail: "https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&q=80&w=800",
      youtubeUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ"
    },
    {
      id: "tv2",
      title: "NTV Arogyam: Truths & Myths About IVF and Natural Pregnancy",
      channel: "NTV News",
      date: "2022",
      duration: "22:10 min",
      description: "A comprehensive health show detailing why natural allopathic care should precede invasive surgical procedures.",
      thumbnail: "https://images.unsplash.com/photo-1579684385127-1ef15d508118?auto=format&fit=crop&q=80&w=800",
      youtubeUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ"
    },
    {
      id: "tv3",
      title: "TV5 Health Special: Male Fertility & Sperm Count Enhancement",
      channel: "TV5 News",
      date: "2021",
      duration: "15:30 min",
      description: "Dr. Babu discusses spermatogenesis cycles, varicocele care, and anti-oxidant therapies.",
      thumbnail: "https://images.unsplash.com/photo-1584515979956-d9f6e5d09982?auto=format&fit=crop&q=80&w=800",
      youtubeUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ"
    }
  ]
};

export const BATCH2_BOOKS: DetailedBook[] = [
  {
    id: "b1",
    title: "Understanding Natural Conception",
    subtitle: "A Comprehensive Medical Guide for Couples Navigating Infertility Challenges Naturally",
    year: "2018",
    pages: 240,
    language: "Telugu & English Edition",
    coverImage: "https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?auto=format&fit=crop&q=80&w=800",
    synopsis: "Authored by Dr. Yakkati Sudhakar Babu, this landmark medical guidebook demystifies the biological process of conception for everyday couples. It breaks down complex reproductive endocrinology into clear, empowering knowledge.",
    targetAudience: "Couples seeking clear medical answers before embarking on expensive medical procedures.",
    keyChapters: [
      "Understanding the Female Ovarian Reserve & Ovulation Window",
      "Semen Analysis Parameters Explained Simply",
      "The Physiology of Fallopian Tubes & Implantation",
      "PCOS: Root Causes & Medical Remedies",
      "De-stressing the Infertility Journey: Mind-Body Harmony"
    ],
    readerTestimonials: [
      {
        readerName: "Kavya & Sriman (Vijayawada)",
        location: "Vijayawada",
        comment: "This book answered all our doubts when we were feeling lost. Dr. Babu's guidance gave us confidence to pursue natural treatment.",
        rating: 5
      },
      {
        readerName: "Dr. M. Kameswari",
        location: "Guntur",
        comment: "An excellent patient education masterpiece. Every newly married couple facing conception delays should read this.",
        rating: 5
      }
    ]
  },
  {
    id: "b2",
    title: "Overcoming PCOS & Hormonal Infertility",
    subtitle: "Evidence-Based Metabolic & Pharmacological Protocols for Ovulation Restoration",
    year: "2021",
    pages: 280,
    language: "English & Telugu",
    coverImage: "https://images.unsplash.com/photo-1532012197267-da84d127e765?auto=format&fit=crop&q=80&w=800",
    synopsis: "PCOS is one of the leading causes of female ovulation failure. In this dedicated volume, Dr. Babu provides a deep-dive into insulin resistance, hyperandrogenism, and targeted allopathic ovulation induction.",
    targetAudience: "Women diagnosed with PCOS, irregular periods, anovulatory cycles, or weight-stubborn hormonal imbalances.",
    keyChapters: [
      "The Insulin-Androgen Axis in PCOS",
      "Selecting the Right Ovulation Inducers Safely",
      "Follicular Tracking Ultrasound Demystified",
      "Dietary & Lifestyle Interventions in Indian Food Habits",
      "Maintaining Uterine Lining Health for Successful Implantation"
    ],
    readerTestimonials: [
      {
        readerName: "Sunitha Rao",
        location: "Hyderabad",
        comment: "I followed the dietary and medication principles outlined in Chapter 4. My periods became regular and I conceived naturally in 4 months!",
        rating: 5
      }
    ]
  },
  {
    id: "b3",
    title: "Male Factor Infertility Solutions",
    subtitle: "Non-Surgical Medical Management for Oligospermia, Asthenospermia & Varicocele",
    year: "2022",
    pages: 210,
    language: "Telugu & English",
    coverImage: "https://images.unsplash.com/photo-1497633762265-9d179a990aa6?auto=format&fit=crop&q=80&w=800",
    synopsis: "Male fertility issues account for nearly half of all conception difficulties. This book offers an evidence-based roadmap for boosting sperm count, active motility, and normal morphology naturally.",
    targetAudience: "Men diagnosed with low sperm count, poor motility, oxidative stress, or Grade 1/2 varicocele.",
    keyChapters: [
      "The 72-Day Spermatogenesis Cycle Explained",
      "Antioxidant Therapy & Scrotal Thermal Regulation",
      "Managing Work Stress & Environmental Toxins",
      "Non-Surgical Guidance for Low Sperm Motility",
      "Hormonal Axis (FSH, LH, Testosterone) Evaluation"
    ],
    readerTestimonials: [
      {
        readerName: "Naresh V.",
        location: "Visakhapatnam",
        comment: "Very informative and practical. Showed me how simple lifestyle and medical changes could dramatically improve my sperm parameters.",
        rating: 5
      }
    ]
  }
];

export const BATCH2_OUTSTATION = {
  hero: {
    title: "Guidance for Outstation & Tele-Consult Patients",
    subtitle: "Seamless natural fertility care for couples visiting Vijayawada from other districts, Telangana, Pan-India, and abroad. Enjoy express OPD diagnostics and Courier Medicine Support.",
    stats: [
      { value: "15+ States", label: "Patients Served" },
      { value: "10,000+", label: "Courier Medicines Sent" },
      { value: "1-Day", label: "Express OPD Diagnostics" },
      { value: "24/7", label: "WhatsApp Support" }
    ]
  },
  pathways: {
    inPerson: {
      title: "In-Person Visit to Vijayawada OPD",
      description: "Ideal for couples who want a face-to-face consultation and same-day comprehensive follicular & diagnostic evaluation with Dr. Y.S. Babu.",
      highlights: [
        "Express 1-day evaluation: complete all scans and blood tests in a single visit",
        "Located conveniently on BMPS Road, Prasadampadu, Vijayawada Rural",
        "Just 10 minutes from Vijayawada Railway Station (4 km)",
        "15 minutes from Pandit Nehru Bus Station (5 km)",
        "30 minutes from Vijayawada Gannavaram Airport (18 km)",
        "Partner hotel accommodation assistance nearby for comfortable stay"
      ]
    },
    teleConsult: {
      title: "Video Tele-Consultation & Courier Medicine Support",
      description: "Designed for couples who cannot travel immediately to Vijayawada due to work, distance, or international residence.",
      steps: [
        {
          step: "1",
          title: "Share Medical Reports via WhatsApp",
          desc: "Send your recent ultrasound scans, blood tests, and semen analysis reports directly to our secure WhatsApp line (+91 70953 46063)."
        },
        {
          step: "2",
          title: "Scheduled Video Call with Dr. Y.S. Babu",
          desc: "Dr. Babu conducts a 1-on-1 video consultation to review your medical history, discuss symptoms, and formulate your customized treatment plan."
        },
        {
          step: "3",
          title: "Fast Sealed Courier Medicine Dispatch",
          desc: "Our clinic pharmacy packs fresh, sealed, genuine allopathic medications with a clear daily dosage chart and dispatches them via express courier to your doorstep across India."
        },
        {
          step: "4",
          title: "Continuous WhatsApp Guidance",
          desc: "Stay connected with Dr. Babu's medical team for cycle tracking, dosage queries, and regular progress reviews."
        }
      ]
    }
  },
  nearbyHotels: [
    { name: "Hotel Gateway Vijayawada (Taj Group)", distance: "1.5 km", budget: "Luxury" },
    { name: "Quality Hotel DV Manor", distance: "2.0 km", budget: "Premium" },
    { name: "Hotel Kayines Trades", distance: "0.8 km", budget: "Comfortable / Family" },
    { name: "Hotel Park Iris", distance: "1.2 km", budget: "Budget Friendly" }
  ]
};
