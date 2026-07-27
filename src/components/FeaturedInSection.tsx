import React from 'react';
import { 
  Newspaper, 
  Tv, 
  Trophy, 
  Video, 
  BookOpen, 
  Users, 
  Award, 
  Heart, 
  Sparkles,
  ExternalLink,
  CheckCircle2
} from 'lucide-react';

interface FeaturedInSectionProps {
  onBookAppointment: () => void;
}

export const FeaturedInSection: React.FC<FeaturedInSectionProps> = ({ onBookAppointment }) => {
  const mediaItems = [
    {
      id: 'newspaper',
      icon: Newspaper,
      category: 'Print Media & Press',
      title: 'Prominent Healthcare Feature',
      outlet: 'Eenadu & Andhra Jyothy',
      description: 'Featured in leading Telugu newspapers for groundbreaking non-surgical natural fertility protocols and high success rates.',
      badge: 'Press Coverage',
      tagColor: 'bg-blue-50 text-blue-700 border-blue-100'
    },
    {
      id: 'tv-interviews',
      icon: Tv,
      category: 'Television Special',
      title: 'Live Medical Q&A Broadcasts',
      outlet: 'TV9 & NTV Healthcare Specials',
      description: 'Dr. Y.S. Babu regularly shares expert insights on TV broadcasts educating millions on PCOS, tubal blockages, and male fertility.',
      badge: 'TV Appearance',
      tagColor: 'bg-rose-50 text-rose-700 border-rose-100'
    },
    {
      id: 'awards',
      icon: Trophy,
      category: 'Recognition',
      title: 'Medical Leadership Excellence',
      outlet: 'State Healthcare Forums',
      description: 'Honored with multiple state and national awards for distinguished clinical service in reproductive medicine spanning 30+ years.',
      badge: 'State Honor',
      tagColor: 'bg-amber-50 text-amber-800 border-amber-200'
    },
    {
      id: 'conferences',
      icon: Users,
      category: 'Medical Symposia',
      title: 'Keynote Speaker & Educator',
      outlet: 'National Infertility Conferences',
      description: 'Invited delegate and speaker at obstetrics and gynaecology summits presenting evidence on conservative fertility care.',
      badge: 'Academic Summit',
      tagColor: 'bg-emerald-50 text-emerald-800 border-emerald-100'
    },
    {
      id: 'youtube',
      icon: Video,
      category: 'Digital Education',
      title: 'Yakkati Hub Channel',
      outlet: '100,000+ Subscribers',
      description: 'Empowering over 100K followers with evidence-based video guides, patient Q&A, and genuine natural conception case studies.',
      badge: 'YouTube Creator',
      tagColor: 'bg-purple-50 text-[#582C83] border-purple-100'
    },
    {
      id: 'books',
      icon: BookOpen,
      category: 'Publications',
      title: 'Authored Medical Literature',
      outlet: 'Published Fertility Guides',
      description: 'Author of accessible medical literature detailing step-by-step natural pregnancy management and holistic reproductive wellness.',
      badge: 'Authored Books',
      tagColor: 'bg-indigo-50 text-indigo-700 border-indigo-100'
    }
  ];

  const statItems = [
    {
      value: '30+ Years',
      label: 'Experience',
      subtext: 'Dedicated Clinical Mastery'
    },
    {
      value: '15,000+',
      label: 'Natural Pregnancies',
      subtext: 'Without Heavy Surgery or IVF'
    },
    {
      value: 'Multiple',
      label: 'National & State Awards',
      subtext: 'Healthcare Leadership'
    },
    {
      value: 'Thousands',
      label: 'Of Happy Families',
      subtext: 'Across AP, Telangana & Abroad'
    }
  ];

  return (
    <section className="py-16 lg:py-20 bg-[#FDFCFB] border-b border-purple-50 relative overflow-hidden">
      {/* Decorative Subtle Background Accents */}
      <div className="absolute top-0 right-1/4 w-96 h-96 bg-purple-50/50 rounded-full blur-3xl pointer-events-none -z-10" />
      <div className="absolute bottom-0 left-10 w-80 h-80 bg-amber-50/40 rounded-full blur-3xl pointer-events-none -z-10" />

      <div className="max-w-7xl mx-auto px-4 sm:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-14 space-y-4">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-purple-50 border border-purple-100 text-[#582C83] text-xs font-bold uppercase tracking-wider">
            <Sparkles className="w-4 h-4 text-[#7C3AED]" />
            <span>Authority & Trusted Media Presence</span>
          </div>

          <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-[#2D2D2D] tracking-tight font-display">
            Featured In
          </h2>

          <p className="text-base sm:text-lg text-gray-600 leading-relaxed font-sans">
            Recognised by leading organisations and trusted by thousands of families for compassionate, evidence-based fertility care.
          </p>
        </div>

        {/* Media Feature Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8 mb-16">
          {mediaItems.map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.id}
                className="bg-white rounded-3xl p-6 sm:p-7 border border-purple-100/80 shadow-sm hover:shadow-md hover:border-purple-200 hover:-translate-y-1 transition-all duration-300 flex flex-col justify-between group"
              >
                <div>
                  {/* Top Badge & Icon */}
                  <div className="flex items-center justify-between gap-3 mb-5">
                    <div className="w-12 h-12 rounded-2xl bg-purple-50 text-[#582C83] group-hover:bg-[#582C83] group-hover:text-white transition-colors duration-300 flex items-center justify-center font-bold">
                      <Icon className="w-6 h-6" />
                    </div>
                    <span className={`text-[11px] font-bold tracking-wider uppercase px-3 py-1 rounded-full border ${item.tagColor}`}>
                      {item.badge}
                    </span>
                  </div>

                  <div className="text-xs font-semibold text-purple-700 uppercase tracking-wider mb-1">
                    {item.outlet}
                  </div>

                  <h3 className="text-lg font-extrabold text-[#2D2D2D] font-heading mb-2 group-hover:text-[#582C83] transition-colors">
                    {item.title}
                  </h3>

                  <p className="text-sm text-gray-600 leading-relaxed font-sans">
                    {item.description}
                  </p>
                </div>

                <div className="pt-5 mt-5 border-t border-purple-50 flex items-center justify-between text-xs font-bold text-[#582C83]">
                  <span className="flex items-center gap-1">
                    <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" /> Verified Representation
                  </span>
                  <ExternalLink className="w-3.5 h-3.5 opacity-60 group-hover:opacity-100 transition-opacity" />
                </div>
              </div>
            );
          })}
        </div>

        {/* Subtle Statistics Row */}
        <div className="bg-gradient-to-r from-purple-900 via-[#582C83] to-purple-900 rounded-3xl p-8 sm:p-10 text-white shadow-xl">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 text-center divide-y sm:divide-y-0 sm:divide-x divide-purple-700/50">
            {statItems.map((stat, idx) => (
              <div key={idx} className={`space-y-1 ${idx !== 0 ? 'pt-4 sm:pt-0' : ''}`}>
                <div className="text-3xl sm:text-4xl font-extrabold text-amber-300 font-display tracking-tight">
                  {stat.value}
                </div>
                <div className="text-sm sm:text-base font-bold text-white font-heading">
                  {stat.label}
                </div>
                <div className="text-xs text-purple-200 font-medium">
                  {stat.subtext}
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
};
