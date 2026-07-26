import React from 'react';
import { ShieldCheck, HeartHandshake, Car, Clock, Award, Leaf } from 'lucide-react';

export const WhyChooseUs: React.FC = () => {
  const pillars = [
    {
      icon: ShieldCheck,
      title: 'KPSGA Silver & Gold Guides',
      description: 'Our native Kenyan naturalists possess decades of animal tracking mastery, botanical knowledge, and local conservation passion.'
    },
    {
      icon: HeartHandshake,
      title: 'Ethical Community Impact',
      description: 'Every booking directly supports Maasai conservancies, local girls’ education initiatives, and coastal coral reef restoration.'
    },
    {
      icon: Car,
      title: 'Custom 4x4 Safari Fleet',
      description: 'Private 4x4 Land Cruisers equipped with pop-up roofs for 360° photography, electrical charging outlets, and chilled beverages.'
    },
    {
      icon: Clock,
      title: '24/7 Dedicated Concierge',
      description: 'From your first enquiry to your international flight departure, our Nairobi operations team provides seamless round-the-clock care.'
    }
  ];

  return (
    <section className="py-16 sm:py-24 bg-[#FAF7F0] border-b border-[#D4AF37]/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Intro / Positioning Strip */}
        <div className="max-w-3xl mx-auto text-center space-y-4 mb-16">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 bg-[#141310] text-[#FAF7F0] text-[10px] uppercase font-bold tracking-widest rounded-xs border border-[#D4AF37]/40">
            <Leaf className="w-3.5 h-3.5 text-[#F2C12E]" />
            <span>Why Travel With Pentagon Quest</span>
          </div>
          <h2 className="font-serif italic text-3xl sm:text-4xl lg:text-5xl font-bold text-[#141310] tracking-tight">
            Authentic African Safaris Crafted by People Who Call Kenya Home
          </h2>
          <p className="text-stone-700 text-base sm:text-lg leading-relaxed font-sans">
            Pentagon Quest Safaris & Cultural Tours is a premier Kenyan-owned tour operator based in Nairobi and Diani.
            We connect curious international travelers with the raw majesty of the savannah, the tranquil beauty of the Swahili coast, and the rich heritage of Kenya’s vibrant communities.
          </p>
        </div>

        {/* 4 Feature Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {pillars.map((pillar, idx) => {
            const Icon = pillar.icon;
            return (
              <div
                key={idx}
                className="bg-white p-8 border border-[#D4AF37]/30 shadow-2xs hover:shadow-md hover:border-[#D4AF37] transition-all duration-300 flex flex-col items-start group rounded-xs"
              >
                <div className="w-12 h-12 bg-[#141310] text-[#F2C12E] border border-[#D4AF37]/40 flex items-center justify-center group-hover:bg-[#D4AF37] group-hover:text-[#141310] transition-colors mb-6 rounded-xs shadow-xs">
                  <Icon className="w-6 h-6" />
                </div>
                <h3 className="font-serif font-bold text-xl text-[#141310] mb-3 group-hover:text-[#B3780D] transition-colors">
                  {pillar.title}
                </h3>
                <p className="text-stone-600 text-xs leading-relaxed font-sans">
                  {pillar.description}
                </p>
              </div>
            );
          })}
        </div>

        {/* Quick Trust Badges Banner */}
        <div className="mt-16 pt-10 border-t border-[#D4AF37]/30 grid grid-cols-2 md:grid-cols-4 gap-6 text-center text-xs text-[#141310] font-bold uppercase tracking-widest">
          <div className="flex items-center justify-center gap-2">
            <Award className="w-4 h-4 text-[#D4AF37]" />
            <span>Licensed KATO Member</span>
          </div>
          <div className="flex items-center justify-center gap-2">
            <ShieldCheck className="w-4 h-4 text-[#D4AF37]" />
            <span>Fully Insured 4x4 Fleet</span>
          </div>
          <div className="flex items-center justify-center gap-2">
            <Clock className="w-4 h-4 text-[#D4AF37]" />
            <span>Zero Booking Hidden Fees</span>
          </div>
          <div className="flex items-center justify-center gap-2">
            <HeartHandshake className="w-4 h-4 text-[#D4AF37]" />
            <span>100% Native-Owned</span>
          </div>
        </div>
      </div>
    </section>
  );
};
