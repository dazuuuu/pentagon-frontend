import React, { useState } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { Clock, MapPin, Users, CheckCircle2, XCircle, ArrowLeft, Calendar, ShieldCheck, ChevronDown, ChevronUp, Share2, Sparkles, Send } from 'lucide-react';
import { toursData } from '../data/tours';
import { useEnquiry } from '../context/EnquiryContext';

export const TourDetailPage: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { setSelectedTourForEnquiry } = useEnquiry();

  const tour = toursData.find((t) => t.id === id);

  const [activeImageIndex, setActiveImageIndex] = useState(0);
  const [openDay, setOpenDay] = useState<number | null>(1);

  if (!tour) {
    return (
      <div className="min-h-[70vh] flex flex-col items-center justify-center bg-[#FAF7F0] p-8 text-center space-y-4">
        <h2 className="font-serif italic font-bold text-3xl text-[#141310]">Tour Itinerary Not Found</h2>
        <p className="text-stone-600 text-sm max-w-md font-sans">
          The safari or tour package you are looking for may have been updated or moved.
        </p>
        <Link
          to="/travels"
          className="px-6 py-2.5 rounded-xs bg-[#141310] text-[#F2C12E] border border-[#D4AF37] text-xs font-bold uppercase tracking-widest hover:bg-[#D4AF37] hover:text-[#141310] transition-colors"
        >
          Back To All Safaris
        </Link>
      </div>
    );
  }

  const handleEnquireClick = () => {
    setSelectedTourForEnquiry(tour.id);
    navigate(`/contact?tour=${tour.id}`);
  };

  return (
    <div className="bg-[#FAF7F0] min-h-screen pb-20">
      {/* Top Breadcrumbs */}
      <div className="bg-[#141310] text-stone-300 pt-24 pb-3 border-b border-[#D4AF37]/30 text-xs font-sans">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center gap-2">
          <Link to="/" className="hover:text-[#F2C12E]">Home</Link>
          <span>/</span>
          <Link to="/travels" className="hover:text-[#F2C12E]">Tours & Safaris</Link>
          <span>/</span>
          <span className="text-[#F2C12E] font-medium truncate">{tour.title}</span>
        </div>
      </div>

      {/* Hero Gallery Banner */}
      <div className="bg-[#141310] text-white relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-6">
          <Link
            to="/travels"
            className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-stone-300 hover:text-[#F2C12E] transition-colors"
          >
            <ArrowLeft className="w-4 h-4 text-[#F2C12E]" />
            <span>Back to All Safaris</span>
          </Link>

          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <div className="space-y-2 max-w-3xl">
              <div className="flex flex-wrap items-center gap-2">
                <span className="px-3 py-1 rounded-xs bg-[#D4AF37] text-[#141310] text-xs font-bold uppercase tracking-wider">
                  {tour.experienceType}
                </span>
                <span className="px-3 py-1 rounded-xs bg-[#242018] text-[#F2C12E] text-xs font-semibold flex items-center gap-1 border border-[#D4AF37]/40">
                  <MapPin className="w-3 h-3 text-[#F2C12E]" />
                  <span>{tour.region}</span>
                </span>
              </div>
              <h1 className="font-serif italic text-3xl sm:text-5xl font-bold tracking-tight text-white leading-tight">
                {tour.title}
              </h1>
              <p className="text-stone-300 text-sm sm:text-base italic font-serif">
                {tour.tagline}
              </p>
            </div>

            {/* Price Card CTA */}
            <div className="bg-[#1C1A16] border border-[#D4AF37]/40 p-6 rounded-xs shrink-0 flex flex-col items-start lg:items-end space-y-2 shadow-xl">
              <span className="text-xs text-stone-400 uppercase tracking-widest font-bold">Package Price</span>
              <span className="font-serif font-bold text-3xl text-[#F2C12E]">{tour.price}</span>
              <button
                onClick={handleEnquireClick}
                className="w-full px-6 py-3 rounded-xs bg-[#141310] hover:bg-[#D4AF37] hover:text-[#141310] text-[#FAF7F0] font-bold text-xs uppercase tracking-widest transition-all border border-[#D4AF37]/60 flex items-center justify-center gap-2"
              >
                <Send className="w-4 h-4 text-[#F2C12E]" />
                <span>Enquire About This Tour</span>
              </button>
            </div>
          </div>

          {/* Image Gallery Showcase */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 pt-4">
            <div className="lg:col-span-8 aspect-16/10 rounded-xs overflow-hidden bg-stone-950 border border-[#D4AF37]/30 relative">
              <img
                src={tour.images[activeImageIndex] || tour.images[0]}
                alt={tour.title}
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover transition-all duration-300"
              />
            </div>
            <div className="lg:col-span-4 grid grid-cols-2 lg:grid-cols-1 gap-3">
              {tour.images.map((img, idx) => (
                <button
                  key={idx}
                  onClick={() => setActiveImageIndex(idx)}
                  className={`relative aspect-16/10 rounded-xs overflow-hidden border-2 transition-all ${
                    activeImageIndex === idx ? 'border-[#D4AF37] opacity-100' : 'border-transparent opacity-70 hover:opacity-100'
                  }`}
                >
                  <img
                    src={img}
                    alt={`${tour.title} preview ${idx + 1}`}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover"
                  />
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Key Facts Ribbon */}
      <div className="bg-white border-b border-[#E8E2D5] py-6">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-2 md:grid-cols-4 gap-6 text-stone-800 text-xs font-sans">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xs bg-[#141310] border border-[#D4AF37]/40 flex items-center justify-center text-[#F2C12E]">
              <Clock className="w-5 h-5" />
            </div>
            <div>
              <span className="text-stone-500 block font-bold uppercase text-[10px] tracking-wider">Duration</span>
              <span className="font-serif font-bold text-sm text-[#141310]">{tour.duration}</span>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xs bg-[#141310] border border-[#D4AF37]/40 flex items-center justify-center text-[#F2C12E]">
              <Users className="w-5 h-5" />
            </div>
            <div>
              <span className="text-stone-500 block font-bold uppercase text-[10px] tracking-wider">Group Format</span>
              <span className="font-serif font-bold text-sm text-[#141310]">{tour.groupSize}</span>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xs bg-[#141310] border border-[#D4AF37]/40 flex items-center justify-center text-[#F2C12E]">
              <ShieldCheck className="w-5 h-5" />
            </div>
            <div>
              <span className="text-stone-500 block font-bold uppercase text-[10px] tracking-wider">Difficulty Rating</span>
              <span className="font-serif font-bold text-sm text-[#141310]">{tour.physicalRating}</span>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xs bg-[#141310] border border-[#D4AF37]/40 flex items-center justify-center text-[#F2C12E]">
              <Calendar className="w-5 h-5" />
            </div>
            <div>
              <span className="text-stone-500 block font-bold uppercase text-[10px] tracking-wider">Best Season</span>
              <span className="font-serif font-bold text-xs text-[#141310]">{tour.bestTimeToVisit}</span>
            </div>
          </div>
        </div>
      </div>

      {/* Main Body Layout */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 grid grid-cols-1 lg:grid-cols-12 gap-12">
        {/* Left Detailed Content */}
        <div className="lg:col-span-8 space-y-10">
          {/* Overview */}
          <div className="bg-white p-8 rounded-xs border border-[#D4AF37]/30 shadow-2xs space-y-4">
            <h2 className="font-serif italic font-bold text-2xl text-[#141310]">Tour Overview</h2>
            <p className="text-stone-700 text-sm sm:text-base leading-relaxed font-sans">
              {tour.overview}
            </p>

            <div className="pt-4 border-t border-[#E8E2D5]">
              <h3 className="font-serif font-bold text-base text-[#141310] mb-3">Key Expedition Highlights</h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs text-stone-700 font-sans">
                {tour.highlights.map((hl, idx) => (
                  <div key={idx} className="flex items-start gap-2 bg-[#FAF7F0] p-3 rounded-xs border border-[#D4AF37]/20">
                    <CheckCircle2 className="w-4 h-4 text-[#D4AF37] shrink-0 mt-0.5" />
                    <span>{hl}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Day-by-Day Itinerary Accordion */}
          <div className="bg-white p-8 rounded-xs border border-[#D4AF37]/30 shadow-2xs space-y-6">
            <h2 className="font-serif italic font-bold text-2xl text-[#141310]">
              Detailed Day-by-Day Itinerary
            </h2>

            <div className="space-y-4">
              {tour.itinerary.map((dayItem) => {
                const isOpen = openDay === dayItem.day;
                return (
                  <div
                    key={dayItem.day}
                    className="border border-[#D4AF37]/30 rounded-xs overflow-hidden transition-all"
                  >
                    <button
                      onClick={() => setOpenDay(isOpen ? null : dayItem.day)}
                      className="w-full p-5 text-left bg-[#FAF7F0] hover:bg-[#F2EBDC] flex items-center justify-between gap-4 font-serif font-bold text-base text-[#141310]"
                    >
                      <div className="flex items-center gap-3">
                        <span className="w-8 h-8 rounded-xs bg-[#141310] text-[#F2C12E] text-xs font-bold flex items-center justify-center shrink-0 border border-[#D4AF37]/30">
                          D{dayItem.day}
                        </span>
                        <span>{dayItem.title}</span>
                      </div>
                      {isOpen ? <ChevronUp className="w-5 h-5 text-stone-400" /> : <ChevronDown className="w-5 h-5 text-stone-400" />}
                    </button>

                    {isOpen && (
                      <div className="p-5 text-xs text-stone-700 space-y-3 bg-white border-t border-[#E8E2D5] font-sans">
                        <p className="leading-relaxed text-sm">{dayItem.description}</p>
                        <div className="pt-2 flex flex-wrap gap-4 text-xs font-semibold text-stone-600 bg-[#FAF7F0] p-3 rounded-xs border border-[#D4AF37]/20">
                          <span><strong>Meals Included:</strong> {dayItem.meals}</span>
                          <span>•</span>
                          <span><strong>Overnight Stay:</strong> {dayItem.stay}</span>
                        </div>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>

          {/* Inclusions & Exclusions */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Inclusions */}
            <div className="bg-[#141310] text-white p-6 rounded-xs border border-[#D4AF37]/40 space-y-3">
              <h3 className="font-serif font-bold text-lg text-[#F2C12E] flex items-center gap-2">
                <CheckCircle2 className="w-5 h-5 text-[#F2C12E]" />
                <span>What's Included</span>
              </h3>
              <ul className="space-y-2 text-xs text-stone-300 font-sans">
                {tour.inclusions.map((inc, idx) => (
                  <li key={idx} className="flex items-start gap-2">
                    <span className="text-[#F2C12E] font-bold">•</span>
                    <span>{inc}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Exclusions */}
            <div className="bg-white p-6 rounded-xs border border-[#D4AF37]/30 space-y-3">
              <h3 className="font-serif font-bold text-lg text-rose-800 flex items-center gap-2">
                <XCircle className="w-5 h-5 text-rose-600" />
                <span>What's Excluded</span>
              </h3>
              <ul className="space-y-2 text-xs text-stone-600 font-sans">
                {tour.exclusions.map((exc, idx) => (
                  <li key={idx} className="flex items-start gap-2">
                    <span className="text-rose-500 font-bold">•</span>
                    <span>{exc}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        {/* Right Sticky Enquiry Sidebar */}
        <div className="lg:col-span-4 space-y-6">
          <div className="bg-white p-6 rounded-xs border border-[#D4AF37]/30 shadow-lg sticky top-24 space-y-6">
            <div>
              <span className="text-xs text-stone-500 uppercase font-bold tracking-wider block font-sans">Total Package Starting From</span>
              <span className="font-serif font-bold text-3xl text-[#141310]">{tour.price}</span>
              <span className="text-xs text-stone-500 block mt-0.5 font-sans">Per person sharing in luxury 4x4 cruiser</span>
            </div>

            <div className="space-y-3 pt-4 border-t border-[#E8E2D5]">
              <button
                onClick={handleEnquireClick}
                className="w-full py-4 rounded-xs bg-[#141310] hover:bg-[#D4AF37] hover:text-[#141310] text-[#FAF7F0] font-bold text-xs uppercase tracking-widest shadow-md transition-all flex items-center justify-center gap-2 border border-[#D4AF37]/40"
              >
                <Send className="w-4 h-4 text-[#F2C12E]" />
                <span>Enquire For Available Dates</span>
              </button>

              <p className="text-[11px] text-stone-500 text-center font-sans">
                Instant confirmation within 12 hours from our Nairobi tour manager. No upfront booking payment required for enquiries.
              </p>
            </div>

            <div className="p-4 rounded-xs bg-[#FAF7F0] border border-[#D4AF37]/30 text-xs space-y-2 text-stone-700 font-sans">
              <div className="flex items-center gap-2 font-bold text-[#141310] font-serif">
                <ShieldCheck className="w-4 h-4 text-[#D4AF37]" />
                <span>Guaranteed Departure & Safety</span>
              </div>
              <p className="text-[11px] leading-relaxed">
                Includes Flying Doctors emergency evacuation cover on game drives and private air-conditioned 4x4 land cruiser transport.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
