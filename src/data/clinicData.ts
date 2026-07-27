import { DoctorProfile, Treatment, Testimonial, AwardItem, FAQItem } from '../types';

export const CLINIC_CONTACT = {
  name: "Dr. Y.S. Babu Trust Clinic",
  doctorName: "Dr. Yakkati Sudhakar Babu (Dr. Y.S. Babu)",
  degrees: "MBBS, DGO",
  phonePrimary: "+91 70953 46063",
  phoneSecondary: "+91 79002 20003",
  whatsappNumber: "917095346063",
  whatsappFormatted: "+91 70953 46063",
  email: "drysbabutrustclinic@gmail.com",
  address: "Dr. Y.S. Babu Trust Clinic, Ravindra Bharathi School Road, BMPS Road, Prasadampadu, Vijayawada Rural – 521108, Andhra Pradesh, India",
  shortAddress: "Ravindra Bharathi School Road, BMPS Road, Prasadampadu, Vijayawada Rural – 521108",
  timings: "Monday – Saturday: 9:00 AM – 5:00 PM",
  consultationFee: "₹500 (Valid for one year or until pregnancy is achieved.)",
  googleMapsUrl: "https://www.google.com/maps/place/GM9R%2BQCW+Dr+ys+babu+trust+clinic,+SER+Center,+Prasadampadu,+currency+nagar,+Vijayawada,+Ramavarappadu,+Andhra+Pradesh+521108/@16.5194992,80.691082,15z/data=!4m6!3m5!1s0x3a35e5000fbf9667:0x64fe213721f6e1a5!8m2!3d16.5194992!4d80.691082!16s%2Fg%2F11npty_5qp",
  websiteUrl: "https://drysbabutrustclinic.com",
  youtubeHub: "https://www.youtube.com/@yakkatihub",
  youtubeClinic: "https://www.youtube.com/@dr.ysbabutrustclinic",
  instagram: "https://www.instagram.com/dr.ysbabu",
  experienceYears: 30,
  naturalPregnancies: "15,000+",
  googleRating: 4.9,
  reviewsCount: 1840,
};

export const DOCTOR_PROFILE: DoctorProfile = {
  name: "Dr. Yakkati Sudhakar Babu",
  qualifications: "MBBS, DGO (Senior Gynecologist & Fertility Specialist)",
  experienceYears: 30,
  naturalPregnanciesCount: "15,000+",
  specialization: "Evidence-Based Allopathic Natural Fertility Management",
  location: "Vijayawada, Andhra Pradesh",
  image: "/dr-ys-babu.jpg",
  bio: "Dr. Yakkati Sudhakar Babu is a legendary figure in reproductive medicine across Andhra Pradesh and Telangana. With over three decades of clinical dedication, he pioneered the evidence-based natural pregnancy protocol. His approach zeroes in on root-cause physiological corrections—restoring hormonal harmony, uterine receptivity, and seminal motility through precision allopathic therapy before recommending invasive procedures.",
  mission: "To provide every desiring couple with honest, compassionate, and scientifically proven natural fertility treatment, making the dream of parenthood achievable without financial strain or unnecessary surgical interventions.",
  books: [
    {
      title: "Understanding Natural Conception",
      desc: "A comprehensive medical guide for couples navigating infertility challenges naturally.",
      year: "2018"
    },
    {
      title: "Overcoming PCOS & Hormonal Infertility",
      desc: "Evidence-based lifestyle and medical protocols for metabolic reproductive health.",
      year: "2021"
    }
  ],
  communityWork: [
    "Organized 120+ free rural fertility & maternal health awareness camps in Krishna and Guntur districts.",
    "Free consultation & subsidized diagnostic support for underprivileged couples through Y.S. Babu Charitable Trust.",
    "Promoter of adolescent reproductive wellness and cervical cancer awareness seminars."
  ]
};

