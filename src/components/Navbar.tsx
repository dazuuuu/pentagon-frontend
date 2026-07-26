import React, { useState, useEffect } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { Menu, X, FileText, ChevronRight, Code } from 'lucide-react';
import { useEnquiry } from '../context/EnquiryContext';
import { Logo } from './Logo';

export const Navbar: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [enquiriesOpen, setEnquiriesOpen] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();
  const { submissions, openEnquiryModal, setShowDevModal } = useEnquiry();

  const isHomePage = location.pathname === '/';

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 30) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleNavClick = (sectionId: string, pagePath: string) => {
    if (isHomePage) {
      const el = document.getElementById(sectionId);
      if (el) {
        el.scrollIntoView({ behavior: 'smooth' });
      }
    } else {
      navigate(pagePath);
    }
    setMobileMenuOpen(false);
  };

  return (
    <>
      {/* Single Transparent Header (No top bar) */}
      <header
        className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${
          isScrolled
            ? 'bg-[#0D0C0A]/90 backdrop-blur-md shadow-2xl py-3 border-b border-white/10'
            : isHomePage
            ? 'bg-transparent py-6 border-none'
            : 'bg-[#0D0C0A]/95 backdrop-blur-md py-4 border-b border-[#D4AF37]/30'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
          {/* Left: Logo without background */}
          <Link to="/" className="group flex items-center">
            <Logo />
          </Link>

          {/* Center Nav Links */}
          <nav className="hidden md:flex items-center gap-8 text-xs font-sans font-medium text-stone-200 tracking-wider">
            <button
              onClick={() => handleNavClick('about', '/about')}
              className="hover:text-[#F2C12E] transition-colors cursor-pointer"
            >
              About
            </button>
            <button
              onClick={() => handleNavClick('included', '/services')}
              className="hover:text-[#F2C12E] transition-colors cursor-pointer"
            >
              Included
            </button>
            <button
              onClick={() => handleNavClick('contacts', '/contact')}
              className="hover:text-[#F2C12E] transition-colors cursor-pointer"
            >
              Contacts
            </button>
            <Link
              to="/travels"
              className={`hover:text-[#F2C12E] transition-colors ${
                location.pathname === '/travels' ? 'text-[#F2C12E] font-semibold' : ''
              }`}
            >
              All Safaris
            </Link>
          </nav>

          {/* Right Action Buttons */}
          <div className="hidden md:flex items-center gap-4">
            {submissions.length > 0 && (
              <button
                onClick={() => setEnquiriesOpen(true)}
                className="flex items-center gap-1.5 px-3 py-1.5 text-xs font-bold uppercase tracking-wider bg-black/40 hover:bg-[#242018] text-[#FAF7F0] border border-[#D4AF37]/40 transition-colors rounded-full"
              >
                <FileText className="w-3.5 h-3.5 text-[#F2C12E]" />
                <span>Enquiries ({submissions.length})</span>
              </button>
            )}

            <button
              onClick={() => setShowDevModal(true)}
              className="p-1.5 bg-black/40 hover:bg-[#242018] text-[#FAF7F0] border border-white/20 transition-colors text-[10px] font-bold uppercase tracking-wider rounded-full"
              title="Dev Config & Setup Guide"
            >
              <Code className="w-3.5 h-3.5 text-[#F2C12E]" />
            </button>

            {/* Book Pill Button */}
            <button
              onClick={() => openEnquiryModal()}
              className="px-6 py-2 rounded-full border border-white/60 hover:border-[#F2C12E] hover:bg-white/10 text-white font-sans text-xs font-medium tracking-wider backdrop-blur-xs transition-all cursor-pointer shadow-lg"
            >
              Book
            </button>
          </div>

          {/* Mobile Menu Toggle Button */}
          <div className="flex md:hidden items-center gap-2">
            {submissions.length > 0 && (
              <button
                onClick={() => setEnquiriesOpen(true)}
                className="p-2 bg-black/40 text-[#FAF7F0] text-xs font-bold flex items-center gap-1 border border-[#D4AF37]/40 rounded-full"
              >
                <FileText className="w-4 h-4 text-[#F2C12E]" />
                <span>{submissions.length}</span>
              </button>
            )}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 border border-white/30 text-white bg-black/40 hover:bg-white/10 transition-colors rounded-full"
              aria-label="Toggle navigation menu"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Mobile Dropdown Menu */}
        {mobileMenuOpen && (
          <div className="md:hidden bg-[#0D0C0A]/98 backdrop-blur-lg border-b border-white/10 px-6 pt-4 pb-6 space-y-4 mt-3 shadow-2xl animate-in slide-in-from-top duration-200 text-white">
            <div className="flex flex-col space-y-3 text-xs uppercase tracking-wider font-sans">
              <button
                onClick={() => handleNavClick('about', '/about')}
                className="text-left py-2 text-stone-200 hover:text-[#F2C12E]"
              >
                About
              </button>
              <button
                onClick={() => handleNavClick('included', '/services')}
                className="text-left py-2 text-stone-200 hover:text-[#F2C12E]"
              >
                Included
              </button>
              <button
                onClick={() => handleNavClick('contacts', '/contact')}
                className="text-left py-2 text-stone-200 hover:text-[#F2C12E]"
              >
                Contacts
              </button>
              <Link
                to="/travels"
                onClick={() => setMobileMenuOpen(false)}
                className="py-2 text-stone-200 hover:text-[#F2C12E]"
              >
                All Safaris
              </Link>
            </div>
            <div className="pt-3 border-t border-white/10 flex flex-col gap-2">
              <button
                onClick={() => {
                  setMobileMenuOpen(false);
                  openEnquiryModal();
                }}
                className="w-full text-center py-3 rounded-full border border-[#D4AF37] text-[#F2C12E] font-bold text-xs uppercase tracking-widest bg-black/40"
              >
                Book Expedition
              </button>
            </div>
          </div>
        )}
      </header>

      {/* Submitted Enquiries Drawer */}
      {enquiriesOpen && (
        <div className="fixed inset-0 z-50 flex justify-end bg-black/70 backdrop-blur-xs">
          <div className="w-full max-w-md bg-[#141310] text-[#FAF7F0] h-full shadow-2xl flex flex-col p-6 overflow-y-auto animate-in slide-in-from-right duration-200 border-l border-[#D4AF37]/30">
            <div className="flex items-center justify-between border-b border-[#D4AF37]/30 pb-4 mb-4">
              <h3 className="font-serif font-bold text-lg text-[#F2C12E] flex items-center gap-2">
                <FileText className="w-5 h-5 text-[#F2C12E]" />
                <span className="uppercase tracking-wide">Your Enquiries ({submissions.length})</span>
              </h3>
              <button
                onClick={() => setEnquiriesOpen(false)}
                className="p-1 text-[#FAF7F0] hover:bg-[#242018] rounded-xs border border-[#D4AF37]/40"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="space-y-4 flex-1">
              {submissions.map((sub) => (
                <div key={sub.id} className="p-4 bg-[#1E1C16] border border-[#D4AF37]/40 shadow-xs space-y-2 rounded-xs">
                  <div className="flex items-center justify-between">
                    <span className="text-[10px] font-mono font-bold px-2 py-0.5 bg-[#D4AF37] text-[#141310] uppercase tracking-widest">
                      {sub.id}
                    </span>
                    <span className="text-[10px] text-[#FAF7F0]/60 font-semibold uppercase tracking-wider">
                      {new Date(sub.createdAt).toLocaleDateString()}
                    </span>
                  </div>
                  <h4 className="font-serif italic font-bold text-base text-[#F2C12E]">
                    {sub.preferredTourTitle || 'General Custom Safari Enquiry'}
                  </h4>
                  <div className="text-xs text-[#FAF7F0]/80 space-y-1 font-sans">
                    <p><strong>Name:</strong> {sub.name}</p>
                    <p><strong>Travel Dates:</strong> {sub.travelDates || 'Flexible'}</p>
                    <p><strong>Travelers:</strong> {sub.travelersCount} Guests</p>
                    {sub.message && (
                      <p className="italic text-stone-300 bg-[#141310] p-2 border border-[#D4AF37]/30 mt-1 text-xs">
                        "{sub.message}"
                      </p>
                    )}
                  </div>
                  <div className="pt-2 text-[10px] text-[#F2C12E] font-bold uppercase tracking-wider flex items-center gap-1.5">
                    <span className="w-2 h-2 rounded-full bg-[#F2C12E] animate-pulse"></span>
                    <span>Status: Received by Pentagon Quest Coordinator</span>
                  </div>
                </div>
              ))}
            </div>

            <div className="pt-4 border-t border-[#D4AF37]/30 mt-4 text-center">
              <button
                onClick={() => setEnquiriesOpen(false)}
                className="w-full py-3 bg-[#D4AF37] hover:bg-[#F2C12E] text-[#141310] text-xs font-bold uppercase tracking-widest transition-colors rounded-xs"
              >
                Close Drawer
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
};
