import React, { useState, useMemo } from 'react';
import { 
  Search, 
  BookOpen, 
  Clock, 
  User, 
  ArrowRight, 
  Tag, 
  TrendingUp, 
  Mail, 
  Video, 
  CheckCircle2, 
  Sparkles, 
  HelpCircle,
  FileText,
  ChevronRight,
  Filter
} from 'lucide-react';
import { BLOG_POSTS, BLOG_CATEGORIES, POPULAR_TOPICS, BlogPost } from '../data/blogData';
import { DOCTOR_PROFILE, CLINIC_CONTACT } from '../data/clinicData';

interface BlogHomePageProps {
  onSelectArticle: (slug: string) => void;
  onBookAppointment: (concern?: string) => void;
  onNavigatePage: (pageId: string) => void;
}

export const BlogHomePage: React.FC<BlogHomePageProps> = ({
  onSelectArticle,
  onBookAppointment,
  onNavigatePage
}) => {
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [newsletterEmail, setNewsletterEmail] = useState<string>('');
  const [newsletterSubscribed, setNewsletterSubscribed] = useState<boolean>(false);

  // Filter posts based on category & search
  const filteredPosts = useMemo(() => {
    return BLOG_POSTS.filter(post => {
      const matchesCategory = selectedCategory === 'all' || post.category === selectedCategory;
      const matchesSearch = searchQuery === '' || 
        post.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        post.excerpt.toLowerCase().includes(searchQuery.toLowerCase()) ||
        post.tags.some(t => t.toLowerCase().includes(searchQuery.toLowerCase()));
      return matchesCategory && matchesSearch;
    });
  }, [selectedCategory, searchQuery]);

  const featuredPost = BLOG_POSTS.find(p => p.isFeatured) || BLOG_POSTS[0];
  const popularPosts = BLOG_POSTS.filter(p => p.isPopular);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (newsletterEmail) {
      setNewsletterSubscribed(true);
      setTimeout(() => setNewsletterSubscribed(false), 5000);
      setNewsletterEmail('');
    }
  };

  const schemaJsonLd = {
    "@context": "https://schema.org",
    "@type": "Blog",
    "name": "Natural Fertility & Women's Health Blog - Dr. Y.S. Babu",
    "description": "Evidence-based articles on PCOS reversal, non-surgical tubal blockage care, male fertility enhancement, and natural pregnancy protocols.",
    "publisher": {
      "@type": "MedicalOrganization",
      "name": "Dr. Y.S. Babu Trust Clinic",
      "url": "https://drysbabutrustclinic.com"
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

        <div className="max-w-7xl mx-auto px-4 sm:px-8 relative z-10 text-center max-w-4xl space-y-6">
          <nav className="flex items-center justify-center gap-2 text-xs text-purple-300 mb-2 font-medium">
            <button onClick={() => onNavigatePage('home')} className="hover:text-white transition-colors cursor-pointer">Home</button>
            <span>/</span>
            <span className="text-amber-300 font-semibold">Fertility Knowledge Hub</span>
          </nav>

          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-purple-900/80 border border-purple-700/60 text-purple-200 text-xs font-bold uppercase tracking-wider">
            <BookOpen className="w-4 h-4 text-amber-300" />
            <span>Evidence-Based Healthcare Magazine</span>
          </div>

          <h1 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-white tracking-tight font-display leading-tight">
            Fertility Insights & Natural Conception Guides
          </h1>

          <p className="text-base sm:text-lg text-purple-100/90 leading-relaxed font-sans max-w-2xl mx-auto">
            Clinical wisdom, patient success analysis, and root-cause allopathic fertility advice written directly by Dr. Y.S. Babu (30+ Years Experience).
          </p>

          {/* Search Bar */}
          <div className="max-w-xl mx-auto pt-4">
            <div className="relative flex items-center">
              <Search className="w-5 h-5 text-gray-400 absolute left-4 pointer-events-none" />
              <input
                type="text"
                placeholder="Search articles e.g. PCOS, Tubal Block, Sperm Count..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-12 pr-4 py-4 rounded-2xl bg-white text-gray-800 text-sm font-medium focus:outline-none focus:ring-2 focus:ring-amber-400 shadow-xl placeholder-gray-400 min-h-[52px]"
              />
              {searchQuery && (
                <button 
                  onClick={() => setSearchQuery('')}
                  className="absolute right-4 text-xs text-gray-400 hover:text-gray-600 font-bold"
                >
                  Clear
                </button>
              )}
            </div>
          </div>

        </div>
      </section>

      {/* 2. CATEGORY PILLS */}
      <section className="bg-white border-b border-purple-100 sticky top-20 z-20 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-8 py-4 overflow-x-auto no-scrollbar">
          <div className="flex items-center gap-2 min-w-max">
            <div className="flex items-center gap-1.5 text-xs font-extrabold text-[#582C83] mr-2 pr-3 border-r border-purple-100">
              <Filter className="w-3.5 h-3.5" />
              <span>Topics:</span>
            </div>
            {BLOG_CATEGORIES.map(cat => (
              <button
                key={cat.id}
                onClick={() => setSelectedCategory(cat.id)}
                className={`px-4 py-2 rounded-full text-xs font-bold transition-all cursor-pointer min-h-[36px] ${
                  selectedCategory === cat.id
                    ? 'bg-[#582C83] text-white shadow-md shadow-purple-200'
                    : 'bg-purple-50 text-gray-700 hover:bg-purple-100 hover:text-[#582C83]'
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* 3. MAIN CONTENT GRID WITH SIDEBAR */}
      <section className="py-12 sm:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-8">
          
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
            
            {/* MAIN ARTICLE FEED (8 COLS) */}
            <div className="lg:col-span-8 space-y-12">
              
              {/* FEATURED POST HERO CARD */}
              {!searchQuery && selectedCategory === 'all' && featuredPost && (
                <div className="bg-white rounded-3xl overflow-hidden border border-purple-100 shadow-lg group hover:shadow-xl transition-all">
                  <div className="grid grid-cols-1 md:grid-cols-12">
                    <div className="md:col-span-6 relative min-h-[260px] md:min-h-full overflow-hidden">
                      <img 
                        src={featuredPost.featuredImage} 
                        alt={featuredPost.title}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                        loading="lazy"
                      />
                      <div className="absolute top-4 left-4 bg-amber-400 text-[#1F192F] text-[10px] font-extrabold uppercase px-3 py-1 rounded-full shadow-md flex items-center gap-1">
                        <Sparkles className="w-3 h-3" />
                        <span>Featured Editorial</span>
                      </div>
                    </div>

                    <div className="md:col-span-6 p-6 sm:p-8 flex flex-col justify-between space-y-4">
                      <div className="space-y-3">
                        <div className="flex items-center gap-3 text-xs text-purple-700 font-semibold">
                          <span className="bg-purple-50 px-2.5 py-0.5 rounded-full border border-purple-100">
                            {featuredPost.category.toUpperCase()}
                          </span>
                          <span className="flex items-center gap-1 text-gray-500">
                            <Clock className="w-3.5 h-3.5" />
                            {featuredPost.readTime}
                          </span>
                        </div>

                        <h2 
                          onClick={() => onSelectArticle(featuredPost.slug)}
                          className="text-xl sm:text-2xl font-extrabold text-[#2D2D2D] font-heading leading-snug hover:text-[#582C83] cursor-pointer transition-colors"
                        >
                          {featuredPost.title}
                        </h2>

                        <p className="text-xs sm:text-sm text-gray-600 line-clamp-3 leading-relaxed">
                          {featuredPost.excerpt}
                        </p>
                      </div>

                      <div className="pt-4 border-t border-purple-50 flex items-center justify-between">
                        <div className="flex items-center gap-2.5">
                          <img 
                            src={featuredPost.author.avatar} 
                            alt={featuredPost.author.name}
                            className="w-8 h-8 rounded-full object-cover border border-purple-200"
                          />
                          <div>
                            <div className="text-xs font-bold text-[#2D2D2D]">{featuredPost.author.name}</div>
                            <div className="text-[10px] text-gray-500">{featuredPost.publishedAt}</div>
                          </div>
                        </div>

                        <button
                          onClick={() => onSelectArticle(featuredPost.slug)}
                          className="px-4 py-2 bg-purple-50 hover:bg-[#582C83] text-[#582C83] hover:text-white rounded-full text-xs font-bold transition-all flex items-center gap-1 cursor-pointer min-h-[36px]"
                        >
                          <span>Read Article</span>
                          <ArrowRight className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {/* LATEST ARTICLES LIST / GRID */}
              <div className="space-y-6">
                <div className="flex items-center justify-between border-b border-purple-100 pb-4">
                  <h3 className="text-xl font-extrabold text-[#2D2D2D] font-heading flex items-center gap-2">
                    <FileText className="w-5 h-5 text-[#582C83]" />
                    <span>{searchQuery ? `Search Results (${filteredPosts.length})` : 'Latest Educational Articles'}</span>
                  </h3>
                  <span className="text-xs font-semibold text-gray-500">
                    Showing {filteredPosts.length} post{filteredPosts.length !== 1 ? 's' : ''}
                  </span>
                </div>

                {filteredPosts.length === 0 ? (
                  <div className="bg-white rounded-3xl p-12 text-center border border-purple-100 space-y-4">
                    <HelpCircle className="w-12 h-12 text-purple-300 mx-auto" />
                    <h4 className="text-lg font-bold text-[#2D2D2D]">No matching articles found</h4>
                    <p className="text-xs text-gray-500 max-w-md mx-auto">
                      Try searching with different keywords like "PCOS", "Tubal Block", or reset category filters.
                    </p>
                    <button
                      onClick={() => { setSearchQuery(''); setSelectedCategory('all'); }}
                      className="px-6 py-2.5 bg-[#582C83] text-white rounded-full text-xs font-bold cursor-pointer"
                    >
                      Reset All Filters
                    </button>
                  </div>
                ) : (
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {filteredPosts.map(post => (
                      <div 
                        key={post.id}
                        className="bg-white rounded-3xl overflow-hidden border border-purple-100 shadow-sm hover:shadow-md transition-all flex flex-col justify-between group"
                      >
                        <div>
                          <div className="relative h-48 overflow-hidden">
                            <img 
                              src={post.featuredImage} 
                              alt={post.title}
                              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                              loading="lazy"
                            />
                            <span className="absolute top-3 left-3 bg-[#1F192F]/80 backdrop-blur-md text-amber-300 text-[10px] font-extrabold uppercase px-2.5 py-1 rounded-full border border-purple-500/30">
                              {post.category.replace('-', ' ')}
                            </span>
                          </div>

                          <div className="p-5 space-y-3">
                            <div className="flex items-center gap-3 text-[11px] text-gray-500 font-medium">
                              <span className="flex items-center gap-1">
                                <Clock className="w-3 h-3 text-purple-500" />
                                {post.readTime}
                              </span>
                              <span>•</span>
                              <span>{post.publishedAt}</span>
                            </div>

                            <h4 
                              onClick={() => onSelectArticle(post.slug)}
                              className="text-base font-extrabold text-[#2D2D2D] font-heading line-clamp-2 leading-snug hover:text-[#582C83] cursor-pointer transition-colors"
                            >
                              {post.title}
                            </h4>

                            <p className="text-xs text-gray-600 line-clamp-3 leading-relaxed">
                              {post.excerpt}
                            </p>
                          </div>
                        </div>

                        <div className="p-5 pt-0 flex items-center justify-between border-t border-purple-50/50 mt-2">
                          <span className="text-[11px] font-semibold text-purple-800">
                            By {post.author.name}
                          </span>

                          <button
                            onClick={() => onSelectArticle(post.slug)}
                            className="text-xs font-bold text-[#582C83] hover:text-[#48236E] flex items-center gap-1 cursor-pointer"
                          >
                            <span>Read</span>
                            <ArrowRight className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              {/* POPULAR TOPICS TAGS CLOUD */}
              <div className="bg-white rounded-3xl p-6 sm:p-8 border border-purple-100 space-y-4">
                <h3 className="text-base font-extrabold text-[#2D2D2D] font-heading flex items-center gap-2">
                  <Tag className="w-4 h-4 text-[#582C83]" />
                  <span>Popular Fertility Search Topics</span>
                </h3>

                <div className="flex flex-wrap gap-2">
                  {POPULAR_TOPICS.map((topic, i) => (
                    <button
                      key={i}
                      onClick={() => setSearchQuery(topic)}
                      className="px-3.5 py-1.5 rounded-full bg-purple-50 hover:bg-purple-100 text-[#582C83] text-xs font-semibold border border-purple-100 transition-colors cursor-pointer"
                    >
                      #{topic}
                    </button>
                  ))}
                </div>
              </div>

            </div>

            {/* SIDEBAR (4 COLS) */}
            <div className="lg:col-span-4 space-y-8">
              
              {/* DOCTOR SPOTLIGHT CARD */}
              <div className="bg-gradient-to-br from-[#1F192F] to-[#3B2859] rounded-3xl p-6 text-white space-y-4 shadow-xl relative overflow-hidden">
                <div className="absolute top-0 right-0 w-32 h-32 bg-[#582C83]/40 rounded-full blur-2xl pointer-events-none" />

                <div className="flex items-center gap-4">
                  <img 
                    src="/dr-ys-babu.jpg" 
                    alt={DOCTOR_PROFILE.name}
                    className="w-16 h-16 rounded-2xl object-cover border-2 border-amber-400 shadow-md"
                  />
                  <div>
                    <h3 className="text-base font-extrabold text-white font-heading">{DOCTOR_PROFILE.name}</h3>
                    <p className="text-xs text-amber-300 font-medium">{DOCTOR_PROFILE.qualifications}</p>
                    <p className="text-[11px] text-purple-200 mt-0.5">30+ Yrs Exp • 15,000+ Babies</p>
                  </div>
                </div>

                <p className="text-xs text-purple-100/90 leading-relaxed font-sans border-t border-purple-700/50 pt-3">
                  "{DOCTOR_PROFILE.mission}"
                </p>

                <button
                  onClick={() => onBookAppointment("Doctor Consultation from Blog")}
                  className="w-full py-3 bg-[#582C83] hover:bg-[#6D28D9] text-white rounded-2xl text-xs font-bold transition-all text-center cursor-pointer min-h-[44px] shadow-md"
                >
                  Book Priority Consultation
                </button>
              </div>

              {/* POPULAR ARTICLES WIDGET */}
              <div className="bg-white rounded-3xl p-6 border border-purple-100 shadow-sm space-y-4">
                <h3 className="text-base font-extrabold text-[#2D2D2D] font-heading flex items-center gap-2 border-b border-purple-100 pb-3">
                  <TrendingUp className="w-4 h-4 text-emerald-600" />
                  <span>Most Read Articles</span>
                </h3>

                <div className="space-y-4">
                  {popularPosts.map((pop, idx) => (
                    <div 
                      key={pop.id}
                      onClick={() => onSelectArticle(pop.slug)}
                      className="group flex gap-3 cursor-pointer items-start"
                    >
                      <span className="text-lg font-black text-purple-300 font-display min-w-[20px]">
                        0{idx + 1}
                      </span>
                      <div className="space-y-1">
                        <h4 className="text-xs font-bold text-[#2D2D2D] group-hover:text-[#582C83] transition-colors leading-snug">
                          {pop.title}
                        </h4>
                        <p className="text-[10px] text-gray-500 font-medium">
                          {pop.readTime} • {pop.viewsCount?.toLocaleString()} reads
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* NEWSLETTER SUBSCRIPTION CARD */}
              <div className="bg-purple-50/70 rounded-3xl p-6 border border-purple-100 space-y-4">
                <div className="w-10 h-10 rounded-2xl bg-[#582C83] text-white flex items-center justify-center">
                  <Mail className="w-5 h-5 text-amber-300" />
                </div>

                <div className="space-y-1">
                  <h3 className="text-base font-extrabold text-[#2D2D2D] font-heading">
                    Join Fertility Newsletter
                  </h3>
                  <p className="text-xs text-gray-600 leading-relaxed">
                    Get weekly evidence-based fertility tips & natural conception guides delivered to your inbox.
                  </p>
                </div>

                {newsletterSubscribed ? (
                  <div className="p-3 bg-emerald-100 text-emerald-800 text-xs font-bold rounded-2xl flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                    <span>Subscribed! Check your inbox soon.</span>
                  </div>
                ) : (
                  <form onSubmit={handleSubscribe} className="space-y-2">
                    <input
                      type="email"
                      required
                      placeholder="Enter your email address"
                      value={newsletterEmail}
                      onChange={(e) => setNewsletterEmail(e.target.value)}
                      className="w-full px-4 py-3 rounded-2xl bg-white border border-purple-200 text-xs font-medium focus:outline-none focus:ring-2 focus:ring-[#582C83] min-h-[44px]"
                    />
                    <button
                      type="submit"
                      className="w-full py-3 bg-[#582C83] hover:bg-[#48236E] text-white rounded-2xl text-xs font-bold transition-all cursor-pointer min-h-[44px]"
                    >
                      Subscribe Free
                    </button>
                  </form>
                )}
              </div>

            </div>

          </div>

        </div>
      </section>

      {/* 4. FEATURED VIDEOS SECTION */}
      <section className="py-16 bg-white border-t border-purple-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-8 space-y-8">
          <div className="text-center max-w-2xl mx-auto space-y-2">
            <span className="text-xs font-bold uppercase tracking-wider text-purple-700 bg-purple-50 px-3.5 py-1 rounded-full border border-purple-100">
              Video Explainer Series
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-[#2D2D2D] font-heading">
              Watch Dr. Y.S. Babu Explain Fertility Medicine
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="bg-[#FAF8FC] rounded-3xl overflow-hidden border border-purple-100 p-4 space-y-3">
              <div className="relative h-44 rounded-2xl overflow-hidden bg-gray-900 group">
                <img 
                  src="https://images.unsplash.com/photo-1579684385127-1ef15d508118?auto=format&fit=crop&q=80&w=600" 
                  alt="PCOS Video"
                  className="w-full h-full object-cover opacity-80 group-hover:scale-105 transition-transform"
                />
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="w-12 h-12 rounded-full bg-amber-400 text-[#1F192F] flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform">
                    <Video className="w-6 h-6 fill-current" />
                  </div>
                </div>
              </div>
              <h3 className="text-xs font-extrabold text-[#2D2D2D] font-heading">How PCOS Medicine Stimulates Natural Egg Release</h3>
              <p className="text-[11px] text-gray-500">Duration: 8 mins • Telugu & English</p>
            </div>

            <div className="bg-[#FAF8FC] rounded-3xl overflow-hidden border border-purple-100 p-4 space-y-3">
              <div className="relative h-44 rounded-2xl overflow-hidden bg-gray-900 group">
                <img 
                  src="https://images.unsplash.com/photo-1584515979956-d9f6e5d09982?auto=format&fit=crop&q=80&w=600" 
                  alt="Tubal Block Video"
                  className="w-full h-full object-cover opacity-80 group-hover:scale-105 transition-transform"
                />
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="w-12 h-12 rounded-full bg-amber-400 text-[#1F192F] flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform">
                    <Video className="w-6 h-6 fill-current" />
                  </div>
                </div>
              </div>
              <h3 className="text-xs font-extrabold text-[#2D2D2D] font-heading">Non-Surgical Reopening of Fallopian Tubes</h3>
              <p className="text-[11px] text-gray-500">Duration: 12 mins • Telugu & English</p>
            </div>

            <div className="bg-[#FAF8FC] rounded-3xl overflow-hidden border border-purple-100 p-4 space-y-3">
              <div className="relative h-44 rounded-2xl overflow-hidden bg-gray-900 group">
                <img 
                  src="https://images.unsplash.com/photo-1581594693702-fbdc51b2763b?auto=format&fit=crop&q=80&w=600" 
                  alt="Male Fertility Video"
                  className="w-full h-full object-cover opacity-80 group-hover:scale-105 transition-transform"
                />
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="w-12 h-12 rounded-full bg-amber-400 text-[#1F192F] flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform">
                    <Video className="w-6 h-6 fill-current" />
                  </div>
                </div>
              </div>
              <h3 className="text-xs font-extrabold text-[#2D2D2D] font-heading">Boosting Sperm Count & Motility in 90 Days</h3>
              <p className="text-[11px] text-gray-500">Duration: 10 mins • Telugu & English</p>
            </div>
          </div>
        </div>
      </section>

      {/* 5. CTA BANNER */}
      <section className="py-16 bg-[#FAF8FC]">
        <div className="max-w-4xl mx-auto px-4 sm:px-8 text-center space-y-6">
          <h2 className="text-2xl sm:text-3xl font-extrabold text-[#2D2D2D] font-heading">
            Have Personal Questions About Your Medical Reports?
          </h2>
          <p className="text-xs sm:text-sm text-gray-600 max-w-xl mx-auto">
            Book a 1-on-1 consultation with Dr. Y.S. Babu at our Vijayawada OPD or via Online Video Tele-Consultation.
          </p>
          <button
            onClick={() => onBookAppointment()}
            className="px-8 py-4 bg-[#582C83] hover:bg-[#48236E] text-white rounded-full font-bold text-xs sm:text-sm shadow-xl shadow-purple-200 cursor-pointer min-h-[48px]"
          >
            Book Personal Consultation
          </button>
        </div>
      </section>

    </div>
  );
};
