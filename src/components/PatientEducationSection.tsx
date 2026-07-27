import React, { useState } from 'react';
import { 
  BookOpen, 
  Clock, 
  ArrowRight, 
  Sparkles, 
  MessageCircle, 
  Calendar, 
  X, 
  CheckCircle2, 
  UserCheck, 
  Share2, 
  Bookmark,
  ChevronRight
} from 'lucide-react';
import { CLINIC_CONTACT } from '../data/clinicData';

interface PatientEducationSectionProps {
  onBookAppointment: () => void;
}

interface Article {
  id: string;
  title: string;
  category: string;
  readTime: string;
  excerpt: string;
  image: string;
  author: string;
  publishDate: string;
  content: string[];
  keyTakeaways: string[];
}

export const PatientEducationSection: React.FC<PatientEducationSectionProps> = ({ onBookAppointment }) => {
  const [selectedArticle, setSelectedArticle] = useState<Article | null>(null);
  const [showAllArticles, setShowAllArticles] = useState(false);

  const articles: Article[] = [
    {
      id: 'failed-ivf-natural-pregnancy',
      title: 'Can Natural Pregnancy Be Achieved After Failed IVF?',
      category: 'Natural Conception',
      readTime: '5 min read',
      excerpt: 'Discover how targeted allopathic ovulation induction, endometrial prep, and lifestyle alignment help couples conceive naturally even after repeated IVF failures.',
      image: 'https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?auto=format&fit=crop&q=80&w=800',
      author: 'Dr. Yakkati Sudhakar Babu',
      publishDate: 'July 2026',
      keyTakeaways: [
        'IVF failure does not mean your body cannot conceive naturally.',
        'Hormonal disharmony and endometrial thinness can often be corrected with low-dose oral medical cycles.',
        'Avoiding stress and unnecessary surgical stress helps improve natural receptivity.'
      ],
      content: [
        'Many couples who undergo standard IVF procedures experience profound emotional and financial distress when the cycle fails. What many are not told is that IVF addresses only laboratory fertilisation, whereas natural conception relies heavily on real-time endocrine harmony, spontaneous uterine receptivity, and egg quality.',
        'At Dr. Y.S. Babu Trust Clinic, we frequently evaluate patients with 2 to 3 failed IVF cycles. By performing thorough, non-invasive follicular tracking and administering precise allopathic ovulation-inducing medications, we help restore the natural physiological conditions necessary for spontaneous fertilization.',
        'Evidence-Based Approach: Instead of immediately rushing into expensive repeating ART cycles, a careful 3 to 6-month protocol of targeted hormone therapy, antioxidant support, and timed intercourse leads to successful natural pregnancies in over 60% of evaluated cases.'
      ]
    },
    {
      id: 'understanding-pcos-fertility',
      title: 'Understanding PCOS and Fertility',
      category: 'Women\'s Health',
      readTime: '6 min read',
      excerpt: 'PCOS is one of the leading causes of female infertility. Learn how hormonal rebalancing and follicular tracking restore natural ovulatory cycles.',
      image: 'https://images.unsplash.com/photo-1584515979956-d9f6e5d09982?auto=format&fit=crop&q=80&w=800',
      author: 'Dr. Yakkati Sudhakar Babu',
      publishDate: 'July 2026',
      keyTakeaways: [
        'Polycystic Ovarian Syndrome (PCOS) is primarily a metabolic & hormonal imbalance, not a permanent disease.',
        'Restoring regular ovulation through tailored medical stimulation is key to conceiving.',
        'Dietary adjustments combined with precise follicular monitoring yield high success rates.'
      ],
      content: [
        'Polycystic Ovary Syndrome (PCOS) affects millions of women of reproductive age, leading to irregular menstrual periods, anovulatory cycles, and difficulty conceiving. The root cause often involves insulin resistance and androgen excess preventing egg maturation.',
        'Rather than resorting to invasive surgical procedures like ovarian drilling or jumping directly into IVF, allopathic medical management focuses on gently stimulating the ovaries using proven oral ovulation induction agents.',
        'Through serial ultrasound follicular monitoring, Dr. Y.S. Babu accurately tracks follicle development to the exact day of rupture, enabling couples to time intercourse precisely when conception probability is highest.'
      ]
    },
    {
      id: 'tubal-block-non-surgical',
      title: 'Can Tubal Block Be Managed Without Surgery?',
      category: 'Treatment Guide',
      readTime: '7 min read',
      excerpt: 'Fallopian tubal spasm and mild occlusions can often be addressed with non-surgical medical anti-inflammatory protocols. Here is what the science says.',
      image: 'https://images.unsplash.com/photo-1579684385127-1ef15d508118?auto=format&fit=crop&q=80&w=800',
      author: 'Dr. Yakkati Sudhakar Babu',
      publishDate: 'July 2026',
      keyTakeaways: [
        'Not all tubal blockage diagnoses on HSG scans indicate permanent structural destruction.',
        'Tubal spasms and mild inflammatory mucus plugs can respond to non-surgical medical treatment.',
        'Courier delivery enables non-local patients to follow this protocol safely from home.'
      ],
      content: [
        'A diagnosis of "bilateral tubal block" on a hysterosalpingogram (HSG) X-ray can feel devastating. However, clinical research shows that up to 30% of reported tubal blocks are actually transient tubal spasms caused by pain during the dye test or minor inflammatory mucus plugs.',
        'Dr. Y.S. Babu’s protocol utilizes specialized, high-grade allopathic anti-inflammatory and pelvic decongestive oral medical courses designed to soothe pelvic tissues, resolve mild spasms, and restore tubal patency.',
        'Over 30 years of clinical practice in Vijayawada, thousands of women previously told they required laparoscopic surgery or tube removal went on to achieve healthy, full-term natural pregnancies purely through non-surgical medical management.'
      ]
    },
    {
      id: 'male-infertility-myths-facts',
      title: 'Male Infertility: Common Myths & Facts',
      category: 'Male Fertility',
      readTime: '4 min read',
      excerpt: 'Low sperm count, poor motility, and morphological factors respond significantly to targeted antioxidant therapy and lifestyle modifications.',
      image: 'https://images.unsplash.com/photo-1532938911079-1b06ac7ceec7?auto=format&fit=crop&q=80&w=800',
      author: 'Dr. Yakkati Sudhakar Babu',
      publishDate: 'July 2026',
      keyTakeaways: [
        'Infertility is an equal-opportunity issue: 40% of cases involve male factors.',
        'Sperm parameters replenish every 72 to 90 days with correct medical nourishment.',
        'Targeted antioxidant, micronutrient, and hormonal therapy significantly boost motility and count.'
      ],
      content: [
        'In many traditional societal narratives, infertility is mistakenly assumed to be solely a female condition. In reality, male factor infertility accounts for approximately 40% of all couple conception difficulties.',
        'Conditions such as oligospermia (low count), asthenozoospermia (low motility), or teratozoospermia (abnormal morphology) are frequently reversible. Sperm cell spermatogenesis undergoes a complete fresh cycle every 72 to 90 days.',
        'By treating underlying oxidative stress, endocrine deficiencies, and varicocele-related stagnation with scientific oral antioxidant regimes and medical therapy, Dr. Y.S. Babu helps men achieve normal, fertile semen parameters naturally.'
      ]
    }
  ];

  return (
    <section className="py-16 lg:py-24 bg-white border-b border-purple-50 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-14 space-y-4">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-purple-50 border border-purple-100 text-[#582C83] text-xs font-bold uppercase tracking-wider">
            <BookOpen className="w-4 h-4 text-[#7C3AED]" />
            <span>Empowerment Through Medical Knowledge</span>
          </div>

          <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-[#2D2D2D] tracking-tight font-display">
            Patient Education Centre
          </h2>

          <p className="text-base sm:text-lg text-gray-600 leading-relaxed font-sans">
            Learn more about infertility, natural pregnancy, women's health and fertility treatments through our expert educational articles.
          </p>
        </div>

        {/* Featured Articles Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8 mb-12">
          {articles.map((article) => (
            <div
              key={article.id}
              className="bg-[#FDFCFB] rounded-3xl overflow-hidden border border-purple-100/80 shadow-sm hover:shadow-xl hover:border-purple-200 hover:-translate-y-1.5 transition-all duration-300 flex flex-col justify-between group"
            >
              <div>
                {/* Article Image Header */}
                <div className="relative h-48 overflow-hidden bg-gray-100">
                  <img
                    src={article.image}
                    alt={article.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    loading="lazy"
                  />
                  <div className="absolute top-3 left-3 bg-[#582C83] text-white text-[11px] font-bold px-3 py-1 rounded-full shadow-md">
                    {article.category}
                  </div>
                  <div className="absolute bottom-3 right-3 bg-black/60 backdrop-blur-md text-white text-[11px] font-semibold px-2.5 py-1 rounded-full flex items-center gap-1">
                    <Clock className="w-3 h-3 text-purple-300" />
                    <span>{article.readTime}</span>
                  </div>
                </div>

                {/* Card Body */}
                <div className="p-6 space-y-3">
                  <h3 className="text-lg font-extrabold text-[#2D2D2D] font-heading leading-snug group-hover:text-[#582C83] transition-colors line-clamp-2">
                    {article.title}
                  </h3>

                  <p className="text-xs text-gray-600 leading-relaxed font-sans line-clamp-3">
                    {article.excerpt}
                  </p>
                </div>
              </div>

              {/* Read More Footer */}
              <div className="p-6 pt-0">
                <button
                  onClick={() => setSelectedArticle(article)}
                  className="w-full py-2.5 px-4 rounded-xl border border-purple-100 text-[#582C83] hover:bg-[#582C83] hover:text-white text-xs font-bold transition-all flex items-center justify-center gap-2 cursor-pointer group/btn"
                >
                  <span>Read Full Article</span>
                  <ArrowRight className="w-3.5 h-3.5 group-hover/btn:translate-x-1 transition-transform" />
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* View All Articles Action */}
        <div className="text-center mb-16">
          <button
            onClick={() => setShowAllArticles(!showAllArticles)}
            className="inline-flex items-center gap-2 px-8 py-3.5 rounded-full border-2 border-purple-100 bg-purple-50/60 hover:bg-purple-100 text-[#582C83] font-bold text-sm transition-all shadow-sm cursor-pointer"
          >
            <BookOpen className="w-4 h-4" />
            <span>{showAllArticles ? 'Hide Additional Guides' : 'View All Educational Articles'}</span>
            <ChevronRight className={`w-4 h-4 transition-transform ${showAllArticles ? 'rotate-90' : ''}`} />
          </button>

          {showAllArticles && (
            <div className="mt-8 p-6 bg-purple-50/50 rounded-3xl border border-purple-100 text-left max-w-4xl mx-auto space-y-4 animate-fade-in">
              <h4 className="font-extrabold text-base text-[#2D2D2D] font-heading">
                More Patient Education Topics Handled by Dr. Y.S. Babu:
              </h4>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs font-semibold text-gray-700">
                <div className="flex items-center gap-2 bg-white p-3 rounded-xl border border-purple-100">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600 flex-shrink-0" />
                  <span>How Follicular Tracking Maximizes Natural Conception</span>
                </div>
                <div className="flex items-center gap-2 bg-white p-3 rounded-xl border border-purple-100">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600 flex-shrink-0" />
                  <span>Endometrial Thickness & Hormonal Receptivity</span>
                </div>
                <div className="flex items-center gap-2 bg-white p-3 rounded-xl border border-purple-100">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600 flex-shrink-0" />
                  <span>Unexplained Infertility: Uncovering Hidden Causes</span>
                </div>
                <div className="flex items-center gap-2 bg-white p-3 rounded-xl border border-purple-100">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600 flex-shrink-0" />
                  <span>Pan-India Medicine Courier & Distance Care Protocol</span>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Soft Callout Banner At Bottom */}
        <div className="bg-gradient-to-r from-purple-50 via-white to-purple-50 rounded-3xl p-8 sm:p-10 border border-purple-100 shadow-sm text-center max-w-4xl mx-auto space-y-6 relative overflow-hidden">
          <div className="absolute top-0 right-0 w-32 h-32 bg-purple-100/50 rounded-full blur-xl pointer-events-none" />
          
          <div className="space-y-2">
            <span className="text-xs font-bold text-[#582C83] uppercase tracking-wider bg-purple-100/80 px-3 py-1 rounded-full border border-purple-200">
              Personalized Medical Guidance
            </span>
            <h3 className="text-2xl sm:text-3xl font-extrabold text-[#2D2D2D] font-heading">
              Have Questions About Your Specific Medical Condition?
            </h3>
            <p className="text-sm sm:text-base text-gray-600 max-w-2xl mx-auto">
              Reading educational guides is a great first step. Share your scan reports with Dr. Y.S. Babu for a compassionate, 1-on-1 medical review.
            </p>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-4 pt-2">
            <button
              onClick={onBookAppointment}
              className="px-7 py-3.5 bg-[#582C83] hover:bg-[#48236E] text-white rounded-full font-bold text-xs sm:text-sm shadow-md shadow-purple-200 transition-all flex items-center gap-2.5 cursor-pointer hover:scale-105"
            >
              <Calendar className="w-4 h-4" />
              <span>Book Doctor Consultation</span>
            </button>

            <a
              href={`https://wa.me/${CLINIC_CONTACT.whatsappNumber}?text=Hello%20Dr.%20Y.S.%20Babu%20Clinic,%20I%20have%20read%20your%20educational%20articles%20and%20would%20like%20to%20discuss%20my%20case.`}
              target="_blank"
              rel="noopener noreferrer"
              className="px-7 py-3.5 bg-white border-2 border-purple-100 text-[#582C83] hover:bg-purple-50 rounded-full font-bold text-xs sm:text-sm transition-all flex items-center gap-2.5 cursor-pointer"
            >
              <MessageCircle className="w-4 h-4 text-emerald-600" />
              <span>Chat on WhatsApp</span>
            </a>
          </div>
        </div>

      </div>

      {/* Article Detail Reading Modal */}
      {selectedArticle && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-fade-in">
          <div className="bg-white rounded-3xl max-w-2xl w-full max-h-[90vh] overflow-y-auto p-6 sm:p-8 relative shadow-2xl border border-purple-100">
            
            {/* Close Button */}
            <button
              onClick={() => setSelectedArticle(null)}
              className="absolute top-5 right-5 w-10 h-10 rounded-full bg-gray-100 hover:bg-gray-200 text-gray-700 flex items-center justify-center transition-colors cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>

            {/* Modal Article Content */}
            <div className="space-y-6">
              
              <div className="space-y-3">
                <div className="flex items-center gap-3">
                  <span className="bg-purple-100 text-[#582C83] text-xs font-bold px-3 py-1 rounded-full">
                    {selectedArticle.category}
                  </span>
                  <span className="text-xs text-gray-500 font-medium flex items-center gap-1">
                    <Clock className="w-3.5 h-3.5" /> {selectedArticle.readTime}
                  </span>
                </div>

                <h3 className="text-2xl font-extrabold text-[#2D2D2D] font-heading leading-tight">
                  {selectedArticle.title}
                </h3>

                <div className="flex items-center gap-2 text-xs text-gray-500 pb-2 border-b border-purple-100">
                  <UserCheck className="w-4 h-4 text-[#582C83]" />
                  <span>By {selectedArticle.author} • Senior Infertility Specialist</span>
                </div>
              </div>

              {/* Article Hero Image */}
              <div className="rounded-2xl overflow-hidden h-56 bg-gray-100">
                <img
                  src={selectedArticle.image}
                  alt={selectedArticle.title}
                  className="w-full h-full object-cover"
                />
              </div>

              {/* Key Takeaways Box */}
              <div className="bg-purple-50 p-5 rounded-2xl border border-purple-100 space-y-2">
                <div className="text-xs font-bold text-[#582C83] uppercase tracking-wider flex items-center gap-1.5">
                  <Sparkles className="w-4 h-4 text-[#7C3AED]" /> Key Clinical Takeaways
                </div>
                <ul className="space-y-2 text-xs font-medium text-gray-700">
                  {selectedArticle.keyTakeaways.map((point, idx) => (
                    <li key={idx} className="flex items-start gap-2">
                      <CheckCircle2 className="w-4 h-4 text-emerald-600 flex-shrink-0 mt-0.5" />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Article Body Paragraphs */}
              <div className="space-y-4 text-sm text-gray-700 leading-relaxed font-sans">
                {selectedArticle.content.map((paragraph, idx) => (
                  <p key={idx}>{paragraph}</p>
                ))}
              </div>

              {/* Article Footer Action */}
              <div className="pt-6 border-t border-purple-100 flex flex-col sm:flex-row items-center justify-between gap-4">
                <p className="text-xs text-gray-500 italic">
                  Have questions about this article or your diagnosis?
                </p>
                <div className="flex gap-3 w-full sm:w-auto">
                  <button
                    onClick={() => {
                      setSelectedArticle(null);
                      onBookAppointment();
                    }}
                    className="flex-1 sm:flex-none px-6 py-3 bg-[#582C83] text-white rounded-full text-xs font-bold cursor-pointer hover:bg-[#48236E] transition-colors"
                  >
                    Consult Dr. Y.S. Babu
                  </button>
                  <button
                    onClick={() => setSelectedArticle(null)}
                    className="px-4 py-3 border border-gray-200 rounded-full text-xs font-semibold text-gray-600 hover:bg-gray-50"
                  >
                    Close
                  </button>
                </div>
              </div>

            </div>

          </div>
        </div>
      )}

    </section>
  );
};
