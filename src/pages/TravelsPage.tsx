import React, { useState, useMemo, useEffect } from 'react';
import { useSearchParams, Link } from 'react-router-dom';
import { motion } from 'motion/react';
import { Search, SlidersHorizontal, MapPin, Clock, DollarSign, RotateCcw, HelpCircle, ChevronDown, ChevronUp } from 'lucide-react';
import { TourCard } from '../components/TourCard';
import { toursData } from '../data/tours';
import { faqData } from '../data/testimonials';
import { ExperienceType } from '../types';

export const TravelsPage: React.FC = () => {
  const [searchParams, setSearchParams] = useSearchParams();

  // URL state synchronization
  const initialRegion = searchParams.get('region') || '';
  const initialExperience = searchParams.get('experience') || '';

  const [selectedRegion, setSelectedRegion] = useState<string>(initialRegion);
  const [selectedExperience, setSelectedExperience] = useState<string>(initialExperience);
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [sortBy, setSortBy] = useState<'recommended' | 'price-low' | 'price-high' | 'duration'>('recommended');
  const [expandedFaq, setExpandedFaq] = useState<string | null>('faq-1');

  useEffect(() => {
    setSelectedRegion(searchParams.get('region') || '');
    setSelectedExperience(searchParams.get('experience') || '');
  }, [searchParams]);

  // Filter & Sort Logic
  const filteredTours = useMemo(() => {
    return toursData.filter((tour) => {
      // Search Query
      if (searchQuery.trim()) {
        const q = searchQuery.toLowerCase();
        const matchesTitle = tour.title.toLowerCase().includes(q);
        const matchesTagline = tour.tagline.toLowerCase().includes(q);
        const matchesOverview = tour.overview.toLowerCase().includes(q);
        const matchesHighlights = tour.highlights.some((h) => h.toLowerCase().includes(q));
        if (!matchesTitle && !matchesTagline && !matchesOverview && !matchesHighlights) {
          return false;
        }
      }

      // Region Filter
      if (selectedRegion && !tour.region.toLowerCase().includes(selectedRegion.toLowerCase())) {
        return false;
      }

      // Experience Type Filter
      if (selectedExperience && tour.experienceType !== selectedExperience) {
        return false;
      }

      return true;
    }).sort((a, b) => {
      if (sortBy === 'price-low') return a.priceNumber - b.priceNumber;
      if (sortBy === 'price-high') return b.priceNumber - a.priceNumber;
      if (sortBy === 'duration') return a.durationDays - b.durationDays;
      return 0; // default recommended
    });
  }, [searchQuery, selectedRegion, selectedExperience, sortBy]);

  const clearFilters = () => {
    setSelectedRegion('');
    setSelectedExperience('');
    setSearchQuery('');
    setSortBy('recommended');
    setSearchParams({});
  };

  return (
    <div className="bg-[#FAF7F0] min-h-screen pt-24 sm:pt-28 pb-12 space-y-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        {/* Header Title */}
        <div className="text-center max-w-3xl mx-auto space-y-3">
          <span className="text-[#D4AF37] text-xs font-bold uppercase tracking-widest block">
            EXPLORE KENYA EXPEDITIONS
          </span>
          <h1 className="font-serif italic text-4xl sm:text-5xl font-bold text-[#141310] tracking-tight">
            Kenya Safaris, Coastal Escapes & Cultural Journeys
          </h1>
          <p className="text-stone-700 text-sm sm:text-base leading-relaxed font-sans">
            Filter by destination, experience, or duration to find your perfect Kenyan itinerary. Every safari includes private 4x4 transport and KPSGA certified guides.
          </p>
        </div>

        {/* Filter Controls Bar */}
        <div className="bg-white p-6 rounded-xs border border-[#D4AF37]/30 shadow-sm space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {/* Search Input */}
            <div className="relative">
              <Search className="w-4 h-4 text-stone-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                type="text"
                placeholder="Search keywords (e.g. Lion, Mara, Dolphin)..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full bg-[#FAF7F0] text-stone-800 text-xs rounded-xs pl-10 pr-3 py-3 border border-[#D4AF37]/30 focus:outline-hidden focus:border-[#D4AF37]"
              />
            </div>

            {/* Region Dropdown */}
            <div>
              <select
                value={selectedRegion}
                onChange={(e) => {
                  setSelectedRegion(e.target.value);
                  setSearchParams((prev) => {
                    if (e.target.value) prev.set('region', e.target.value);
                    else prev.delete('region');
                    return prev;
                  });
                }}
                className="w-full bg-[#FAF7F0] text-stone-800 text-xs rounded-xs px-3 py-3 border border-[#D4AF37]/30 focus:outline-hidden focus:border-[#D4AF37]"
              >
                <option value="">All Regions & Parks</option>
                <option value="Maasai Mara">Maasai Mara National Reserve</option>
                <option value="Kenyan Coast">Kenyan Coast & Diani Beach</option>
                <option value="Amboseli">Amboseli & Tsavo Parks</option>
                <option value="Rift Valley">Great Rift Valley & Nakuru</option>
                <option value="Mount Kenya">Mount Kenya & Aberdares</option>
              </select>
            </div>

            {/* Experience Dropdown */}
            <div>
              <select
                value={selectedExperience}
                onChange={(e) => {
                  setSelectedExperience(e.target.value);
                  setSearchParams((prev) => {
                    if (e.target.value) prev.set('experience', e.target.value);
                    else prev.delete('experience');
                    return prev;
                  });
                }}
                className="w-full bg-[#FAF7F0] text-stone-800 text-xs rounded-xs px-3 py-3 border border-[#D4AF37]/30 focus:outline-hidden focus:border-[#D4AF37]"
              >
                <option value="">All Experience Types</option>
                <option value="Wildlife">Big Five Wildlife Safaris</option>
                <option value="Coast">Coastal Dhow & Marine Escapes</option>
                <option value="Culture & Food">Swahili Food & Cultural Tours</option>
                <option value="Hiking">Forest & Mountain Trekking</option>
              </select>
            </div>

            {/* Sorting */}
            <div>
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value as any)}
                className="w-full bg-[#FAF7F0] text-stone-800 text-xs rounded-xs px-3 py-3 border border-[#D4AF37]/30 focus:outline-hidden focus:border-[#D4AF37]"
              >
                <option value="recommended">Sort By: Recommended</option>
                <option value="price-low">Price: Low to High</option>
                <option value="price-high">Price: High to Low</option>
                <option value="duration">Duration: Short to Long</option>
              </select>
            </div>
          </div>

          {/* Active Filter Chips & Clear */}
          {(selectedRegion || selectedExperience || searchQuery) && (
            <div className="flex items-center justify-between pt-3 border-t border-[#E8E2D5] text-xs text-stone-600 font-sans">
              <div className="flex flex-wrap items-center gap-2">
                <span className="font-semibold text-stone-700">Active Filters:</span>
                {selectedRegion && (
                  <span className="px-2.5 py-1 rounded-xs bg-[#141310] text-[#F2C12E] font-medium border border-[#D4AF37]/30">
                    Region: {selectedRegion}
                  </span>
                )}
                {selectedExperience && (
                  <span className="px-2.5 py-1 rounded-xs bg-[#141310] text-[#F2C12E] font-medium border border-[#D4AF37]/30">
                    Experience: {selectedExperience}
                  </span>
                )}
                {searchQuery && (
                  <span className="px-2.5 py-1 rounded-xs bg-stone-200 text-stone-800 font-medium">
                    Search: "{searchQuery}"
                  </span>
                )}
              </div>

              <button
                onClick={clearFilters}
                className="flex items-center gap-1 text-[#D4AF37] hover:underline font-bold uppercase tracking-wider text-[11px]"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span>Reset Filters</span>
              </button>
            </div>
          )}
        </div>

        {/* Results Counter */}
        <div className="flex items-center justify-between text-xs text-stone-600 px-2 font-sans">
          <span>Showing <strong>{filteredTours.length}</strong> matching tour itineraries</span>
          <span>All packages include private 4x4 land cruiser & safari guide</span>
        </div>

        {/* Tour Catalog Grid */}
        {filteredTours.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredTours.map((tour, idx) => (
              <motion.div
                key={tour.id}
                initial={{ opacity: 0, y: 32 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.1 }}
                transition={{
                  duration: 0.5,
                  ease: [0.21, 0.47, 0.32, 0.98],
                  delay: (idx % 3) * 0.08,
                }}
                className="h-full"
              >
                <TourCard tour={tour} />
              </motion.div>
            ))}
          </div>
        ) : (
          <div className="bg-white rounded-xs p-12 text-center border border-[#D4AF37]/30 space-y-4 max-w-lg mx-auto">
            <SlidersHorizontal className="w-12 h-12 text-[#D4AF37] mx-auto" />
            <h3 className="font-serif font-bold text-xl text-[#141310]">
              No Tours Match Your Exact Filter
            </h3>
            <p className="text-xs text-stone-600 font-sans">
              Try resetting your region or experience filter, or contact our safari architects to design a bespoke itinerary tailored to your specifications.
            </p>
            <button
              onClick={clearFilters}
              className="px-6 py-2.5 rounded-xs bg-[#141310] text-[#FAF7F0] border border-[#D4AF37] text-xs font-bold uppercase tracking-widest hover:bg-[#D4AF37] hover:text-[#141310] transition-colors"
            >
              Clear All Filters
            </button>
          </div>
        )}

        {/* Frequently Asked Questions Accordion */}
        <div className="pt-12 border-t border-[#E8E2D5] space-y-6">
          <div className="text-center max-w-2xl mx-auto space-y-2">
            <h2 className="font-serif italic text-2xl sm:text-3xl font-bold text-[#141310]">
              Frequently Asked Questions About Traveling in Kenya
            </h2>
            <p className="text-stone-600 text-xs sm:text-sm font-sans">
              Essential guidance for planning your safari, visas, packing, and best travel seasons.
            </p>
          </div>

          <div className="max-w-3xl mx-auto space-y-3">
            {faqData.map((faq) => {
              const isOpen = expandedFaq === faq.id;
              return (
                <div
                  key={faq.id}
                  className="bg-white rounded-xs border border-[#D4AF37]/30 overflow-hidden shadow-2xs transition-colors"
                >
                  <button
                    onClick={() => setExpandedFaq(isOpen ? null : faq.id)}
                    className="w-full p-5 text-left flex items-center justify-between gap-4 font-serif font-bold text-base text-[#141310] hover:text-[#D4AF37] transition-colors"
                  >
                    <span className="flex items-center gap-2">
                      <HelpCircle className="w-4 h-4 text-[#D4AF37] shrink-0" />
                      <span>{faq.question}</span>
                    </span>
                    {isOpen ? <ChevronUp className="w-5 h-5 text-stone-400" /> : <ChevronDown className="w-5 h-5 text-stone-400" />}
                  </button>
                  {isOpen && (
                    <div className="px-5 pb-5 pt-0 text-stone-600 text-xs leading-relaxed border-t border-[#E8E2D5] font-sans">
                      <p className="pt-3">{faq.answer}</p>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
};
