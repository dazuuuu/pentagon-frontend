import React from 'react';
import { Link } from 'react-router-dom';
import { Compass, ShieldCheck, Heart, Award, MapPin, Users, CheckCircle2, ArrowRight } from 'lucide-react';

export const AboutPage: React.FC = () => {
  const guideTeam = [
    {
      name: 'Joseph Ole Kaelo',
      role: 'Lead Maasai Naturalist & KPSGA Gold Guide',
      experience: '22 Years Tracking Big Cats in Maasai Mara',
      photo: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=400&auto=format&fit=crop'
    },
    {
      name: 'Amina Swaleh',
      role: 'Swahili Coastal Heritage & Culinary Director',
      experience: '15 Years Swahili Maritime & Food Historian',
      photo: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=400&auto=format&fit=crop'
    },
    {
      name: 'David Mwangi',
      role: 'Head of Operations & Mountain Trekking',
      experience: '18 Years Mount Kenya Alpine Trek Leader',
      photo: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?q=80&w=400&auto=format&fit=crop'
    }
  ];

  return (
    <div className="bg-[#FAF7F0] min-h-screen pt-24 sm:pt-28 pb-12 space-y-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto space-y-3">
          <span className="text-[#D4AF37] text-xs font-bold uppercase tracking-widest block">
            ABOUT PENTAGON QUEST SAFARIS
          </span>
          <h1 className="font-serif italic text-4xl sm:text-5xl font-bold text-[#141310] tracking-tight">
            Born in Nairobi, Inspired by Kenya’s Wild Heart
          </h1>
          <p className="text-stone-700 text-sm sm:text-base leading-relaxed font-sans">
            Pentagon Quest Safaris & Cultural Tours was founded with a single mission: to provide authentic, luxury, deeply respectful safari and cultural experiences that directly enrich local communities and preserve Kenya’s priceless wilderness for future generations.
          </p>
        </div>

        {/* Story Section */}
        <div className="bg-white rounded-xs p-8 sm:p-12 border border-[#D4AF37]/30 shadow-xs grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-6 space-y-4">
            <span className="text-xs font-bold uppercase tracking-widest text-[#D4AF37]">OUR HERITAGE</span>
            <h2 className="font-serif italic font-bold text-3xl text-[#141310]">
              More Than a Tour Company — A Bridge to Authentic Kenya
            </h2>
            <p className="text-stone-600 text-sm leading-relaxed font-sans">
              Unlike international aggregators, our entire team was born and raised in Kenya. We know every bend of the Mara River, the exact months when flamingos paint Lake Nakuru pink, and the hidden spice markets of Mombasa Old Town.
            </p>
            <p className="text-stone-600 text-sm leading-relaxed font-sans">
              We operate our own custom 4x4 land cruisers and employ certified native driver-guides who treat every safari guest like family.
            </p>

            <div className="pt-2 grid grid-cols-2 gap-4 text-xs font-bold uppercase tracking-wider text-[#141310]">
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-[#D4AF37]" />
                <span>100% Native-Owned & Operated</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-[#D4AF37]" />
                <span>KATO & KPSGA Licensed Member</span>
              </div>
            </div>
          </div>

          <div className="lg:col-span-6 aspect-4/3 rounded-xs overflow-hidden shadow-lg border border-[#D4AF37]/30">
            <img
              src="https://images.unsplash.com/photo-1516426122078-c23e76319801?q=80&w=1000&auto=format&fit=crop"
              alt="Maasai Mara Lion Safari"
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover"
            />
          </div>
        </div>

        {/* Conservation & Community Pillar */}
        <div className="bg-[#141310] text-white rounded-xs p-8 sm:p-12 border border-[#D4AF37]/40 space-y-6">
          <div className="max-w-2xl space-y-2">
            <span className="text-[#F2C12E] text-xs font-bold uppercase tracking-widest block">
              ETHICAL TOURISM COMMITMENT
            </span>
            <h2 className="font-serif italic text-3xl font-bold">
              Direct Community Impact & Wildlife Conservation
            </h2>
            <p className="text-stone-300 text-xs sm:text-sm leading-relaxed font-sans">
              We believe tourism must be a force for good. Every safari booked with Pentagon Quest contributes directly to:
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-xs text-stone-200">
            <div className="bg-[#242018] p-6 rounded-xs border border-[#D4AF37]/30 space-y-2">
              <Heart className="w-6 h-6 text-[#F2C12E]" />
              <h4 className="font-bold text-[#F2C12E] text-sm font-serif">Maasai Conservancy Leases</h4>
              <p className="font-sans text-stone-300">Paying direct monthly conservation leases to Maasai landowner families protecting wildlife corridors around the Mara Reserve.</p>
            </div>
            <div className="bg-[#242018] p-6 rounded-xs border border-[#D4AF37]/30 space-y-2">
              <Award className="w-6 h-6 text-[#F2C12E]" />
              <h4 className="font-bold text-[#F2C12E] text-sm font-serif">Girls’ Secondary Schooling</h4>
              <p className="font-sans text-stone-300">Funding full high school scholarships for young women in rural Mara and Diani coastal communities.</p>
            </div>
            <div className="bg-[#242018] p-6 rounded-xs border border-[#D4AF37]/30 space-y-2">
              <ShieldCheck className="w-6 h-6 text-[#F2C12E]" />
              <h4 className="font-bold text-[#F2C12E] text-sm font-serif">Kisite Marine Reef Protection</h4>
              <p className="font-sans text-stone-300">Partnering with local Swahili fishermen to restore damaged coral reefs and protect wild sea turtle nesting sites.</p>
            </div>
          </div>
        </div>

        {/* Guide Team Section */}
        <div className="space-y-8">
          <div className="text-center max-w-2xl mx-auto space-y-2">
            <span className="text-[#D4AF37] text-xs font-bold uppercase tracking-widest block">
              OUR NATURALIST GUIDES
            </span>
            <h2 className="font-serif italic text-3xl font-bold text-[#141310]">
              Meet Your Native Kenya Safari Leaders
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {guideTeam.map((guide, idx) => (
              <div key={idx} className="bg-white rounded-xs overflow-hidden border border-[#D4AF37]/30 shadow-2xs space-y-4 p-6 text-center">
                <img
                  src={guide.photo}
                  alt={guide.name}
                  referrerPolicy="no-referrer"
                  className="w-24 h-24 rounded-full object-cover mx-auto border-2 border-[#D4AF37] shadow-sm"
                />
                <div>
                  <h3 className="font-serif font-bold text-lg text-[#141310]">{guide.name}</h3>
                  <span className="text-xs text-[#B3780D] font-bold uppercase tracking-wider block mt-0.5">{guide.role}</span>
                  <span className="text-[11px] text-stone-500 block mt-1 font-sans">{guide.experience}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
