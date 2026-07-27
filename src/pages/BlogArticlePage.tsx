import React, { useState } from 'react';
import { 
  Clock, 
  Calendar, 
  User, 
  Share2, 
  MessageCircle, 
  Bookmark, 
  Check, 
  ArrowLeft, 
  ArrowRight, 
  HelpCircle, 
  ChevronDown, 
  ChevronUp, 
  Send, 
  Sparkles, 
  BookOpen,
  ThumbsUp,
  Mail,
  Copy,
  ChevronRight
} from 'lucide-react';
import { BLOG_POSTS, BlogPost } from '../data/blogData';
import { DOCTOR_PROFILE } from '../data/clinicData';

interface BlogArticlePageProps {
  articleSlug: string;
  onNavigateBlog: (slug: string) => void;
  onBookAppointment: (concern?: string) => void;
  onNavigatePage: (pageId: string) => void;
}

export const BlogArticlePage: React.FC<BlogArticlePageProps> = ({
  articleSlug,
  onNavigateBlog,
  onBookAppointment,
  onNavigatePage
}) => {
  const post: BlogPost = BLOG_POSTS.find(p => p.slug === articleSlug) || BLOG_POSTS[0];
  const relatedPosts = BLOG_POSTS.filter(p => p.slug !== post.slug).slice(0, 2);

  const [copiedLink, setCopiedLink] = useState(false);
  const [activeFaqIndex, setActiveFaqIndex] = useState<number | null>(0);
  const [commentText, setCommentText] = useState('');
  const [commentName, setCommentName] = useState('');
  const [commentsList, setCommentsList] = useState<Array<{ name: string; date: string; text: string }>>([
    {
      name: "Sowmya Reddy",
      date: "July 20, 2026",
      text: "Dr. Babu's explanation of insulin resistance in PCOS is so clear! Earlier doctors only prescribed heavy hormone pills, but treating the metabolic cause made all the difference for me."
    }
  ]);
  const [commentSubmitted, setCommentSubmitted] = useState(false);

  const handleCopyLink = () => {
    navigator.clipboard.writeText(window.location.href);
    setCopiedLink(true);
    setTimeout(() => setCopiedLink(false), 3000);
  };

  const handleAddComment = (e: React.FormEvent) => {
    e.preventDefault();
    if (commentText && commentName) {
      setCommentsList([
        {
          name: commentName,
          date: "Just now",
          text: commentText
        },
        ...commentsList
      ]);
      setCommentText('');
      setCommentName('');
      setCommentSubmitted(true);
      setTimeout(() => setCommentSubmitted(false), 4000);
    }
  };

  const schemaJsonLd = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    "headline": post.title,
    "image": post.featuredImage,
    "author": {
      "@type": "Person",
      "name": post.author.name,
      "jobTitle": post.author.role
    },
    "publisher": {
      "@type": "Organization",
      "name": "Dr. Y.S. Babu Trust Clinic"
    },
    "datePublished": post.publishedAt,
    "description": post.excerpt
  };

  return (
    <div className="min-h-screen bg-[#FAF8FC] text-[#1F192F] font-sans animate-fade-in pb-16">
      
      {/* Schema JSON-LD */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schemaJsonLd) }}
      />

      {/* TOP BREADCRUMB & NAV BAR */}
      <div className="bg-white border-b border-purple-100 py-3 px-4 sm:px-8 sticky top-20 z-20">
        <div className="max-w-4xl mx-auto flex items-center justify-between">
          <button 
            onClick={() => onNavigatePage('blog')}
            className="flex items-center gap-1.5 text-xs font-bold text-[#582C83] hover:text-[#48236E] transition-colors cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back to Fertility Magazine</span>
          </button>

          <div className="flex items-center gap-2">
            <button 
              onClick={handleCopyLink}
              className="p-2 rounded-full bg-purple-50 text-[#582C83] hover:bg-purple-100 transition-colors cursor-pointer text-xs font-semibold flex items-center gap-1"
              title="Copy Article Link"
            >
              {copiedLink ? <Check className="w-4 h-4 text-emerald-600" /> : <Copy className="w-4 h-4" />}
              <span className="hidden sm:inline">{copiedLink ? 'Copied' : 'Share'}</span>
            </button>
            
            <a
              href={`https://wa.me/?text=${encodeURIComponent(`${post.title} - Read Dr. Y.S. Babu's article: ${window.location.href}`)}`}
              target="_blank"
              rel="noopener noreferrer"
              className="p-2 rounded-full bg-emerald-50 text-emerald-700 hover:bg-emerald-100 transition-colors cursor-pointer text-xs font-semibold flex items-center gap-1"
            >
              <MessageCircle className="w-4 h-4" />
              <span className="hidden sm:inline">WhatsApp</span>
            </a>
          </div>
        </div>
      </div>

      {/* ARTICLE HEADER & HERO */}
      <header className="py-10 bg-gradient-to-b from-[#1F192F] via-[#2A223E] to-[#1F192F] text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-8 space-y-6">
          
          <div className="flex flex-wrap items-center gap-2 text-xs font-extrabold uppercase">
            <span className="px-3 py-1 bg-amber-400 text-[#1F192F] rounded-full">
              {post.category.replace('-', ' ')}
            </span>
            <span className="text-purple-200 flex items-center gap-1">
              <Clock className="w-3.5 h-3.5" />
              {post.readTime}
            </span>
            <span className="text-purple-300">•</span>
            <span className="text-purple-200 flex items-center gap-1">
              <Calendar className="w-3.5 h-3.5" />
              {post.publishedAt}
            </span>
          </div>

          <h1 className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-white font-display leading-tight">
            {post.title}
          </h1>

          <p className="text-sm sm:text-base text-purple-100/90 leading-relaxed">
            {post.excerpt}
          </p>

          {/* Author bar */}
          <div className="flex items-center justify-between pt-4 border-t border-purple-800/60">
            <div className="flex items-center gap-3">
              <img 
                src={post.author.avatar} 
                alt={post.author.name}
                className="w-12 h-12 rounded-full object-cover border-2 border-amber-400"
              />
              <div>
                <div className="text-sm font-bold text-white">{post.author.name}</div>
                <div className="text-xs text-purple-200">{post.author.role}</div>
              </div>
            </div>

            <button
              onClick={() => onBookAppointment("Consultation from Article: " + post.title)}
              className="px-4 py-2.5 bg-[#582C83] hover:bg-[#6D28D9] text-white rounded-full text-xs font-bold transition-all shadow-md cursor-pointer hidden sm:block"
            >
              Consult Dr. Babu
            </button>
          </div>

        </div>
      </header>

      {/* FEATURED IMAGE */}
      <div className="max-w-4xl mx-auto px-4 sm:px-8 -mt-6 relative z-10">
        <div className="rounded-3xl overflow-hidden shadow-2xl border-4 border-white bg-gray-900">
          <img 
            src={post.featuredImage} 
            alt={post.title}
            className="w-full max-h-[460px] object-cover"
          />
        </div>
      </div>

      {/* ARTICLE CONTENT CONTAINER */}
      <main className="max-w-4xl mx-auto px-4 sm:px-8 pt-10 space-y-12">
        
        {/* TABLE OF CONTENTS CARD */}
        {post.tableOfContents && post.tableOfContents.length > 0 && (
          <div className="bg-white rounded-3xl p-6 sm:p-8 border border-purple-100 shadow-sm space-y-4">
            <h3 className="text-sm font-extrabold text-[#582C83] uppercase tracking-wider flex items-center gap-2">
              <BookOpen className="w-4 h-4" />
              <span>Table of Contents</span>
            </h3>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs font-semibold">
              {post.tableOfContents.map((toc) => (
                <a
                  key={toc.id}
                  href={`#${toc.id}`}
                  className="p-2.5 rounded-xl bg-purple-50/60 hover:bg-purple-100 text-gray-800 hover:text-[#582C83] transition-colors flex items-center justify-between"
                >
                  <span>{toc.title}</span>
                  <ChevronRight className="w-3.5 h-3.5 text-purple-400" />
                </a>
              ))}
            </div>
          </div>
        )}

        {/* MAIN BODY TYPOGRAPHY */}
        <article className="bg-white rounded-3xl p-6 sm:p-10 border border-purple-100 shadow-sm space-y-6 text-gray-800 font-sans text-sm sm:text-base leading-relaxed">
          <div 
            className="prose prose-purple max-w-none space-y-6"
            dangerouslySetInnerHTML={{ __html: post.content }}
          />

          {/* Tags */}
          <div className="pt-6 border-t border-purple-100 flex flex-wrap items-center gap-2">
            <span className="text-xs font-bold text-gray-500 mr-2">Article Tags:</span>
            {post.tags.map((tag, idx) => (
              <span key={idx} className="px-3 py-1 rounded-full bg-purple-50 text-[#582C83] text-xs font-semibold border border-purple-100">
                #{tag}
              </span>
            ))}
          </div>
        </article>

        {/* AUTHOR BIO CARD */}
        <div className="bg-gradient-to-br from-[#1F192F] to-[#3B2859] rounded-3xl p-6 sm:p-8 text-white space-y-4 shadow-xl">
          <div className="flex flex-col sm:flex-row items-start sm:items-center gap-5">
            <img 
              src={post.author.avatar} 
              alt={post.author.name}
              className="w-20 h-20 rounded-2xl object-cover border-2 border-amber-400 shadow-md shrink-0"
            />
            <div className="space-y-1">
              <span className="text-[10px] font-extrabold uppercase tracking-wider text-amber-300">Written & Reviewed By</span>
              <h3 className="text-lg font-extrabold text-white font-heading">{DOCTOR_PROFILE.name}</h3>
              <p className="text-xs text-purple-200">{DOCTOR_PROFILE.qualifications}</p>
              <p className="text-xs text-purple-100/90 leading-relaxed pt-1">
                Senior Fertility Specialist with 30+ years of dedicated clinical experience in Vijayawada. Pioneer of non-surgical allopathic natural fertility protocols in Andhra Pradesh.
              </p>
            </div>
          </div>

          <div className="pt-2 flex flex-wrap gap-4">
            <button
              onClick={() => onBookAppointment("Book Consultation with Dr. Babu")}
              className="px-6 py-3 bg-[#582C83] hover:bg-[#6D28D9] text-white rounded-2xl text-xs font-bold shadow-md cursor-pointer min-h-[44px]"
            >
              Book OPD Appointment in Vijayawada
            </button>
            <button
              onClick={() => onBookAppointment("Video Tele-Consultation Request")}
              className="px-6 py-3 bg-emerald-600 hover:bg-emerald-700 text-white rounded-2xl text-xs font-bold shadow-md cursor-pointer min-h-[44px]"
            >
              Schedule Online Video Consultation
            </button>
          </div>
        </div>

        {/* ARTICLE FAQS SECTION */}
        {post.faqs && post.faqs.length > 0 && (
          <div className="bg-white rounded-3xl p-6 sm:p-8 border border-purple-100 space-y-6">
            <h3 className="text-xl font-extrabold text-[#2D2D2D] font-heading flex items-center gap-2">
              <HelpCircle className="w-5 h-5 text-[#582C83]" />
              <span>Questions Solved in This Article</span>
            </h3>

            <div className="space-y-3">
              {post.faqs.map((faq, idx) => (
                <div key={idx} className="border border-purple-100 rounded-2xl overflow-hidden bg-[#FAF8FC]">
                  <button
                    onClick={() => setActiveFaqIndex(activeFaqIndex === idx ? null : idx)}
                    className="w-full p-4 text-left font-bold text-xs sm:text-sm text-[#2D2D2D] flex items-center justify-between gap-4 cursor-pointer"
                  >
                    <span>{faq.question}</span>
                    {activeFaqIndex === idx ? <ChevronUp className="w-4 h-4 text-[#582C83]" /> : <ChevronDown className="w-4 h-4 text-gray-400" />}
                  </button>
                  {activeFaqIndex === idx && (
                    <div className="p-4 pt-1 text-xs text-gray-600 leading-relaxed border-t border-purple-100 bg-white">
                      {faq.answer}
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        )}

        {/* COMMENTS SECTION */}
        <div className="bg-white rounded-3xl p-6 sm:p-8 border border-purple-100 space-y-6">
          <h3 className="text-lg font-extrabold text-[#2D2D2D] font-heading flex items-center gap-2">
            <MessageCircle className="w-5 h-5 text-[#582C83]" />
            <span>Patient Discussion & Thoughts ({commentsList.length})</span>
          </h3>

          {/* Comment Form */}
          <form onSubmit={handleAddComment} className="space-y-3 bg-purple-50/50 p-4 rounded-2xl border border-purple-100">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <input
                type="text"
                required
                placeholder="Your Name / Initial"
                value={commentName}
                onChange={(e) => setCommentName(e.target.value)}
                className="px-4 py-2.5 rounded-xl bg-white border border-purple-200 text-xs focus:outline-none focus:ring-2 focus:ring-[#582C83]"
              />
            </div>
            <textarea
              required
              rows={3}
              placeholder="Ask a question or share your experience with this medical topic..."
              value={commentText}
              onChange={(e) => setCommentText(e.target.value)}
              className="w-full px-4 py-2.5 rounded-xl bg-white border border-purple-200 text-xs focus:outline-none focus:ring-2 focus:ring-[#582C83]"
            />
            <button
              type="submit"
              className="px-6 py-2.5 bg-[#582C83] hover:bg-[#48236E] text-white rounded-xl text-xs font-bold transition-all cursor-pointer min-h-[40px] flex items-center gap-1.5"
            >
              <Send className="w-3.5 h-3.5" />
              <span>Post Comment</span>
            </button>
            {commentSubmitted && (
              <p className="text-xs text-emerald-700 font-bold">Your comment has been posted successfully!</p>
            )}
          </form>

          {/* Existing Comments List */}
          <div className="space-y-4 pt-2">
            {commentsList.map((c, i) => (
              <div key={i} className="p-4 rounded-2xl bg-[#FAF8FC] border border-purple-50 space-y-1">
                <div className="flex items-center justify-between">
                  <span className="font-bold text-xs text-[#2D2D2D]">{c.name}</span>
                  <span className="text-[10px] text-gray-400">{c.date}</span>
                </div>
                <p className="text-xs text-gray-600 leading-relaxed">{c.text}</p>
              </div>
            ))}
          </div>
        </div>

        {/* RELATED ARTICLES */}
        <div className="space-y-6 pt-6">
          <h3 className="text-lg font-extrabold text-[#2D2D2D] font-heading">
            More Educational Articles You Might Find Helpful
          </h3>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {relatedPosts.map(rel => (
              <div 
                key={rel.id}
                onClick={() => onNavigateBlog(rel.slug)}
                className="bg-white rounded-3xl p-5 border border-purple-100 shadow-sm hover:shadow-md transition-all cursor-pointer space-y-3 group"
              >
                <div className="flex items-center gap-2 text-[10px] font-bold text-purple-700 uppercase">
                  <span>{rel.category.replace('-', ' ')}</span>
                  <span>•</span>
                  <span>{rel.readTime}</span>
                </div>
                <h4 className="text-sm font-extrabold text-[#2D2D2D] group-hover:text-[#582C83] transition-colors leading-snug">
                  {rel.title}
                </h4>
                <p className="text-xs text-gray-600 line-clamp-2">
                  {rel.excerpt}
                </p>
              </div>
            ))}
          </div>
        </div>

      </main>

    </div>
  );
};
