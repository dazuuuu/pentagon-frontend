import React from 'react';
import { X, Code, Video, Mail, Database, Image, ShieldCheck, Check } from 'lucide-react';
import { useEnquiry } from '../context/EnquiryContext';

export const DevConfigModal: React.FC = () => {
  const { showDevModal, setShowDevModal, heroConfig, updateHeroConfig } = useEnquiry();

  if (!showDevModal) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-xs overflow-y-auto">
      <div className="bg-[#FAF7F0] text-[#141310] border border-[#D4AF37]/40 max-w-3xl w-full p-6 sm:p-8 shadow-2xl max-h-[90vh] overflow-y-auto space-y-6 rounded-xs">
        {/* Header */}
        <div className="flex items-center justify-between border-b border-[#D4AF37]/30 pb-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-[#141310] text-[#F2C12E] flex items-center justify-center border border-[#D4AF37]/40 rounded-xs">
              <Code className="w-6 h-6 text-[#F2C12E]" />
            </div>
            <div>
              <h3 className="font-serif italic font-bold text-xl text-[#141310]">
                Site Setup, Architecture & README Guide
              </h3>
              <p className="text-xs text-stone-600 font-sans">
                Documentation for video sources, form integration, CMS upgrade path, and data structures.
              </p>
            </div>
          </div>
          <button
            onClick={() => setShowDevModal(false)}
            className="p-1.5 text-[#141310] hover:bg-[#D4AF37]/20 rounded-xs border border-[#D4AF37]/30 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Section 1: Hero Video Background Switcher */}
        <div className="bg-white p-5 border border-[#D4AF37]/30 space-y-3 rounded-xs shadow-2xs">
          <div className="flex items-center gap-2 text-[#141310] font-serif italic font-bold text-base">
            <Video className="w-5 h-5 text-[#D4AF37]" />
            <span>1. Hero Video Background Configuration</span>
          </div>
          <p className="text-xs text-stone-600 leading-relaxed font-sans">
            The hero component supports three video rendering modes configured via <code className="bg-[#FAF7F0] px-1 py-0.5 border border-[#D4AF37]/30 text-[#D4AF37] font-mono text-[11px]">heroConfig</code> in <code className="font-mono text-[11px]">src/data/tours.ts</code>:
          </p>
          <ul className="text-xs text-stone-600 space-y-1 pl-4 list-disc font-sans">
            <li><strong>Direct MP4 Stream:</strong> High performance direct video URL stream with fallback image.</li>
            <li><strong>Local File:</strong> Expects video file placed at <code className="bg-[#FAF7F0] px-1 font-mono text-[11px]">/public/videos/hero.mp4</code>.</li>
            <li><strong>YouTube / Vimeo Embed:</strong> Embeds background YouTube video loop without controls.</li>
          </ul>

          <div className="pt-2 border-t border-[#E8E2D5] flex flex-wrap items-center gap-3">
            <span className="text-xs font-bold uppercase tracking-wider text-[#141310]">Live Toggle Mode:</span>
            <div className="flex items-center gap-2">
              {(['direct', 'file', 'youtube'] as const).map((mode) => (
                <button
                  key={mode}
                  onClick={() => updateHeroConfig({ type: mode })}
                  className={`px-3 py-1.5 text-xs font-bold uppercase tracking-widest transition-colors rounded-xs ${
                    heroConfig.type === mode
                      ? 'bg-[#141310] text-[#F2C12E] border border-[#D4AF37] shadow-2xs'
                      : 'bg-[#FAF7F0] text-[#141310] border border-[#D4AF37]/30 hover:bg-[#D4AF37]/20'
                  }`}
                >
                  {mode === 'direct' ? 'Direct MP4' : mode === 'file' ? 'Local File' : 'YouTube'}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Section 2: Form Backend Integration (Formspree / EmailJS) */}
        <div className="bg-white p-5 border border-[#D4AF37]/30 space-y-3 rounded-xs shadow-2xs">
          <div className="flex items-center gap-2 text-[#141310] font-serif italic font-bold text-base">
            <Mail className="w-5 h-5 text-[#D4AF37]" />
            <span>2. Form Backend (Formspree / EmailJS / Custom Express)</span>
          </div>
          <p className="text-xs text-stone-600 leading-relaxed font-sans">
            All enquiry forms in <code className="font-mono text-[11px]">ContactPage.tsx</code> and <code className="font-mono text-[11px]">NewsletterStrip.tsx</code> write to reactive application state and store local submissions for testing.
          </p>
          <div className="bg-[#141310] text-[#FAF7F0] p-4 border border-[#D4AF37]/40 text-[11px] font-mono space-y-1 rounded-xs">
            <p className="text-[#F2C12E]">// To connect Formspree:</p>
            <p>1. Register form endpoint at formspree.io/f/YOUR_FORM_ID</p>
            <p>2. Set fetch endpoint in ContactPage.tsx to https://formspree.io/f/YOUR_FORM_ID</p>
            <p className="text-[#F2C12E] mt-2">// Or using custom Express backend endpoint:</p>
            <p>POST /api/enquiries with JSON payload &#123; name, email, phone, preferredTourId, travelDates, message &#125;</p>
          </div>
        </div>

        {/* Section 3: Data Architecture & Headless CMS Upgrade Path */}
        <div className="bg-white p-5 border border-[#D4AF37]/30 space-y-3 rounded-xs shadow-2xs">
          <div className="flex items-center gap-2 text-[#141310] font-serif italic font-bold text-base">
            <Database className="w-5 h-5 text-[#D4AF37]" />
            <span>3. Data Structure & CMS Upgrade Path</span>
          </div>
          <p className="text-xs text-stone-600 leading-relaxed font-sans">
            All tours, services, and testimonials live in clean structured TypeScript files under <code className="font-mono text-[11px]">src/data/</code> (<code className="font-mono text-[11px]">tours.ts</code>, <code className="font-mono text-[11px]">services.ts</code>, <code className="font-mono text-[11px]">testimonials.ts</code>).
          </p>
          <div className="text-xs text-[#141310] space-y-1 font-sans">
            <p><strong>Sanity / Contentful Upgrade:</strong> Replace the static array imports with a Sanity client query:</p>
            <code className="block bg-[#FAF7F0] p-2 border border-[#D4AF37]/30 text-[11px] font-mono text-[#141310] rounded-xs">
              const tours = await sanityClient.fetch('*[_type == "tour"]');
            </code>
          </div>
        </div>

        {/* Section 4: Photography Guidelines */}
        <div className="bg-white p-5 border border-[#D4AF37]/30 space-y-2 rounded-xs shadow-2xs">
          <div className="flex items-center gap-2 text-[#141310] font-serif italic font-bold text-base">
            <Image className="w-5 h-5 text-[#D4AF37]" />
            <span>4. Real Photography & Image Guidelines</span>
          </div>
          <p className="text-xs text-stone-600 leading-relaxed font-sans">
            All photos are curated from high-resolution Unsplash licensed Kenya wildlife and landscape collections. All image elements strictly implement <code className="bg-[#FAF7F0] px-1 text-[#D4AF37] font-mono text-[11px] border border-[#D4AF37]/30">referrerPolicy="no-referrer"</code> to comply with platform standards.
          </p>
        </div>

        {/* Footer */}
        <div className="pt-4 border-t border-[#D4AF37]/30 flex justify-end">
          <button
            onClick={() => setShowDevModal(false)}
            className="px-6 py-3 bg-[#141310] hover:bg-[#D4AF37] hover:text-[#141310] text-[#FAF7F0] text-xs font-bold uppercase tracking-widest transition-colors rounded-xs shadow-xs border border-[#D4AF37]"
          >
            Got It, Back To App
          </button>
        </div>
      </div>
    </div>
  );
};
