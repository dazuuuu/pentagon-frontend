import React, { useState } from 'react';
import { Star, ChevronLeft, ChevronRight, Quote } from 'lucide-react';
import { testimonialsData } from '../data/testimonials';

export const TestimonialsSection: React.FC = () => {
  const [currentIndex, setCurrentIndex] = useState(0);

  const handleNext = () => {
    setCurrentIndex((prev) => (prev + 1) % testimonialsData.length);
  };

  const handlePrev = () => {
    setCurrentIndex((prev) => (prev - 1 + testimonialsData.length) % testimonialsData.length);
  };

  return (
    <section className="py-16 sm:py-24 bg-[#141310] text-[#FAF7F0] relative overflow-hidden border-b border-[#D4AF37]/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="flex flex-col md:flex-row items-end justify-between mb-12 gap-6">
          <div>
            <span className="text-[#F2C12E] text-[10px] font-bold uppercase tracking-widest block mb-2">
              REAL TRAVELER REVIEWS
            </span>
            <h2 className="font-serif italic text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-[#FAF7F0]">
              Unforgettable Memories Shared by Our Guests
            </h2>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={handlePrev}
              className="p-3 bg-[#242018] hover:bg-[#D4AF37] hover:text-[#141310] text-[#FAF7F0] border border-[#D4AF37]/40 transition-colors rounded-xs"
              aria-label="Previous testimonial"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            <button
              onClick={handleNext}
              className="p-3 bg-[#242018] hover:bg-[#D4AF37] hover:text-[#141310] text-[#FAF7F0] border border-[#D4AF37]/40 transition-colors rounded-xs"
              aria-label="Next testimonial"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Active Testimonial Card */}
        <div className="bg-[#1C1A16] border border-[#D4AF37]/40 p-8 sm:p-12 relative rounded-xs">
          <Quote className="w-16 h-16 text-[#D4AF37]/20 absolute top-6 right-8 pointer-events-none" />

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            {/* Author Avatar & Metadata */}
            <div className="lg:col-span-4 flex flex-col items-center lg:items-start text-center lg:text-left space-y-3">
              <img
                src={testimonialsData[currentIndex].avatar}
                alt={testimonialsData[currentIndex].author}
                referrerPolicy="no-referrer"
                className="w-20 h-20 rounded-xs object-cover border-2 border-[#D4AF37] shadow-md"
              />
              <div>
                <h3 className="font-serif font-bold text-xl text-white">
                  {testimonialsData[currentIndex].author}
                </h3>
                <p className="text-[#F2C12E] text-xs font-bold uppercase tracking-wider flex items-center justify-center lg:justify-start gap-1.5 mt-0.5">
                  <span>{testimonialsData[currentIndex].flagEmoji}</span>
                  <span>{testimonialsData[currentIndex].country}</span>
                </p>
                <span className="text-[10px] text-stone-400 block mt-1 uppercase font-semibold tracking-wider">
                  {testimonialsData[currentIndex].date}
                </span>
              </div>

              {/* Tour Taken Tag */}
              <div className="mt-2 inline-block px-3 py-1 bg-[#141310] border border-[#D4AF37]/40 text-[#F2C12E] text-[10px] font-bold uppercase tracking-widest rounded-xs">
                {testimonialsData[currentIndex].tourName}
              </div>
            </div>

            {/* Quote & Rating */}
            <div className="lg:col-span-8 space-y-4">
              <div className="flex items-center gap-1 text-[#F2C12E]">
                {[...Array(testimonialsData[currentIndex].rating)].map((_, i) => (
                  <Star key={i} className="w-5 h-5 fill-[#F2C12E] text-[#F2C12E]" />
                ))}
              </div>

              <p className="text-[#FAF7F0] text-lg sm:text-2xl font-serif italic leading-relaxed">
                "{testimonialsData[currentIndex].quote}"
              </p>
            </div>
          </div>
        </div>

        {/* Dots Pagination */}
        <div className="flex items-center justify-center gap-2 mt-8">
          {testimonialsData.map((_, idx) => (
            <button
              key={idx}
              onClick={() => setCurrentIndex(idx)}
              className={`h-2 transition-all rounded-xs ${
                currentIndex === idx ? 'w-8 bg-[#D4AF37]' : 'w-2 bg-[#383226]'
              }`}
              aria-label={`Go to slide ${idx + 1}`}
            />
          ))}
        </div>
      </div>
    </section>
  );
};