export const TREATMENTS: Treatment[] = [
  {
    id: "pcos-pcod",
    title: "PCOS & PCOD Natural Reversal",
    category: "female",
    shortDesc: "Targeted metabolic and hormonal regulation to restore natural, healthy ovulation cycles.",
    detailedDesc: "PCOS is often a metabolic disturbance that halts regular follicle maturation. Dr. Y.S. Babu's approach combines precision insulin-sensitizing allopathic medication with targeted follicular stimulation to achieve spontaneous monthly ovulation.",
    keyFacts: [
      "Restores natural monthly ovulation without hyper-stimulation",
      "Treats underlying insulin resistance & androgen elevation",
      "Customized follicle tracking and timing optimization"
    ],
    successRate: "92% ovulation restoration rate",
    iconName: "Activity",
    badge: "Most Common",
    image: "https://images.unsplash.com/photo-1579684385127-1ef15d508118?auto=format&fit=crop&q=80&w=600"
  },
  {
    id: "tubal-block",
    title: "Tubal Blockage Medical Care",
    category: "female",
    shortDesc: "Non-surgical therapeutic protocols to clear fallopian tube inflammation and mucus blockages.",
    detailedDesc: "In many cases, tubal occlusion is caused by localized chronic pelvic inflammation, spasm, or mild adhesions. Through targeted anti-inflammatory regimens and micro-vascular circulation therapy, fallopian patency is frequently restored naturally.",
    keyFacts: [
      "Avoids invasive tubal re-cannulation surgery when possible",
      "Treats pelvic inflammatory disease (PID) & localized spasms",
      "Non-invasive radiological verification after treatment"
    ],
    successRate: "High success in inflammatory blockages",
    iconName: "ShieldCheck",
    badge: "Non-Surgical",
    image: "https://images.unsplash.com/photo-1584515979956-d9f6e5d09982?auto=format&fit=crop&q=80&w=600"
  },
  {
    id: "male-infertility",
    title: "Oligospermia & Sperm Motility Enhancement",
    category: "male",
    shortDesc: "Evidence-based spermatogenesis protocol to raise sperm count, motility, and normal morphology.",
    detailedDesc: "Male factor infertility contributes to over 40% of conception delays. Dr. Y.S. Babu provides systematic endocrinological & anti-oxidant therapies to boost testicular micro-circulation and elevate sperm parameters rapidly.",
    keyFacts: [
      "Treats low sperm count (Oligospermia) & low motility (Asthenospermia)",
      "Reduces seminal oxidative stress and DNA fragmentation",
      "Noticeable improvement in sperm metrics within 60–90 days"
    ],
    successRate: "Over 85% motility improvement rate",
    iconName: "Zap",
    badge: "Male Wellness",
    image: "https://images.unsplash.com/photo-1581594693702-fbdc51b2763b?auto=format&fit=crop&q=80&w=600"
  },
  {
    id: "azoospermia",
    title: "Azoospermia Natural Management",
    category: "male",
    shortDesc: "Thorough hormonal evaluation to distinguish & treat non-obstructive azoospermia.",
    detailedDesc: "A zero sperm count diagnosis can feel devastating. Dr. Babu conducts detailed hormone assays (FSH, LH, Testosterone) to activate latent spermatogenesis in suitable candidates without jumping straight to donor sperm.",
    keyFacts: [
      "Differential diagnosis between obstructive vs non-obstructive cases",
      "Hormonal axis re-balancing to stimulate natural sperm release",
      "Ethical, transparent medical guidance for couples"
    ],
    successRate: "Proven breakthrough protocols",
    iconName: "FileSpreadsheet",
    image: "https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?auto=format&fit=crop&q=80&w=600"
  },
  {
    id: "varicocele",
    title: "Varicocele Non-Surgical Guidance",
    category: "male",
    shortDesc: "Medical management of testicular venous congestion to improve sperm quality naturally.",
    detailedDesc: "Grade 1 and Grade 2 varicoceles often respond remarkably well to conservative medical management, vascular tone optimization, and lifestyle thermal regulation without requiring surgery.",
    keyFacts: [
      "Non-surgical management for Grade I & II varicocele",
      "Reduces scrotal heat buildup and oxidative damage",
      "Enhances sperm vitality naturally"
    ],
    successRate: "Avoids surgery in 70%+ suitable cases",
    iconName: "HeartPulse",
    image: "https://images.unsplash.com/photo-1629909613654-28e377c37b09?auto=format&fit=crop&q=80&w=600"
  },
  {
    id: "ivf-failure-recovery",
    title: "Repeated IVF Failure Care",
    category: "advanced",
    shortDesc: "Restoring endometrial receptivity and hormonal balance after unsuccessful IVF attempts.",
    detailedDesc: "Multiple failed IVF cycles often leave couples emotionally exhausted and financially drained. Dr. Babu reassesses endometrial thickness, uterine blood flow, and subtle immune factors to facilitate spontaneous natural conception.",
    keyFacts: [
      "Detailed review of prior IVF stimulation protocols & embryo reports",
      "Uterine artery blood flow enhancement & endometrial priming",
      "Empathetic, stress-free holistic guidance"
    ],
    successRate: "Conceptions achieved even after 3+ failed IVFs",
    iconName: "RefreshCw",
    badge: "Specialized",
    image: "https://images.unsplash.com/photo-1516549655169-df83a0774514?auto=format&fit=crop&q=80&w=600"
  },
  {
    id: "endometriosis",
    title: "Endometriosis & Fibroid Management",
    category: "female",
    shortDesc: "Medical regulation of pelvic inflammation and hormonal surges to support implantation.",
    detailedDesc: "Painful periods and pelvic adhesions from endometriosis disrupt egg release and embryo implantation. Medical suppression and anti-inflammatory treatment clear the uterine environment for natural pregnancy.",
    keyFacts: [
      "Relieves chronic pelvic pain & dysmenorrhea",
      "Regulates estrogen dominance affecting endometrial lining",
      "Optimizes uterine cavity receptivity"
    ],
    successRate: "88% pain relief & natural conception boost",
    iconName: "Sparkles",
    image: "https://images.unsplash.com/photo-1532938911079-1b06ac7ceec7?auto=format&fit=crop&q=80&w=600"
  },
  {
    id: "antenatal-care",
    title: "High-Risk Pregnancy & Antenatal Care",
    category: "advanced",
    shortDesc: "Comprehensive maternal-fetal monitoring from positive pregnancy test through delivery.",
    detailedDesc: "Once natural conception occurs, Dr. Y.S. Babu provides diligent, trimester-by-trimester antenatal surveillance, ensuring healthy fetal growth, preventing early miscarriage risks, and guiding safe childbirth.",
    keyFacts: [
      "Early trimester progesterone & luteal phase support",
      "Regular ultrasound monitoring & biochemical screening",
      "Dedicated 24/7 emergency medical guidance"
    ],
    successRate: "Full term healthy deliveries",
    iconName: "Baby",
    badge: "Maternal Care",
    image: "https://images.unsplash.com/photo-1555252333-9f8e92e65df9?auto=format&fit=crop&q=80&w=600"
  }
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: "t1",
    patientNames: "Lakshmi & Srinivas Rao",
    location: "Guntur, Andhra Pradesh",
    duration: "Married 6 Years",
    condition: "Severe PCOS + Low Sperm Count",
    story: "We spent lakhs of rupees on two failed IVF cycles in Hyderabad. We were heartbroken. A relative suggested Dr. Y.S. Babu in Vijayawada. Dr. Babu patiently analyzed our reports, reassured us that natural conception was possible, and put us on a 4-month medical regimen. Today, we are blessed with a healthy baby boy born naturally!",
    videoUrl: "https://www.youtube.com/watch?v=dQw4w9WgXcQ",
    thumbnail: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&q=80&w=600",
    babyName: "Baby Master Mokshith (Born 2024)",
    rating: 5
  },
  {
    id: "t2",
    patientNames: "Anusha & Rajesh Kumar",
    location: "Vijayawada, AP",
    duration: "Married 4.5 Years",
    condition: "Bilateral Fallopian Tubal Blockage",
    story: "Two major clinics told us that surgery or immediate IVF were our only options because of tubal inflammation. Dr. Y.S. Babu treated my tubal infection with targeted anti-inflammatory medicines and circulation pills. Within 5 months, my HSG report showed clear tubes and I conceived naturally the very next month!",
    thumbnail: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80&w=600",
    babyName: "Baby Girl Sahasra",
    rating: 5
  },
  {
    id: "t3",
    patientNames: "Priyanka & Venkatesh",
    location: "Eluru, Andhra Pradesh",
    duration: "Married 8 Years",
    condition: "3 Failed IVF Attempts",
    story: "After 3 failed IVF attempts, we had given up hope. Dr. Y.S. Babu's calm words restored our faith. He diagnosed underlying uterine lining weakness that earlier doctors had missed. Courier medicine support made it easy for us to follow the treatment from Eluru. We conceived in 6 months!",
    videoUrl: "https://www.youtube.com/watch?v=dQw4w9WgXcQ",
    thumbnail: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=600",
    babyName: "Twin Babies Aadvik & Ananya",
    rating: 5
  },
  {
    id: "t4",
    patientNames: "Sravanthi & Phanindra",
    location: "Hyderabad, Telangana (Courier Patient)",
    duration: "Married 5 Years",
    condition: "Severe Oligoasthenospermia",
    story: "My husband had very low sperm motility (below 10%). Every doctor pushed us toward ICSI-IVF. Dr. Y.S. Babu started him on medical treatment, sent monthly courier prescriptions, and monitored us through WhatsApp. His count tripled in 90 days and we conceived naturally without any surgery!",
    thumbnail: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=600",
    babyName: "Baby Boy Reyansh",
    rating: 5
  }
];

