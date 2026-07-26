import React, { useState } from 'react';
import { Instagram, Facebook, Send, X } from 'lucide-react';
import { useEnquiry } from '../context/EnquiryContext';

export const HeroSection: React.FC = () => {
  const { openEnquiryModal } = useEnquiry();
  const [activeImageModal, setActiveImageModal] = useState<string | null>(null);

  const heroThumbnails = [
    {
      id: 'regions',
      title: '3 regions in Kenya',
      image: 'https://images.unsplash.com/photo-1516426122078-c23e76319801?q=80&w=600&auto=format&fit=crop',
      desc: 'Maasai Mara, Amboseli & Swahili Coast (Diani)'
    },
    {
      id: 'duration',
      title: '10 days',
      image: 'https://images.unsplash.com/photo-1547471080-7cc2caa01a7e?q=80&w=600&auto=format&fit=crop',
      desc: 'Perfectly paced 10-day luxury expedition'
    },
    {
      id: 'photos',
      title: 'gigabytes of photos',
      image: 'https://images.unsplash.com/photo-1551009175-15bdf9dcb580?q=80&w=600&auto=format&fit=crop',
      desc: 'Unforgettable Big Five sightings & epic sunsets'
    },
    {
      id: 'ramen',
      title: 'swahili feast',
      image: 'https://images.unsplash.com/photo-1504674900247-0877df9cc836?q=80&w=600&auto=format&fit=crop',
      desc: 'Fresh coastal seafood & authentic bush dinners'
    },
    {
      id: 'vibe',
      title: 'enjoy the vibe',
      image: 'https://images.unsplash.com/photo-1540555700478-4be289fbecef?q=80&w=600&auto=format&fit=crop',
      desc: 'Private 4x4 land cruisers & luxury tented lodges'
    }
  ];

  return (
    <div className="relative min-h-screen bg-[#0D0C0A] text-white flex flex-col justify-between overflow-hidden select-none pt-20 sm:pt-24">
      {/* Background Hero Image with Warm Sunset / Golden Glow Effect */}
      <div className="absolute inset-0 z-0">
        <img
          src="https://images.unsplash.com/photo-1516426122078-c23e76319801?q=80&w=2000&auto=format&fit=crop"
          alt="Kenya Safari Golden Sunset"
          referrerPolicy="no-referrer"
          className="w-full h-full object-cover object-center scale-105 filter brightness-90 contrast-105"
        />
        {/* Soft Golden atmospheric gradient overlay */}
        <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/30 to-[#0D0C0A]" />
        <div className="absolute inset-0 bg-radial from-amber-500/10 via-transparent to-black/70 pointer-events-none" />
      </div>

      {/* Right Fixed Vertical Social Icons */}
      <div className="hidden lg:flex fixed right-6 top-32 z-30 flex-col items-center gap-4 text-stone-300">
        <a
          href="https://instagram.com"
          target="_blank"
          rel="noreferrer"
          className="p-2 rounded-full bg-black/40 hover:bg-[#F2C12E] hover:text-[#141310] border border-white/20 transition-all shadow-md"
          title="Instagram"
        >
          <Instagram className="w-4 h-4" />
        </a>
        <a
          href="https://facebook.com"
          target="_blank"
          rel="noreferrer"
          className="p-2 rounded-full bg-black/40 hover:bg-[#F2C12E] hover:text-[#141310] border border-white/20 transition-all shadow-md"
          title="Facebook"
        >
          <Facebook className="w-4 h-4" />
        </a>
        <a
          href="https://t.me"
          target="_blank"
          rel="noreferrer"
          className="p-2 rounded-full bg-black/40 hover:bg-[#F2C12E] hover:text-[#141310] border border-white/20 transition-all shadow-md"
          title="Telegram"
        >
          <Send className="w-4 h-4" />
        </a>
      </div>

      {/* Center Background Watermark Title */}
      <div className="relative z-10 my-auto text-center pointer-events-none select-none py-12">
        <h1 className="font-sans font-extrabold text-[18vw] leading-none tracking-widest uppercase text-white/25 drop-shadow-2xl">
          KENYA
        </h1>
      </div>

      {/* Hero Bottom Row Controls */}
      <div className="relative z-20 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 pb-12 pt-6">
        <div className="flex flex-col lg:flex-row items-end justify-between gap-6">
          {/* Bottom Left: 5 Horizontal Image Cards */}
          <div className="grid grid-cols-2 sm:grid-cols-5 gap-3 w-full lg:w-auto">
            {heroThumbnails.map((item) => (
              <div
                key={item.id}
                onClick={() => setActiveImageModal(item.id)}
                className="group relative h-36 w-full sm:w-28 rounded-lg overflow-hidden border border-white/20 shadow-2xl cursor-pointer hover:border-[#F2C12E] transition-all hover:scale-105 bg-black/50"
              >
                <img
                  src={item.image}
                  alt={item.title}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500 opacity-80 group-hover:opacity-100"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent" />
                <div className="absolute bottom-2 left-2 right-2 text-white">
                  <p className="text-[11px] font-sans font-medium leading-tight text-stone-100 group-hover:text-[#F2C12E]">
                    {item.title}
                  </p>
                </div>
              </div>
            ))}
          </div>

          {/* Bottom Right: Book Banner Overlay Button */}
          <div className="w-full lg:w-auto shrink-0">
            <button
              onClick={() => openEnquiryModal()}
              className="w-full sm:w-auto px-12 py-3 rounded-full bg-white/90 hover:bg-[#F2C12E] text-[#141310] font-sans font-semibold text-sm tracking-wider shadow-2xl backdrop-blur-md transition-all flex items-center justify-center gap-2 group cursor-pointer"
            >
              <span>Book</span>
            </button>
          </div>
        </div>
      </div>

      {/* Image Modal Lightbox for Thumbnails */}
      {activeImageModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-md p-4">
          <div className="bg-[#141310] border border-[#D4AF37]/40 max-w-lg w-full p-6 rounded-lg text-white space-y-4 relative shadow-2xl">
            <button
              onClick={() => setActiveImageModal(null)}
              className="absolute top-4 right-4 p-1.5 rounded-full bg-black/60 text-stone-300 hover:text-white border border-stone-600"
            >
              <X className="w-5 h-5" />
            </button>
            {(() => {
              const item = heroThumbnails.find((t) => t.id === activeImageModal);
              if (!item) return null;
              return (
                <>
                  <div className="aspect-16/10 rounded-md overflow-hidden border border-white/20">
                    <img
                      src={item.image}
                      alt={item.title}
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <h3 className="text-xl font-serif font-bold text-[#F2C12E] capitalize">
                    {item.title}
                  </h3>
                  <p className="text-stone-300 text-sm font-sans leading-relaxed">
                    {item.desc}
                  </p>
                  <button
                    onClick={() => {
                      setActiveImageModal(null);
                      openEnquiryModal();
                    }}
                    className="w-full py-3 bg-[#D4AF37] hover:bg-[#F2C12E] text-[#141310] font-bold text-xs uppercase tracking-widest rounded-xs"
                  >
                    Enquire About This Expedition
                  </button>
                </>
              );
            })()}
          </div>
        </div>
      )}
    </div>
  );
};
