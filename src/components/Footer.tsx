import React from 'react';
import { Link } from 'react-router-dom';
import { Phone, Mail, MapPin, Code, ShieldCheck, Heart } from 'lucide-react';
import { useEnquiry } from '../context/EnquiryContext';
import { Logo } from './Logo';

export const Footer: React.FC = () => {
  const { setShowDevModal } = useEnquiry();

  return (
    <footer className="bg-[#141310] text-[#FAF7F0] pt-16 pb-12 border-t border-[#D4AF37]/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        {/* Main Footer Links */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10">
          {/* Brand Info */}
          <div className="lg:col-span-2 space-y-4">
            <Link to="/" className="inline-block">
              <Logo />
            </Link>

            <p className="text-stone-300 text-xs leading-relaxed max-w-sm font-sans">
              Your premier native Kenya tour operator. We specialize in bespoke 4x4 wildlife safaris across the Maasai Mara & Amboseli, luxury Diani coastal escapes, and authentic Swahili cultural journeys.
            </p>

            <div className="pt-2 flex flex-col space-y-2 text-xs text-stone-300">
              <div className="flex items-start gap-2">
                <MapPin className="w-4 h-4 text-[#F2C12E] shrink-0 mt-0.5" />
                <span>Nairobi HQ: Karen Road, Westlands Arcade, Nairobi, Kenya</span>
              </div>
              <div className="flex items-start gap-2">
                <MapPin className="w-4 h-4 text-[#F2C12E] shrink-0 mt-0.5" />
                <span>Coast Office: Beach Road, Diani Beach, Ukunda, Kenya</span>
              </div>
            </div>
          </div>

          {/* Quick Links */}
          <div className="space-y-3">
            <h4 className="font-serif italic font-bold text-[#F2C12E] text-base">Quick Links</h4>
            <ul className="space-y-2 text-xs font-bold uppercase tracking-wider text-stone-300">
              <li><Link to="/" className="hover:text-[#F2C12E] transition-colors">Home Page</Link></li>
              <li><Link to="/travels" className="hover:text-[#F2C12E] transition-colors">All Safaris & Tours</Link></li>
              <li><Link to="/services" className="hover:text-[#F2C12E] transition-colors">Our Services & Fleet</Link></li>
              <li><Link to="/about" className="hover:text-[#F2C12E] transition-colors">About Pentagon Quest</Link></li>
              <li><Link to="/contact" className="hover:text-[#F2C12E] transition-colors">Contact & Enquiries</Link></li>
            </ul>
          </div>

          {/* Experience Types */}
          <div className="space-y-3">
            <h4 className="font-serif italic font-bold text-[#F2C12E] text-base">Tour Experiences</h4>
            <ul className="space-y-2 text-xs font-bold uppercase tracking-wider text-stone-300">
              <li><Link to="/travels?experience=Wildlife" className="hover:text-[#F2C12E] transition-colors">Big Five Wildlife Safaris</Link></li>
              <li><Link to="/travels?experience=Coast" className="hover:text-[#F2C12E] transition-colors">Coastal Dhow Escapes</Link></li>
              <li><Link to="/travels?experience=Culture+%26+Food" className="hover:text-[#F2C12E] transition-colors">Swahili Food & Spice Tours</Link></li>
              <li><Link to="/travels?experience=Hiking" className="hover:text-[#F2C12E] transition-colors">Mount Kenya Treks</Link></li>
              <li><Link to="/travels?region=Maasai+Mara" className="hover:text-[#F2C12E] transition-colors">Maasai Mara Migration</Link></li>
            </ul>
          </div>

          {/* Direct Contacts & Dev Modal Trigger */}
          <div className="space-y-3">
            <h4 className="font-serif italic font-bold text-[#F2C12E] text-base">Contact Us</h4>
            <div className="space-y-2 text-xs font-semibold text-stone-300">
              <a href="tel:+254712345678" className="flex items-center gap-2 hover:text-[#F2C12E] transition-colors">
                <Phone className="w-4 h-4 text-[#D4AF37]" />
                <span>+254 (0) 712 345 678</span>
              </a>
              <a href="mailto:info@pentagonquest.com" className="flex items-center gap-2 hover:text-[#F2C12E] transition-colors">
                <Mail className="w-4 h-4 text-[#D4AF37]" />
                <span>info@pentagonquest.com</span>
              </a>
            </div>

            <div className="pt-4 border-t border-[#D4AF37]/30">
              <button
                onClick={() => setShowDevModal(true)}
                className="w-full py-2.5 px-3 bg-[#242018] hover:bg-[#383226] text-[#F2C12E] border border-[#D4AF37]/40 text-[10px] font-bold uppercase tracking-widest flex items-center justify-center gap-2 transition-colors rounded-xs"
              >
                <Code className="w-3.5 h-3.5 text-[#D4AF37]" />
                <span>View Dev Setup README</span>
              </button>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-[#D4AF37]/30 flex flex-col sm:flex-row items-center justify-between text-[10px] font-bold uppercase tracking-widest text-stone-400 gap-4">
          <p>© {new Date().getFullYear()} Pentagon Quest Safaris & Cultural Tours Ltd.</p>
          <div className="flex items-center gap-6">
            <span className="flex items-center gap-1 text-[#F2C12E]">
              <ShieldCheck className="w-4 h-4 text-[#D4AF37]" /> Fully KATO Licensed Tour Operator
            </span>
            <span className="flex items-center gap-1">
              Made with <Heart className="w-3 h-3 text-[#F2C12E] fill-[#F2C12E]" /> in Kenya
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
};
