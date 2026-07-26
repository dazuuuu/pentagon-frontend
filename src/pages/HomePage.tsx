import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Compass, Plane, Car, Hotel, Instagram, Facebook, Send, Check, ShieldCheck, ArrowRight } from 'lucide-react';
import { HeroSection } from '../components/HeroSection';
import { Logo } from '../components/Logo';
import { useEnquiry } from '../context/EnquiryContext';

export const HomePage: React.FC = () => {
  const { submitEnquiry, openEnquiryModal } = useEnquiry();

  // Contact / Request form state
  const [formName, setFormName] = useState('');
  const [formPhone, setFormPhone] = useState('');
  const [formComment, setFormComment] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formName || !formPhone) return;

    submitEnquiry({
      name: formName,
      email: `${formName.toLowerCase().replace(/\s+/g, '')}@guest.com`,
      phone: formPhone,
      preferredTourId: '10-day-kenya-quest',
      preferredTourTitle: '10-Day Complete Kenya Expedition (Maasai Mara, Amboseli & Diani)',
      travelDates: 'Upcoming Season',
      travelersCount: 2,
      message: formComment,
    });

    setSubmitted(true);
    setTimeout(() => {
      setSubmitted(false);
      setFormName('');
      setFormPhone('');
      setFormComment('');
    }, 4000);
  };

  const handleScrollTo = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="bg-[#0D0C0A] text-white min-h-screen font-sans selection:bg-[#F2C12E] selection:text-[#141310]">
      {/* 1. Hero Section */}
      <HeroSection />

      {/* 2. ABOUT THE TOUR Section */}
      <section id="about" className="py-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto border-t border-stone-800/80">
        {/* Section Header with Horizontal Lines */}
        <div className="flex items-center gap-6 mb-16">
          <div className="h-px bg-stone-700/80 flex-1" />
          <h2 className="font-sans font-extrabold text-2xl sm:text-4xl tracking-widest uppercase text-stone-200 text-center shrink-0">
            ABOUT THE TOUR
          </h2>
          <div className="h-px bg-stone-700/80 flex-1" />
        </div>

        {/* Content Grid: Left Text, Right Vertical Timeline */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Left Column: Descriptive Paragraphs */}
          <div className="lg:col-span-5 space-y-10 text-stone-300 text-base sm:text-lg leading-relaxed font-sans pt-4">
            <p>
              We've planned a simple and convenient 10-day itinerary for your trip to Kenya.
              You'll visit three iconic regions:{' '}
              <span className="text-[#F2C12E] font-medium">Maasai Mara, Amboseli, and Diani Beach</span>.
            </p>

            <p>
              No need to worry about routes, schedules, or finding places — everything is already organized.
              We'll show you where to go, what to see, and where to eat, so you can simply{' '}
              <span className="text-[#F2C12E] font-medium">enjoy the journey</span>.
            </p>

            <div className="pt-4">
              <button
                onClick={() => openEnquiryModal()}
                className="inline-flex items-center gap-2 px-8 py-3.5 rounded-full bg-white/10 hover:bg-[#F2C12E] text-white hover:text-[#141310] border border-white/30 font-semibold text-xs tracking-wider transition-all cursor-pointer"
              >
                <span>View Full Itinerary Breakdown</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Right Column: Interactive Route Timeline Tree */}
          <div className="lg:col-span-7 relative pl-6 sm:pl-10 space-y-12">
            {/* Vertical Line Connector */}
            <div className="absolute left-[11px] sm:left-[19px] top-4 bottom-4 w-0.5 bg-stone-700" />

            {/* Stage 1: Days 1–3 */}
            <div className="relative flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
              <div className="absolute -left-[23px] sm:-left-[31px] w-4 h-4 rounded-full bg-white border-4 border-[#0D0C0A] z-10 shadow-md" />
              <div>
                <span className="text-stone-400 text-xs font-sans block uppercase tracking-wider">Days 1–3</span>
                <h3 className="text-xl sm:text-2xl font-sans font-bold text-white">Maasai Mara</h3>
                <p className="text-xs text-stone-400 mt-1">Big Five game drives & Mara River migration</p>
              </div>

              {/* Overlapping Photo Cards */}
              <div className="flex items-center -space-x-4 shrink-0">
                <div className="w-24 h-20 rounded-lg overflow-hidden border border-white/20 shadow-xl transform -rotate-3 hover:rotate-0 transition-transform">
                  <img
                    src="https://images.unsplash.com/photo-1516426122078-c23e76319801?q=80&w=400&auto=format&fit=crop"
                    alt="Maasai Mara Lion"
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="w-28 h-22 rounded-lg overflow-hidden border border-white/20 shadow-xl transform rotate-3 hover:rotate-0 transition-transform z-10">
                  <img
                    src="https://images.unsplash.com/photo-1534177616072-ef7dc120449d?q=80&w=400&auto=format&fit=crop"
                    alt="Maasai Mara Lodge"
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>
            </div>

            {/* Stage 2: Days 4–6 */}
            <div className="relative flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
              <div className="absolute -left-[23px] sm:-left-[31px] w-4 h-4 rounded-full bg-white border-4 border-[#0D0C0A] z-10 shadow-md" />
              <div>
                <span className="text-stone-400 text-xs font-sans block uppercase tracking-wider">Days 4–6</span>
                <h3 className="text-xl sm:text-2xl font-sans font-bold text-white">Amboseli</h3>
                <p className="text-xs text-stone-400 mt-1">Mount Kilimanjaro backdrop & elephant herds</p>
              </div>

              {/* Overlapping Photo Cards */}
              <div className="flex items-center -space-x-4 shrink-0">
                <div className="w-24 h-20 rounded-lg overflow-hidden border border-white/20 shadow-xl transform rotate-2 hover:rotate-0 transition-transform">
                  <img
                    src="https://images.unsplash.com/photo-1551009175-15bdf9dcb580?q=80&w=400&auto=format&fit=crop"
                    alt="Amboseli Elephants"
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="w-28 h-22 rounded-lg overflow-hidden border border-white/20 shadow-xl transform -rotate-2 hover:rotate-0 transition-transform z-10">
                  <img
                    src="https://images.unsplash.com/photo-1547471080-7cc2caa01a7e?q=80&w=400&auto=format&fit=crop"
                    alt="Kilimanjaro View"
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>
            </div>

            {/* Stage 3: Days 7–10 */}
            <div className="relative flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
              <div className="absolute -left-[23px] sm:-left-[31px] w-4 h-4 rounded-full bg-white border-4 border-[#0D0C0A] z-10 shadow-md" />
              <div>
                <span className="text-stone-400 text-xs font-sans block uppercase tracking-wider">Days 7–10</span>
                <h3 className="text-xl sm:text-2xl font-sans font-bold text-white">Diani Beach</h3>
                <p className="text-xs text-stone-400 mt-1">White sand relaxation & Swahili seafood</p>
              </div>

              {/* Overlapping Photo Cards */}
              <div className="flex items-center -space-x-4 shrink-0">
                <div className="w-24 h-20 rounded-lg overflow-hidden border border-white/20 shadow-xl transform -rotate-3 hover:rotate-0 transition-transform">
                  <img
                    src="https://images.unsplash.com/photo-1507525428034-b723cf961d3e?q=80&w=400&auto=format&fit=crop"
                    alt="Diani Ocean"
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="w-28 h-22 rounded-lg overflow-hidden border border-white/20 shadow-xl transform rotate-3 hover:rotate-0 transition-transform z-10">
                  <img
                    src="https://images.unsplash.com/photo-1540555700478-4be289fbecef?q=80&w=400&auto=format&fit=crop"
                    alt="Diani Resort"
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. WHAT'S INCLUDED Section */}
      <section id="included" className="py-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto border-t border-stone-800/80">
        {/* Section Title with Right Extending Line */}
        <div className="flex items-center gap-6 mb-16">
          <h2 className="font-sans font-extrabold text-2xl sm:text-4xl tracking-widest uppercase text-stone-200 shrink-0">
            WHAT'S INCLUDED
          </h2>
          <div className="h-px bg-stone-700/80 flex-1" />
        </div>

        {/* 4 Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {/* Card 1: Guides */}
          <div className="bg-white/5 border border-white/15 rounded-2xl p-6 hover:border-[#F2C12E]/60 transition-all flex flex-col justify-between space-y-6 shadow-xl backdrop-blur-xs">
            <div className="space-y-4">
              <div className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center text-[#F2C12E]">
                <Compass className="w-5 h-5" />
              </div>
              <h3 className="font-sans font-bold text-xl text-white">Guides</h3>
              <p className="text-stone-300 text-xs sm:text-sm leading-relaxed font-sans">
                2 awesome certified native guides who know everything about Kenya!
              </p>
            </div>
          </div>

          {/* Card 2: Flights & Vehicles */}
          <div className="bg-white/5 border border-white/15 rounded-2xl p-6 hover:border-[#F2C12E]/60 transition-all flex flex-col justify-between space-y-6 shadow-xl backdrop-blur-xs">
            <div className="space-y-4">
              <div className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center text-[#F2C12E]">
                <Plane className="w-5 h-5" />
              </div>
              <h3 className="font-sans font-bold text-xl text-white">Flights</h3>
              <p className="text-stone-300 text-xs sm:text-sm leading-relaxed font-sans">
                Routes:<br />
                Nairobi — Maasai Mara<br />
                Amboseli — Diani — Nairobi
              </p>
            </div>
          </div>

          {/* Card 3: Transfers */}
          <div className="bg-white/5 border border-white/15 rounded-2xl p-6 hover:border-[#F2C12E]/60 transition-all flex flex-col justify-between space-y-6 shadow-xl backdrop-blur-xs">
            <div className="space-y-4">
              <div className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center text-[#F2C12E]">
                <Car className="w-5 h-5" />
              </div>
              <h3 className="font-sans font-bold text-xl text-white">Transfers</h3>
              <p className="text-stone-300 text-xs sm:text-sm leading-relaxed font-sans">
                From the airport & airstrips directly to luxury lodges in private 4x4 Land Cruisers.
              </p>
            </div>
          </div>

          {/* Card 4: Hotels */}
          <div className="bg-white/5 border border-white/15 rounded-2xl p-6 hover:border-[#F2C12E]/60 transition-all flex flex-col justify-between space-y-6 shadow-xl backdrop-blur-xs">
            <div className="space-y-4">
              <div className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center text-[#F2C12E]">
                <Hotel className="w-5 h-5" />
              </div>
              <h3 className="font-sans font-bold text-xl text-white">Hotels</h3>
              <p className="text-stone-300 text-xs sm:text-sm leading-relaxed font-sans">
                Comfortable accommodation 2 people per room (all gourmet breakfasts & dinners included).
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 4. CONTACTS / FORM SECTION WITH SCENIC BACKGROUND */}
      <section id="contacts" className="relative min-h-screen py-24 px-4 sm:px-6 lg:px-8 flex flex-col justify-between overflow-hidden border-t border-stone-800">
        {/* Full-bleed Scenic Background */}
        <div className="absolute inset-0 z-0">
          <img
            src="https://images.unsplash.com/photo-1547471080-7cc2caa01a7e?q=80&w=2000&auto=format&fit=crop"
            alt="Mount Kilimanjaro Kenya Savannah Sunset"
            referrerPolicy="no-referrer"
            className="w-full h-full object-cover object-center filter brightness-75"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-black/60" />
        </div>

        {/* Foreground Content Container */}
        <div className="relative z-10 max-w-7xl w-full mx-auto flex-1 flex flex-col justify-end pb-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
            {/* Left Glassmorphic Request Form Card */}
            <div className="lg:col-span-5 bg-black/60 backdrop-blur-md p-8 sm:p-10 rounded-3xl border border-white/20 shadow-2xl space-y-6">
              <div>
                <h3 className="font-sans text-2xl sm:text-3xl font-bold text-white leading-tight">
                  Want to join us,<br />but still have questions?
                </h3>
                <p className="text-stone-300 text-sm mt-2 font-sans">
                  Leave a request
                </p>
              </div>

              {submitted ? (
                <div className="bg-[#141310] border border-[#D4AF37] p-6 rounded-2xl text-center space-y-2">
                  <Check className="w-10 h-10 text-[#F2C12E] mx-auto" />
                  <h4 className="font-serif font-bold text-lg text-[#F2C12E]">Request Received!</h4>
                  <p className="text-stone-300 text-xs font-sans">
                    Our Nairobi safari manager will reach out within 12 hours via WhatsApp or email.
                  </p>
                </div>
              ) : (
                <form onSubmit={handleFormSubmit} className="space-y-4">
                  {/* Name Input */}
                  <div>
                    <input
                      type="text"
                      placeholder="Your name"
                      value={formName}
                      onChange={(e) => setFormName(e.target.value)}
                      required
                      className="w-full bg-transparent border-b border-white/40 focus:border-[#F2C12E] py-3 text-sm text-white placeholder-stone-400 focus:outline-none transition-colors"
                    />
                  </div>

                  {/* Phone Input */}
                  <div>
                    <input
                      type="tel"
                      placeholder="Phone number"
                      value={formPhone}
                      onChange={(e) => setFormPhone(e.target.value)}
                      required
                      className="w-full bg-transparent border-b border-white/40 focus:border-[#F2C12E] py-3 text-sm text-white placeholder-stone-400 focus:outline-none transition-colors"
                    />
                  </div>

                  {/* Comment Input */}
                  <div>
                    <input
                      type="text"
                      placeholder="Comment"
                      value={formComment}
                      onChange={(e) => setFormComment(e.target.value)}
                      className="w-full bg-transparent border-b border-white/40 focus:border-[#F2C12E] py-3 text-sm text-white placeholder-stone-400 focus:outline-none transition-colors"
                    />
                  </div>

                  {/* Submit Button */}
                  <div className="pt-4">
                    <button
                      type="submit"
                      className="w-full py-3.5 bg-white hover:bg-[#F2C12E] text-[#141310] font-sans font-semibold text-sm tracking-wider rounded-full transition-all cursor-pointer shadow-lg"
                    >
                      Send
                    </button>
                  </div>
                </form>
              )}
            </div>

            {/* Right Social Links */}
            <div className="lg:col-span-7 flex justify-start lg:justify-end items-center gap-4 text-white pb-2">
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noreferrer"
                className="p-3 rounded-full bg-black/50 hover:bg-[#F2C12E] hover:text-[#141310] border border-white/20 transition-all shadow-lg"
                title="Instagram"
              >
                <Instagram className="w-5 h-5" />
              </a>
              <a
                href="https://facebook.com"
                target="_blank"
                rel="noreferrer"
                className="p-3 rounded-full bg-black/50 hover:bg-[#F2C12E] hover:text-[#141310] border border-white/20 transition-all shadow-lg"
                title="Facebook"
              >
                <Facebook className="w-5 h-5" />
              </a>
              <a
                href="https://t.me"
                target="_blank"
                rel="noreferrer"
                className="p-3 rounded-full bg-black/50 hover:bg-[#F2C12E] hover:text-[#141310] border border-white/20 transition-all shadow-lg"
                title="Telegram"
              >
                <Send className="w-5 h-5" />
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* 5. Sleek Header-Style Footer Bar */}
      <footer className="bg-[#0D0C0A] border-t border-stone-800 py-6 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-6">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-3">
            <Logo />
          </Link>

          {/* Center Links */}
          <nav className="flex items-center gap-8 text-xs font-sans text-stone-300">
            <button onClick={() => handleScrollTo('about')} className="hover:text-[#F2C12E] transition-colors cursor-pointer">
              About
            </button>
            <button onClick={() => handleScrollTo('included')} className="hover:text-[#F2C12E] transition-colors cursor-pointer">
              Included
            </button>
            <button onClick={() => handleScrollTo('contacts')} className="hover:text-[#F2C12E] transition-colors cursor-pointer">
              Contacts
            </button>
            <Link to="/travels" className="hover:text-[#F2C12E] transition-colors">
              All Safaris
            </Link>
          </nav>

          {/* Book Pill Button */}
          <button
            onClick={() => openEnquiryModal()}
            className="px-6 py-2 rounded-full border border-white/60 hover:border-[#F2C12E] hover:bg-white/10 text-white font-sans text-xs font-medium tracking-wider backdrop-blur-xs transition-all cursor-pointer shadow-lg"
          >
            Book
          </button>
        </div>
      </footer>
    </div>
  );
};