export const AWARDS: AwardItem[] = [
  {
    id: "a1",
    year: "2023",
    title: "Lifetime Achievement in Reproductive Health",
    organization: "Andhra Pradesh Medical Association",
    description: "Honored for pioneering evidence-based natural fertility protocols that enabled 15,000+ couples to conceive without surgery.",
    badge: "State Level Honor",
    image: "https://images.unsplash.com/photo-1578574577315-3fbeb0cecdc2?auto=format&fit=crop&q=80&w=600"
  },
  {
    id: "a2",
    year: "2021",
    title: "Excellence in Gynecological Care Award",
    organization: "Vijayawada Healthcare Leadership Forum",
    description: "Recognized as the most trusted allopathic fertility specialist in Coastal Andhra for transparent and ethical patient care.",
    badge: "Excellence Award",
    image: "https://images.unsplash.com/photo-1567427017947-545c5f8d16ad?auto=format&fit=crop&q=80&w=600"
  },
  {
    id: "a3",
    year: "2018",
    title: "Pioneer in Non-Surgical Tubal Care",
    organization: "South Indian Fertility Congress",
    description: "Awarded for groundbreaking clinical papers demonstrating natural tubal blockage resolution through medical anti-inflammatory therapy.",
    badge: "Research Award",
    image: "https://images.unsplash.com/photo-1581056771107-24ca5f033842?auto=format&fit=crop&q=80&w=600"
  },
  {
    id: "a4",
    year: "2015",
    title: "Community Healthcare Hero",
    organization: "Krishna District Rotary Trust",
    description: "Acknowledging over 100 free rural medical camps conducted for underprivileged infertile couples across Andhra Pradesh.",
    badge: "Social Service",
    image: "https://images.unsplash.com/photo-1532938911079-1b06ac7ceec7?auto=format&fit=crop&q=80&w=600"
  }
];

