export interface BlogPost {
  id: string;
  slug: string;
  title: string;
  excerpt: string;
  content: string;
  category: string;
  author: {
    name: string;
    role: string;
    avatar: string;
  };
  publishedAt: string;
  readTime: string;
  featuredImage: string;
  tags: string[];
  isFeatured?: boolean;
  isPopular?: boolean;
  viewsCount?: number;
  tableOfContents?: { id: string; title: string }[];
  faqs?: { question: string; answer: string }[];
}

export const BLOG_CATEGORIES = [
  { id: "all", label: "All Articles" },
  { id: "pcos-pcos", label: "PCOS & Hormonal Health" },
  { id: "female-infertility", label: "Female Infertility" },
  { id: "male-infertility", label: "Male Infertility & Sperm Health" },
  { id: "natural-conception", label: "Natural Conception Tips" },
  { id: "ivf-failure", label: "IVF Failure Recovery" },
  { id: "tubal-block", label: "Tubal Blockage Care" },
  { id: "diet-lifestyle", label: "Fertility Diet & Lifestyle" }
];

export const BLOG_POSTS: BlogPost[] = [
  {
    id: "blog-1",
    slug: "pcos-natural-pregnancy-without-ivf",
    title: "How to Conceive Naturally with Severe PCOS: A Complete Medical Guide by Dr. Y.S. Babu",
    excerpt: "Polycystic Ovary Syndrome (PCOS) is one of the leading causes of female infertility in India. Learn how precision allopathic medical regulation restores spontaneous ovulation without expensive surgical procedures.",
    category: "pcos-pcos",
    author: {
      name: "Dr. Yakkati Sudhakar Babu",
      role: "Senior Fertility Specialist & Gynecologist",
      avatar: "/dr-ys-babu.jpg"
    },
    publishedAt: "July 18, 2026",
    readTime: "7 min read",
    featuredImage: "https://images.unsplash.com/photo-1579684385127-1ef15d508118?auto=format&fit=crop&q=80&w=1200",
    tags: ["PCOS", "Natural Ovulation", "Infertility", "Dr YS Babu"],
    isFeatured: true,
    isPopular: true,
    viewsCount: 14250,
    tableOfContents: [
      { id: "understanding-pcos", title: "1. Understanding PCOS & Anovulatory Cycles" },
      { id: "root-causes", title: "2. The Role of Insulin Resistance & Androgens" },
      { id: "medical-protocol", title: "3. Dr. Y.S. Babu's 3-Step Medical Regulation" },
      { id: "follicle-tracking", title: "4. Ultrasonic Follicle Tracking & Timed Intercourse" },
      { id: "lifestyle-diet", title: "5. Dietary Adjustments for Indian Couples" },
      { id: "faq-section", title: "6. Frequently Asked Questions" }
    ],
    faqs: [
      {
        question: "Is IVF mandatory if I have severe PCOS and irregular periods?",
        answer: "No. IVF is rarely required for pure PCOS cases. Once hormonal balance and insulin sensitivity are restored with proper medical care, 85-90% of PCOS patients achieve regular monthly ovulation and natural pregnancy."
      },
      {
        question: "How long does it take to regulate periods with Dr. Babu's treatment?",
        answer: "Most women notice normalized menstrual timing within 60 to 90 days of starting targeted medical therapy."
      }
    ],
    content: `
<p class="lead">Polycystic Ovary Syndrome (PCOS) affects nearly 1 in 5 women of reproductive age across Andhra Pradesh and Telangana. When couples struggle to conceive due to irregular periods and lack of ovulation, they are often pushed towards immediate IVF. However, at Dr. Y.S. Babu Trust Clinic, 30 years of clinical evidence demonstrates that <strong>over 90% of PCOS cases can achieve natural pregnancy through precision allopathic therapy</strong>.</p>

<h2 id="understanding-pcos">1. Understanding PCOS & Anovulatory Cycles</h2>
<p>In a healthy menstrual cycle, multiple small follicles begin growing in the ovaries, and one dominant follicle ruptures to release a mature egg (ovulation). In PCOS, hormonal dysregulation causes egg follicles to arrest at immature stages, forming a "string of pearls" appearance on pelvic ultrasound scans.</p>
<p>Without egg release, natural fertilization cannot occur. The solution is not artificially harvesting eggs in a lab, but rather unblocking the body's natural endocrine signals.</p>

<blockquote class="my-6 border-l-4 border-[#582C83] pl-4 italic text-purple-950 bg-purple-50/60 p-4 rounded-r-2xl font-serif">
"PCOS is a metabolic imbalance that delays egg maturation. Treat the metabolic root cause, and the ovaries will release healthy eggs naturally every month." 
<br/><span class="font-bold not-italic text-xs text-[#582C83] mt-2 block">— Dr. Y.S. Babu, MBBS, DGO</span>
</blockquote>

<h2 id="root-causes">2. The Role of Insulin Resistance & Androgens</h2>
<p>Why do ovaries stop ovulating? In 80% of Indian PCOS patients, hyperinsulinemia (excess insulin in the bloodstream) drives the ovaries to produce elevated male hormones (androgens). High androgens toughen the outer ovarian cortex, making it difficult for mature eggs to burst forth.</p>

<h2 id="medical-protocol">3. Dr. Y.S. Babu's 3-Step Medical Regulation</h2>
<ul class="list-disc pl-6 space-y-2 my-4">
  <li><strong>Step A - Insulin Sensitizers:</strong> Safe allopathic medications lower circulating insulin, reducing androgen production at the source.</li>
  <li><strong>Step B - Low-Dose Ovulation Inducers:</strong> Precise oral gonadotropin modulators gently encourage a single dominant follicle to grow to 18-22mm without hyperstimulation risks.</li>
  <li><strong>Step C - Uterine Endometrial Priming:</strong> Ensuring the uterine lining reaches an optimal 8-10mm triple-line pattern for successful embryo implantation.</li>
</ul>

<h2 id="follicle-tracking">4. Ultrasonic Follicle Tracking & Timed Intercourse</h2>
<p>Serial transvaginal ultrasound scans track egg growth over days 10 through 16 of the cycle. When the egg matures, natural ovulation is triggered, and couples are guided on exact fertile days, maximizing natural conception probability.</p>

<h2 id="lifestyle-diet">5. Dietary Adjustments for Indian Couples</h2>
<p>Avoiding refined carbohydrates (white rice, maida, sugary sweets) and incorporating protein-rich legumes, leafy greens, and daily 30-minute walks dramatically speeds up medical recovery.</p>
`
  },
  {
    id: "blog-2",
    slug: "tubal-blockage-non-surgical-treatment",
    title: "Can Blocked Fallopian Tubes Be Cleared Without Surgery? The Science of Anti-Inflammatory Medicine",
    excerpt: "Discover how non-surgical medical anti-inflammatory treatment resolves fallopian tube mucus plugs and spasms, restoring tubal patency and enabling natural pregnancy.",
    category: "tubal-block",
    author: {
      name: "Dr. Yakkati Sudhakar Babu",
      role: "Senior Fertility Specialist & Gynecologist",
      avatar: "/dr-ys-babu.jpg"
    },
    publishedAt: "July 12, 2026",
    readTime: "6 min read",
    featuredImage: "https://images.unsplash.com/photo-1584515979956-d9f6e5d09982?auto=format&fit=crop&q=80&w=1200",
    tags: ["Tubal Block", "HSG Test", "Non Surgical", "Fallopian Tubes"],
    isFeatured: false,
    isPopular: true,
    viewsCount: 11800,
    tableOfContents: [
      { id: "what-causes-tubal-block", title: "1. What Really Causes Tubal Occlusion?" },
      { id: "surgery-vs-medicine", title: "2. Laparoscopy vs. Targeted Medical Therapy" },
      { id: "dr-babu-protocol", title: "3. The Non-Surgical Medical Clearance Protocol" },
      { id: "real-hsg-proof", title: "4. Confirming Reopened Tubes via Post-Treatment HSG" }
    ],
    faqs: [
      {
        question: "Does an HSG report of 'Bilateral Block' mean I can never conceive naturally?",
        answer: "Not necessarily. Many HSG blocks are temporary muscular spasms or inflammation-induced mucus obstructions. With appropriate medical treatment, these tubes frequently reopen."
      }
    ],
    content: `
<p class="lead">Fallopian tubes are delicate muscular channels responsible for catching the released egg, providing a meeting point for sperm and egg, and propelling the fertilized embryo into the uterus. When an HSG (Hysterosalpingogram) scan reports blocked tubes, many women feel devastated. However, surgical cannulation or instant IVF is not always necessary.</p>

<h2 id="what-causes-tubal-block">1. What Really Causes Tubal Occlusion?</h2>
<p>Over 70% of fallopian tubal blockages in India are caused by sub-clinical Pelvic Inflammatory Disease (PID), post-infection pelvic adhesions, or localized uterine spasms during radiological dye injection.</p>

<h2 id="surgery-vs-medicine">2. Laparoscopy vs. Targeted Medical Therapy</h2>
<p>Invasive surgery carries risks of permanent scar tissue formation. Dr. Y.S. Babu's conservative protocol utilizes high-potency anti-inflammatory allopathic agents, vascular micro-circulation boosters, and localized spasmolytics to resolve inflammation internally.</p>

<h2 id="dr-babu-protocol">3. The Non-Surgical Medical Clearance Protocol</h2>
<p>Over a 3 to 5 month course, targeted oral medications melt localized tubal debris, clear bacterial residue, and relax tubal smooth muscle. Repeat HSG or Sonosalpingography scans routinely verify complete patent dye spill.</p>
`
  },
  {
    id: "blog-3",
    slug: "boosting-sperm-count-motility-naturally-male-infertility",
    title: "Overcoming Low Sperm Count & Motility: Evidence-Based Male Fertility Treatments",
    excerpt: "Male factor infertility accounts for over 40% of conception challenges. Learn how 90-day spermatogenesis medical protocols dramatically elevate sperm metrics naturally.",
    category: "male-infertility",
    author: {
      name: "Dr. Yakkati Sudhakar Babu",
      role: "Senior Fertility Specialist & Gynecologist",
      avatar: "/dr-ys-babu.jpg"
    },
    publishedAt: "July 05, 2026",
    readTime: "8 min read",
    featuredImage: "https://images.unsplash.com/photo-1581594693702-fbdc51b2763b?auto=format&fit=crop&q=80&w=1200",
    tags: ["Male Infertility", "Sperm Count", "Oligospermia", "Motility"],
    isFeatured: false,
    isPopular: true,
    viewsCount: 9600,
    tableOfContents: [
      { id: "spermatogenesis-cycle", title: "1. The 72-Day Spermatogenesis Window" },
      { id: "common-causes", title: "2. Common Causes of Low Count & Poor Motility" },
      { id: "medical-treatment", title: "3. Precision Allopathic Medical Regimen" },
      { id: "lifestyle-tips", title: "4. Scrotal Heat & Lifestyle Adjustments" }
    ],
    content: `
<p class="lead">Infertility is a shared journey. Yet, cultural taboos often delay male semen evaluations. Dr. Y.S. Babu emphasizes that testicular sperm production is highly responsive to specialized medical treatment, with dramatic improvements achievable in just 3 months.</p>

<h2 id="spermatogenesis-cycle">1. The 72-Day Spermatogenesis Window</h2>
<p>It takes approximately 72 to 90 days for precursor stem cells to mature into healthy, motile spermatozoa. This means medical interventions initiated today will yield brand-new, high-quality sperm in just 3 months.</p>

<h2 id="common-causes">2. Common Causes of Low Count & Poor Motility</h2>
<ul class="list-disc pl-6 space-y-1">
  <li>Testicular oxidative stress & free radical accumulation</li>
  <li>Hormonal imbalances (Low Testosterone, elevated Prolactin)</li>
  <li>Varicocele thermal congestion</li>
  <li>Sedentary lifestyle and prolonged laptop heat on lap</li>
</ul>
`
  },
  {
    id: "blog-4",
    slug: "conceiving-naturally-after-failed-ivf",
    title: "Natural Pregnancy After Multiple Failed IVF Cycles: Hope & Medical Reality",
    excerpt: "Heartbroken after failed IVF attempts? Discover why many couples conceive naturally once uterine lining, hormonal stress, and underlying factors are corrected.",
    category: "ivf-failure",
    author: {
      name: "Dr. Yakkati Sudhakar Babu",
      role: "Senior Fertility Specialist & Gynecologist",
      avatar: "/dr-ys-babu.jpg"
    },
    publishedAt: "June 28, 2026",
    readTime: "5 min read",
    featuredImage: "https://images.unsplash.com/photo-1516549655169-df83a0774514?auto=format&fit=crop&q=80&w=1200",
    tags: ["Failed IVF", "Natural Pregnancy", "Fertility Hope", "Dr YS Babu"],
    isFeatured: false,
    isPopular: false,
    viewsCount: 8100,
    tableOfContents: [
      { id: "why-ivf-fails", title: "1. Why Does IVF Fail Even with Good Embryos?" },
      { id: "endometrial-receptivity", title: "2. Restoring Endometrial Blood Flow & Receptivity" },
      { id: "stress-recovery", title: "3. Recovering from Hormonal Over-Stimulation" }
    ],
    content: `
<p class="lead">Spending lakhs on repeated IVF attempts without success creates intense emotional and financial distress. Yet, dozens of Dr. Y.S. Babu's patients achieve spontaneous natural pregnancy after giving up on IVF. Why does this happen?</p>

<h2 id="why-ivf-fails">1. Why Does IVF Fail Even with Good Embryos?</h2>
<p>IVF creates embryos in a lab, but implantation happens inside the living uterus. High-dose hormonal injections during IVF can cause uterine hyper-vascularity or lining desynchronization, preventing healthy embryo attachment.</p>

<h2 id="endometrial-receptivity">2. Restoring Endometrial Blood Flow & Receptivity</h2>
<p>By stepping back, resting the body from invasive injections, and prescribing gentle vasodilation medicine, the natural uterine lining turns soft, receptive, and welcoming once again.</p>
`
  },
  {
    id: "blog-5",
    slug: "courier-medicine-support-for-outstation-patients",
    title: "How Outstation & Overseas Patients Receive Natural Fertility Care via Tele-Consultation & Express Courier",
    excerpt: "Living in Hyderabad, Vizag, Bangalore, or abroad? Learn step-by-step how Dr. Y.S. Babu's online consultation and door-step sealed pharmaceutical courier service works.",
    category: "natural-conception",
    author: {
      name: "Dr. Yakkati Sudhakar Babu",
      role: "Senior Fertility Specialist & Gynecologist",
      avatar: "/dr-ys-babu.jpg"
    },
    publishedAt: "June 15, 2026",
    readTime: "4 min read",
    featuredImage: "https://images.unsplash.com/photo-1584515979956-d9f6e5d09982?auto=format&fit=crop&q=80&w=1200",
    tags: ["Outstation Patients", "Courier Medicine", "Tele Consultation", "Dr YS Babu"],
    isFeatured: false,
    isPopular: false,
    viewsCount: 6400,
    tableOfContents: [
      { id: "video-consult", title: "1. Video Consultation Process" },
      { id: "report-review", title: "2. Diagnostic Report Submission" },
      { id: "courier-dispatch", title: "3. Safe Sealed Express Courier Dispatch" }
    ],
    content: `
<p class="lead">Distance shouldn't stand between you and your dream of natural parenthood. Thousands of couples from across India and international NRI locations receive regular care from Dr. Y.S. Babu without frequent travel.</p>
`
  }
];

export const POPULAR_TOPICS = [
  "PCOS Reversal",
  "Tubal Block Clearance",
  "Oligospermia Remedies",
  "Ovulation Day Calculation",
  "Natural Conception",
  "Failed IVF Recovery",
  "Courier Prescriptions",
  "High Risk Pregnancy"
];
