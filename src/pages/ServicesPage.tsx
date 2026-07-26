import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Compass, Waves, Utensils, Mountain, Sparkles, Car, CheckCircle2, ArrowRight, ShieldCheck, Phone, Mail } from 'lucide-react';
import { servicesData } from '../data/services';

export const ServicesPage: React.FC = () => {
  const navigate = useNavigate();

  const iconMap: Record<string, any> = {
    Compass,
    Waves,
    Utensils,
    Mountain,
    Sparkles,
    Car
  };

  const planningSteps = [
    {
      step: '01',
      title: 'Initial Travel Consultation',
      desc: 'Share your preferred travel dates, wishlist species, budget, and group dynamics with our Nairobi safari architects.'
    },
    {
      step: '02',
      title: 'Tailor-Made Proposal',
      desc: 'We craft a custom day-by-day itinerary matching your pace, complete with handpicked luxury tented camps and lodges.'
    },
    {
      step: '03',
      title: 'Lodge & Logistics Reservation',
      desc: 'We secure park permits, conservancy entry passes, SGR train tickets, and private 4x4 land cruisers.'
    },
    {
      step: '04',
      title: '24/7 On-Ground Concierge',
      desc: 'From your airport arrival meet-and-greet to your final departure, our team coordinates every single detail.'
    }
  ];

  return (
    <div className="bg-[#FAF7F0] min-h-screen pt-24 sm:pt-28 pb-12 space-y-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        {/* Page Header */}
        <div className="text-center max-w-3xl mx-auto space-y-3">
          <span className="text-[#D4AF37] text-xs font-bold uppercase tracking-widest block">
            OUR EXPERTISE & LOGISTICS
          </span>
          <h1 className="font-serif italic text-4xl sm:text-5xl font-bold text-[#141310] tracking-tight">
            Comprehensive Kenya Safari & Travel Services
          </h1>
          <p className="text-stone-700 text-sm sm:text-base leading-relaxed font-sans">
            From private 4x4 game drives in the Maasai Mara to Diani Beach dhow charters and VIP airport transfers, Pentagon Quest manages every detail of your African journey.
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {servicesData.map((svc) => {
            const IconComponent = iconMap[svc.iconName] || Compass;
            return (
              <div
                key={svc.id}
                className="bg-white rounded-xs p-8 border border-[#D4AF37]/30 shadow-xs hover:shadow-md hover:border-[#D4AF37] transition-all space-y-5 flex flex-col justify-between"
              >
                <div className="space-y-4">
                  <div className="w-12 h-12 rounded-xs bg-[#141310] text-[#F2C12E] border border-[#D4AF37]/40 flex items-center justify-center">
                    <IconComponent className="w-6 h-6 text-[#F2C12E]" />
                  </div>
                  <h3 className="font-serif font-bold text-2xl text-[#141310]">
                    {svc.title}
                  </h3>
                  <p className="text-stone-600 text-xs sm:text-sm leading-relaxed font-sans">
                    {svc.fullDesc}
                  </p>

                  <div className="pt-3 border-t border-[#E8E2D5] space-y-2">
                    {svc.features.map((feat, idx) => (
                      <div key={idx} className="flex items-start gap-2 text-xs text-stone-700 font-sans">
                        <CheckCircle2 className="w-3.5 h-3.5 text-[#D4AF37] shrink-0 mt-0.5" />
                        <span>{feat}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="pt-4 border-t border-[#E8E2D5]">
                  <button
                    onClick={() => navigate('/contact')}
                    className="w-full py-3 rounded-xs bg-[#141310] hover:bg-[#D4AF37] hover:text-[#141310] text-[#FAF7F0] text-xs font-bold uppercase tracking-widest flex items-center justify-center gap-1.5 transition-colors border border-[#D4AF37]/40"
                  >
                    <span>Request Custom Quote</span>
                    <ArrowRight className="w-3.5 h-3.5 text-[#F2C12E]" />
                  </button>
                </div>
              </div>
            );
          })}
        </div>

        {/* Vehicle Fleet Spotlight */}
        <div className="bg-[#141310] text-white rounded-xs p-8 sm:p-12 shadow-xl border border-[#D4AF37]/40 space-y-8">
          <div className="max-w-2xl space-y-2">
            <span className="text-[#F2C12E] text-xs font-bold uppercase tracking-widest block">
              SAFARI FLEET SPECIFICATIONS
            </span>
            <h2 className="font-serif italic text-3xl font-bold">
              Custom 4x4 Pop-Up Toyota Land Cruisers
            </h2>
            <p className="text-stone-300 text-xs sm:text-sm leading-relaxed font-sans">
              Every game drive is operated in our private, regularly serviced 4x4 Land Cruisers specially modified for optimal wildlife viewing and photography.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-xs text-stone-200">
            <div className="bg-[#242018] p-5 rounded-xs border border-[#D4AF37]/30 space-y-2">
              <h4 className="font-serif font-bold text-[#F2C12E] text-sm">360° Pop-Up Roof</h4>
              <p className="font-sans text-stone-300">Guarantees unobstructed photography angles and high vantage points for spotting hidden big cats in tall savannah grass.</p>
            </div>
            <div className="bg-[#242018] p-5 rounded-xs border border-[#D4AF37]/30 space-y-2">
              <h4 className="font-serif font-bold text-[#F2C12E] text-sm">Onboard Amenities</h4>
              <p className="font-sans text-stone-300">Equipped with charging outlets for cameras/phones, electric cooler boxes with chilled water, binoculars, and field guide books.</p>
            </div>
            <div className="bg-[#242018] p-5 rounded-xs border border-[#D4AF37]/30 space-y-2">
              <h4 className="font-serif font-bold text-[#F2C12E] text-sm">Safety & Comfort</h4>
              <p className="font-sans text-stone-300">Heavy-duty suspension, long-range fuel tanks, high-frequency radio for guide communications, and emergency first-aid kits.</p>
            </div>
          </div>
        </div>

        {/* 4-Step Bespoke Planning Process */}
        <div className="space-y-8">
          <div className="text-center max-w-2xl mx-auto space-y-2">
            <span className="text-[#D4AF37] text-xs font-bold uppercase tracking-widest block">
              HOW WE WORK
            </span>
            <h2 className="font-serif italic text-3xl font-bold text-[#141310]">
              Our 4-Step Tailor-Made Safari Process
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {planningSteps.map((s) => (
              <div key={s.step} className="bg-white p-6 rounded-xs border border-[#D4AF37]/30 shadow-2xs space-y-3">
                <span className="font-serif italic font-bold text-3xl text-[#D4AF37] block">
                  {s.step}
                </span>
                <h3 className="font-serif font-bold text-base text-[#141310]">
                  {s.title}
                </h3>
                <p className="text-stone-600 text-xs leading-relaxed font-sans">
                  {s.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