export const FAQS: FAQItem[] = [
  {
    id: "faq1",
    category: "general",
    question: "How does Dr. Y.S. Babu achieve natural pregnancy without IVF or surgery?",
    answer: "Dr. Y.S. Babu focuses on precision allopathic diagnosis to identify the exact root causes halting conception—such as anovulatory PCOS cycles, hormonal imbalances, localized fallopian tube inflammation, or male sperm motility deficits. By prescribing targeted evidence-based medications, restoring uterine lining health, and tracking ovulation scientifically, the vast majority of suitable couples achieve natural pregnancy."
  },
  {
    id: "faq2",
    category: "general",
    question: "Is Dr. Y.S. Babu against IVF?",
    answer: "No, absolutely not. Dr. Y.S. Babu respects all reproductive medical technologies, including IVF. However, his core philosophy is that IVF should be the last resort, not the first step. Millions of couples undergo expensive IVF unnecessarily when their fertility issues could be treated naturally with simple medical regulation at a fraction of the cost."
  },
  {
    id: "faq3",
    category: "treatment",
    question: "Can fallopian tubal blockage really be treated naturally without surgery?",
    answer: "Yes. Many fallopian tubal obstructions are caused by chronic pelvic inflammation, mild mucus plugs, or muscular spasms rather than complete physical destruction. Dr. Babu's specialized medical regimen treats the underlying pelvic inflammatory disease (PID), improves vascularity, and resolves inflammation, enabling the tubes to reopen naturally."
  },
  {
    id: "faq4",
    category: "treatment",
    question: "How long does the natural fertility treatment usually take?",
    answer: "Most couples achieve natural pregnancy within 3 to 6 months of starting the customized medical treatment. Spermatogenesis (sperm production cycle) takes approximately 72 to 90 days, while ovarian follicle optimization usually shows results within 2 to 4 menstrual cycles."
  },
  {
    id: "faq5",
    category: "consultation",
    question: "What should we bring for our first consultation in Vijayawada?",
    answer: "Please bring all prior medical reports including previous blood tests (FSH, LH, AMH, Prolactin, Thyroid), HSG (X-ray of fallopian tubes), pelvic ultrasound scans, semen analysis reports, and details of any past treatments or IVF cycles."
  },
  {
    id: "faq6",
    category: "courier",
    question: "How does the Courier Medicine Support work for outstation / overseas patients?",
    answer: "If you live outside Vijayawada (e.g., Hyderabad, Vizag, Bangalore, or abroad), you can book a Video Tele-Consultation with Dr. Y.S. Babu. After analyzing your scanned reports, Dr. Babu will prescribe the necessary medicines, and our clinic dispatches genuine, sealed medical packages via fast courier right to your home address, along with detailed dosage instructions."
  },
  {
    id: "faq7",
    category: "treatment",
    question: "We have had 2 failed IVF attempts. Can we still conceive naturally?",
    answer: "Yes, many of Dr. Babu's happiest success stories are couples who conceived naturally after multiple failed IVF cycles. Unsuccessful IVF often stems from poor endometrial receptivity, hormonal dysregulation during heavy stimulation, or stress. Once the body recovers and is guided with natural medical support, natural conception frequently occurs."
  },
  {
    id: "faq8",
    category: "treatment",
    question: "Can low sperm count and poor motility (Oligospermia / Asthenospermia) be cured with medicines?",
    answer: "In over 85% of cases, yes. Male fertility responds exceptionally well to targeted gonadotropin support, antioxidant therapy, vascular boosters, and metabolic corrections. Sperm count and active motility typically show substantial improvements within 60 to 90 days."
  },
  {
    id: "faq9",
    category: "general",
    question: "What is the cost comparison between Dr. Babu's natural care and IVF?",
    answer: "Natural medical fertility treatment with Dr. Y.S. Babu costs a small fraction (often 10% to 15%) of a single IVF cycle. There are no expensive laboratory embryology fees, egg retrieval surgical costs, or heavy hormone injections unless medically indispensable."
  },
  {
    id: "faq10",
    category: "consultation",
    question: "What are the OPD clinic timings and how do I book an appointment?",
    answer: "The clinic in Prasadampadu, Vijayawada is open Monday through Saturday from 9:00 AM to 5:00 PM. Consultation fee is ₹500 (valid for one year or until pregnancy is achieved). You can easily book an appointment by filling out the online form on this website, clicking the WhatsApp button, or calling +91 70953 46063 / +91 79002 20003."
  },
  {
    id: "faq11",
    category: "treatment",
    question: "How do you treat severe PCOS with irregular periods?",
    answer: "Dr. Babu prescribes precise insulin-sensitizing agents, hormonal balancers, and low-dose ovulation inducers. Coupled with customized guidance on metabolic nutrition, patients achieve regular, predictable egg release every month."
  },
  {
    id: "faq12",
    category: "treatment",
    question: "Do both husband and wife need to undergo tests?",
    answer: "Yes. Fertility is always a joint journey. Dr. Babu insists on evaluating both partners simultaneously so that neither time nor resources are wasted on partial treatments."
  }
];

