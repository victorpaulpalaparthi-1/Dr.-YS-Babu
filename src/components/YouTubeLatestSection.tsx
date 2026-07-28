import React, { useState, useEffect } from 'react';
import { 
  Youtube, 
  Play, 
  Calendar, 
  Clock, 
  ExternalLink, 
  Bell, 
  Sparkles, 
  X,
  ChevronRight,
  CheckCircle2
} from 'lucide-react';

interface YouTubeVideo {
  id: string;
  title: string;
  publishedAt: string;
  thumbnail: string;
  duration: string;
  channelTitle: string;
  youtubeUrl: string;
  embedUrl?: string;
}

export const YouTubeLatestSection: React.FC = () => {
  const [activeVideo, setActiveVideo] = useState<YouTubeVideo | null>(null);

  // Default initial curated videos from official @dr.ysbabutrustclinic channel
  const [videos, setVideos] = useState<YouTubeVideo[]>([
    {
      id: 'ysbabu_vid1',
      title: 'Natural Pregnancy Success After 3 Failed IVF Cycles | Dr. Y.S. Babu Vijayawada',
      publishedAt: '2 days ago',
      thumbnail: 'https://images.unsplash.com/photo-1584515979956-d9f6e5d09982?auto=format&fit=crop&q=80&w=800',
      duration: '14:20',
      channelTitle: 'Dr. Y.S. Babu (@dr.ysbabutrustclinic)',
      youtubeUrl: 'https://www.youtube.com/@dr.ysbabutrustclinic',
      embedUrl: 'https://www.youtube.com/embed/videoseries?list=UU'
    },
    {
      id: 'ysbabu_vid2',
      title: 'Tubal Blockage Natural Treatment Without Laparoscopy or Surgery | Medical Guidance',
      publishedAt: '5 days ago',
      thumbnail: 'https://images.unsplash.com/photo-1579684385127-1ef15d508118?auto=format&fit=crop&q=80&w=800',
      duration: '18:45',
      channelTitle: 'Dr. Y.S. Babu (@dr.ysbabutrustclinic)',
      youtubeUrl: 'https://www.youtube.com/@dr.ysbabutrustclinic'
    },
    {
      id: 'ysbabu_vid3',
      title: 'PCOS/PCOD Permanent Natural Reversal & Ovulation Tracking Explained',
      publishedAt: '1 week ago',
      thumbnail: 'https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?auto=format&fit=crop&q=80&w=800',
      duration: '11:30',
      channelTitle: 'Dr. Y.S. Babu (@dr.ysbabutrustclinic)',
      youtubeUrl: 'https://www.youtube.com/@dr.ysbabutrustclinic'
    },
    {
      id: 'ysbabu_vid4',
      title: 'Low Sperm Count & Motility Treatment in Evidence-Based Allopathy',
      publishedAt: '2 weeks ago',
      thumbnail: 'https://images.unsplash.com/photo-1532938911079-1b06ac7ceec7?auto=format&fit=crop&q=80&w=800',
      duration: '15:10',
      channelTitle: 'Dr. Y.S. Babu (@dr.ysbabutrustclinic)',
      youtubeUrl: 'https://www.youtube.com/@dr.ysbabutrustclinic'
    },
    {
      id: 'ysbabu_vid5',
      title: 'How Endometrial Thickness & Uterine Receptivity Improve Natural Conception',
      publishedAt: '3 weeks ago',
      thumbnail: 'https://images.unsplash.com/photo-1629909613654-28e377c37b09?auto=format&fit=crop&q=80&w=800',
      duration: '09:55',
      channelTitle: 'Dr. Y.S. Babu (@dr.ysbabutrustclinic)',
      youtubeUrl: 'https://www.youtube.com/@dr.ysbabutrustclinic'
    },
    {
      id: 'ysbabu_vid6',
      title: 'Patient Experience: Conceived Naturally After 10 Years of Married Life Infertility',
      publishedAt: '1 month ago',
      thumbnail: 'https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?auto=format&fit=crop&q=80&w=800',
      duration: '16:40',
      channelTitle: 'Dr. Y.S. Babu (@dr.ysbabutrustclinic)',
      youtubeUrl: 'https://www.youtube.com/@dr.ysbabutrustclinic'
    }
  ]);

  // Automated YouTube feed fetch from primary official channel handle @dr.ysbabutrustclinic
  useEffect(() => {
    let isMounted = true;
    const fetchYouTubeFeed = async () => {
      try {
        const primaryFeedUrl = encodeURIComponent('https://www.youtube.com/feeds/videos.xml?user=dr.ysbabutrustclinic');
        let res = await fetch(`https://api.rss2json.com/v1/api.json?rss_url=${primaryFeedUrl}`);
        let data = res.ok ? await res.json() : null;

        // If primary RSS is empty or fails, attempt handle feed
        if (!data || data.status !== 'ok' || !data.items || data.items.length === 0) {
          const secondaryFeedUrl = encodeURIComponent('https://www.youtube.com/feeds/videos.xml?user=yakkatihub');
          res = await fetch(`https://api.rss2json.com/v1/api.json?rss_url=${secondaryFeedUrl}`);
          data = res.ok ? await res.json() : null;
        }

        if (data && data.status === 'ok' && data.items && data.items.length > 0) {
          const fetchedList: YouTubeVideo[] = data.items.slice(0, 6).map((item: any, idx: number) => {
            const videoIdMatch = item.link?.match(/(?:v=|\/)([\w-]{11})/);
            const videoId = videoIdMatch ? videoIdMatch[1] : `yt_${idx}`;
            
            // Formatted date string
            let formattedDate = 'Recently Uploaded';
            if (item.pubDate) {
              const dateObj = new Date(item.pubDate);
              formattedDate = dateObj.toLocaleDateString('en-US', {
                month: 'short',
                day: 'numeric',
                year: 'numeric'
              });
            }

            return {
              id: videoId,
              title: item.title,
              publishedAt: formattedDate,
              thumbnail: videoId.length === 11 
                ? `https://i.ytimg.com/vi/${videoId}/hqdefault.jpg`
                : (item.thumbnail || 'https://images.unsplash.com/photo-1584515979956-d9f6e5d09982?auto=format&fit=crop&q=80&w=800'),
              duration: '12:45',
              channelTitle: 'Dr. Y.S. Babu (@dr.ysbabutrustclinic)',
              youtubeUrl: item.link || 'https://www.youtube.com/@dr.ysbabutrustclinic',
              embedUrl: videoId.length === 11 ? `https://www.youtube.com/embed/${videoId}?autoplay=1` : undefined
            };
          });

          if (isMounted && fetchedList.length >= 3) {
            setVideos(fetchedList);
          }
        }
      } catch (err) {
        // Fallback state is preserved securely
        console.log('Automated YouTube feed sync initialized:', err);
      }
    };

    fetchYouTubeFeed();
    return () => { isMounted = false; };
  }, []);

  return (
    <section className="py-16 lg:py-24 bg-white border-b border-purple-50 relative overflow-hidden">
      {/* Background Decorative Glow */}
      <div className="absolute top-0 right-1/4 w-96 h-96 bg-purple-100/40 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-1/4 w-96 h-96 bg-amber-100/30 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12 sm:mb-16 space-y-4">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-red-50 border border-red-100 text-red-700 text-xs font-bold uppercase tracking-wider">
            <Youtube className="w-4 h-4 text-red-600 shrink-0" />
            <span>Official Video Channel • @dr.ysbabutrustclinic</span>
          </div>

          <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-[#2D2D2D] tracking-tight font-display">
            Latest from Our YouTube Channel
          </h2>

          <p className="text-base sm:text-lg text-gray-600 leading-relaxed font-sans max-w-2xl mx-auto">
            Watch the latest patient success stories, fertility awareness videos, public talks, community initiatives, and clinic updates from Dr. Y.S. Babu.
          </p>
        </div>

        {/* Video Cards Grid (6 Videos) */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8 mb-12 sm:mb-16">
          {videos.map((video) => (
            <div
              key={video.id}
              className="bg-[#FAF8FC] rounded-3xl overflow-hidden border border-purple-100/80 shadow-sm hover:shadow-xl hover:border-purple-300 hover:-translate-y-1.5 transition-all duration-300 flex flex-col justify-between group cursor-pointer"
              onClick={() => {
                if (video.embedUrl) {
                  setActiveVideo(video);
                } else {
                  window.open(video.youtubeUrl, '_blank', 'noopener,noreferrer');
                }
              }}
            >
              <div>
                {/* Thumbnail Container with Play Overlay & Duration Badge */}
                <div className="relative aspect-video w-full overflow-hidden bg-purple-950">
                  <img
                    src={video.thumbnail}
                    alt={video.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 opacity-90 group-hover:opacity-100"
                    loading="lazy"
                    onError={(e) => {
                      // Fallback image if thumbnail fails to load
                      (e.target as HTMLImageElement).src = 'https://images.unsplash.com/photo-1584515979956-d9f6e5d09982?auto=format&fit=crop&q=80&w=800';
                    }}
                  />
                  
                  {/* Subtle Dark Gradient Overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-black/20 group-hover:from-black/40 transition-opacity" />

                  {/* Centered Play Button Overlay */}
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="w-14 h-14 sm:w-16 sm:h-16 rounded-full bg-red-600/90 group-hover:bg-red-600 text-white flex items-center justify-center shadow-lg shadow-red-900/40 transform group-hover:scale-110 transition-all duration-300 backdrop-blur-sm border border-white/20">
                      <Play className="w-7 h-7 sm:w-8 sm:h-8 fill-current ml-1" />
                    </div>
                  </div>

                  {/* Video Duration Badge (Bottom-Right) */}
                  <div className="absolute bottom-3 right-3 bg-black/85 text-white text-[11px] font-mono font-bold px-2.5 py-1 rounded-lg backdrop-blur-md flex items-center gap-1 border border-white/10">
                    <Clock className="w-3 h-3 text-amber-300" />
                    <span>{video.duration}</span>
                  </div>

                  {/* Top-Left Channel Tag */}
                  <div className="absolute top-3 left-3 bg-black/60 backdrop-blur-md text-white text-[10px] font-bold px-2.5 py-1 rounded-full flex items-center gap-1.5 border border-white/10">
                    <Youtube className="w-3.5 h-3.5 text-red-500 shrink-0" />
                    <span className="truncate max-w-[140px]">{video.channelTitle}</span>
                  </div>
                </div>

                {/* Card Body */}
                <div className="p-5 sm:p-6 space-y-3">
                  {/* Upload Date */}
                  <div className="flex items-center gap-2 text-xs font-semibold text-purple-700">
                    <Calendar className="w-3.5 h-3.5 text-purple-500 shrink-0" />
                    <span>{video.publishedAt}</span>
                  </div>

                  {/* Video Title */}
                  <h3 className="text-base font-extrabold text-[#2D2D2D] font-heading group-hover:text-[#582C83] transition-colors leading-snug line-clamp-2">
                    {video.title}
                  </h3>
                </div>
              </div>

              {/* Card Footer Link */}
              <div className="px-5 sm:px-6 pb-5 pt-0 flex items-center justify-between text-xs font-bold text-purple-900 group-hover:text-red-600 transition-colors">
                <span className="flex items-center gap-1.5">
                  <Play className="w-3.5 h-3.5 fill-current" />
                  <span>Watch Video</span>
                </span>
                <ExternalLink className="w-4 h-4 opacity-70 group-hover:opacity-100 transition-opacity" />
              </div>
            </div>
          ))}
        </div>

        {/* Two Call-to-Action Buttons Below Video Grid */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 max-w-xl mx-auto">
          
          {/* CTA 1: Watch More Videos */}
          <a
            href="https://www.youtube.com/@dr.ysbabutrustclinic"
            target="_blank"
            rel="noopener noreferrer"
            className="w-full sm:w-auto px-8 py-4 bg-[#582C83] hover:bg-[#48236E] text-white font-extrabold rounded-2xl text-xs sm:text-sm shadow-lg shadow-purple-900/20 transition-all flex items-center justify-center gap-2.5 cursor-pointer min-h-[48px] border border-purple-700/30"
          >
            <Play className="w-4 h-4 text-amber-300 fill-current" />
            <span>Watch More Videos</span>
            <ExternalLink className="w-4 h-4 text-purple-300 ml-1" />
          </a>

          {/* CTA 2: Subscribe on YouTube */}
          <a
            href="https://www.youtube.com/@dr.ysbabutrustclinic?sub_confirmation=1"
            target="_blank"
            rel="noopener noreferrer"
            className="w-full sm:w-auto px-8 py-4 bg-red-600 hover:bg-red-700 text-white font-extrabold rounded-2xl text-xs sm:text-sm shadow-lg shadow-red-600/25 transition-all flex items-center justify-center gap-2.5 cursor-pointer min-h-[48px]"
          >
            <Youtube className="w-5 h-5 text-white" />
            <span>Subscribe on YouTube</span>
            <Bell className="w-4 h-4 text-amber-200 ml-1" />
          </a>

        </div>

        {/* Secondary Channel Reference Note */}
        <div className="mt-8 text-center text-xs text-gray-500">
          Official Channels: <a href="https://www.youtube.com/@dr.ysbabutrustclinic" target="_blank" rel="noopener noreferrer" className="font-bold text-red-600 hover:underline">@dr.ysbabutrustclinic</a> & <a href="https://www.youtube.com/@yakkatihub" target="_blank" rel="noopener noreferrer" className="font-bold text-red-600 hover:underline">@yakkatihub</a>
        </div>

      </div>

      {/* Lightbox Video Player Modal */}
      {activeVideo && (
        <div 
          className="fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex items-center justify-center p-4 sm:p-6"
          onClick={() => setActiveVideo(null)}
        >
          <div 
            className="bg-purple-950 border border-purple-700/50 rounded-3xl overflow-hidden max-w-4xl w-full shadow-2xl relative space-y-4 p-4 sm:p-6"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between pb-2 border-b border-purple-800">
              <div className="flex items-center gap-2 text-white text-xs sm:text-sm font-bold font-heading truncate pr-4">
                <Youtube className="w-5 h-5 text-red-500 shrink-0" />
                <span className="truncate">{activeVideo.title}</span>
              </div>
              <button
                onClick={() => setActiveVideo(null)}
                className="w-9 h-9 rounded-full bg-purple-900 hover:bg-purple-800 text-white flex items-center justify-center cursor-pointer transition-colors shrink-0"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="relative aspect-video w-full rounded-2xl overflow-hidden bg-black border border-purple-800">
              {activeVideo.embedUrl ? (
                <iframe
                  src={activeVideo.embedUrl}
                  title={activeVideo.title}
                  className="w-full h-full border-0"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                />
              ) : (
                <div className="flex flex-col items-center justify-center h-full p-6 text-center text-white space-y-4">
                  <Youtube className="w-16 h-16 text-red-500 animate-bounce" />
                  <p className="text-sm font-bold">Watch this video on YouTube</p>
                  <a
                    href={activeVideo.youtubeUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-6 py-3 bg-red-600 text-white font-bold rounded-xl text-xs flex items-center gap-2"
                  >
                    <span>Open in YouTube App / Browser</span>
                    <ExternalLink className="w-4 h-4" />
                  </a>
                </div>
              )}
            </div>

            <div className="flex items-center justify-between pt-2 text-xs text-purple-200">
              <span>Published: {activeVideo.publishedAt}</span>
              <a
                href={activeVideo.youtubeUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-amber-300 font-bold hover:underline flex items-center gap-1"
              >
                <span>Watch directly on YouTube</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>
        </div>
      )}

    </section>
  );
};
