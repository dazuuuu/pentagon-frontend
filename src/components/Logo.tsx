import React from 'react';
import logoImg from '../assets/images/pentagon_quest_logo_1785057666862.jpg';

interface LogoProps {
  className?: string;
  showTagline?: boolean;
}

export const Logo: React.FC<LogoProps> = ({
  className = '',
  showTagline = false,
}) => {
  return (
    <div className={`flex items-center gap-2.5 ${className}`}>
      {/* Brand Logo Image with NO background container */}
      <img
        src={logoImg}
        alt="Pentagon Quest"
        referrerPolicy="no-referrer"
        className="h-7 sm:h-8 w-auto object-contain shrink-0"
      />

      {/* Brand Text - Reduced size for clean header styling */}
      <div className="flex flex-col justify-center">
        <span className="font-sans font-bold text-xs sm:text-sm tracking-widest uppercase text-white drop-shadow-xs">
          PENTAGON <span className="text-[#F2C12E] font-medium">QUEST</span>
        </span>
        {showTagline && (
          <span className="text-[8px] uppercase tracking-[0.2em] text-[#D4AF37] opacity-80">
            Safaris & Cultural Tours
          </span>
        )}
      </div>
    </div>
  );
};