export const STEP_JOURNEY = [
  {
    stepNumber: "01",
    title: "Compassionate Consultation",
    subtitle: "In-Depth Diagnosis",
    description: "Dr. Y.S. Babu listens attentively to your medical journey, reviews all past reports, and understands both partners' physiological & emotional health."
  },
  {
    stepNumber: "02",
    title: "Precision Root-Cause Testing",
    subtitle: "Targeted Diagnostics",
    description: "We conduct hormone assays, high-resolution pelvic follicular tracking, and advanced semen analysis to isolate the exact cause preventing conception."
  },
  {
    stepNumber: "03",
    title: "Customized Medical Regimen",
    subtitle: "Evidence-Based Treatment",
    description: "You receive a personalized allopathic prescription focused on restoring natural ovulation, tubal health, uterine lining thickness, or sperm parameters."
  },
  {
    stepNumber: "04",
    title: "Follicular & Cycle Tracking",
    subtitle: "Scientific Guidance",
    description: "Regular ultrasound scans track egg growth and determine the exact fertile window, maximizing natural conception chances each month."
  },
  {
    stepNumber: "05",
    title: "Conception & Antenatal Care",
    subtitle: "Safe Healthy Delivery",
    description: "Upon a positive pregnancy test, Dr. Babu provides close trimester monitoring, progesterone support, and complete antenatal care until a healthy delivery."
  }
];
