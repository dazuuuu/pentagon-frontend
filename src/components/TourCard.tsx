import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Clock, MapPin, Users, CheckCircle2, ArrowRight } from 'lucide-react';
import { Tour } from '../types';

interface TourCardProps {
  tour: Tour;
}

export const TourCard: React.FC<TourCardProps> = ({ tour }) => {
  const navigate = useNavigate();

  return (
    <div className="bg-white border border-[#D4AF37]/30 overflow-hidden shadow-2xs hover:shadow-md hover:border-[#D4AF37] transition-all duration-300 flex flex-col group h-full rounded-xs">
      {/* Image Container */}
      <div className="relative aspect-16/10 overflow-hidden bg-[#141310]">
        <img
          src={tour.images[0]}
          alt={tour.title}
          referrerPolicy="no-referrer"
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />

        {/* Region Badge */}
        <div className="absolute top-3 left-3 bg-[#141310]/90 text-[#FAF7F0] text-[10px] font-bold uppercase tracking-widest px-2.5 py-1 rounded-xs flex items-center gap-1 border border-[#D4AF37]/40 backdrop-blur-xs">
          <MapPin className="w-3 h-3 text-[#F2C12E]" />
          <span>{tour.region}</span>
        </div>

        {/* Experience Type Badge */}
        <div className="absolute top-3 right-3 bg-[#D4AF37] text-[#141310] text-[10px] font-bold uppercase tracking-widest px-2.5 py-1 rounded-xs shadow-xs">
          {tour.experienceType}
        </div>

        {/* Price & Duration Overlay */}
        <div className="absolute bottom-3 left-3 right-3 flex items-end justify-between text-white">
          <div className="flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-widest text-[#FAF7F0] bg-[#141310]/90 backdrop-blur-xs px-2.5 py-1 rounded-xs border border-[#D4AF37]/30">
            <Clock className="w-3 h-3 text-[#F2C12E]" />
            <span>{tour.duration}</span>
          </div>
          <div className="text-right">
            <span className="text-[9px] text-stone-300 uppercase block font-bold tracking-widest">Starting From</span>
            <span className="text-lg font-bold text-[#F2C12E] font-serif italic">{tour.price}</span>
          </div>
        </div>
      </div>

      {/* Body Content */}
      <div className="p-6 flex-1 flex flex-col justify-between space-y-4">
        <div>
          <h3 className="font-serif font-bold text-xl text-[#141310] group-hover:text-[#B3780D] transition-colors leading-snug mb-2">
            <Link to={`/travels/${tour.id}`}>{tour.title}</Link>
          </h3>
          <p className="text-stone-600 text-xs line-clamp-2 leading-relaxed mb-4 font-sans">
            {tour.tagline}
          </p>

          {/* Key Highlights List */}
          <div className="space-y-1.5 pt-3 border-t border-[#E8E2D5]">
            {tour.highlights.slice(0, 3).map((hl, idx) => (
              <div key={idx} className="flex items-start gap-2 text-xs text-stone-700">
                <CheckCircle2 className="w-3.5 h-3.5 text-[#D4AF37] shrink-0 mt-0.5" />
                <span className="line-clamp-1">{hl}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Card Footer Actions */}
        <div className="pt-4 border-t border-[#E8E2D5] flex items-center justify-between gap-2">
          <Link
            to={`/travels/${tour.id}`}
            className="text-xs font-bold uppercase tracking-wider text-[#141310] hover:text-[#B3780D] transition-colors flex items-center gap-1 group/btn"
          >
            <span>Full Itinerary</span>
            <ArrowRight className="w-3.5 h-3.5 group-hover/btn:translate-x-1 transition-transform" />
          </Link>

          <button
            onClick={() => navigate(`/contact?tour=${tour.id}`)}
            className="px-4 py-2 bg-[#141310] hover:bg-[#D4AF37] hover:text-[#141310] text-white text-[10px] font-bold uppercase tracking-widest transition-colors rounded-xs shadow-2xs"
          >
            Enquire Now
          </button>
        </div>
      </div>
    </div>
  );
};
