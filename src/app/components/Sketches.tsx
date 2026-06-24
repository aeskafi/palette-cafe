import React from 'react';

// Reusable SVG filters to give paths a "hand-drawn" rough paper/sketch feel
export const SketchFilter: React.FC = () => (
  <svg className="absolute w-0 h-0" aria-hidden="true">
    <defs>
      <filter id="rough-edge" x="-10%" y="-10%" width="120%" height="120%">
        <feTurbulence type="fractalNoise" baseFrequency="0.04" numOctaves="3" result="noise" />
        <feDisplacementMap in="SourceGraphic" in2="noise" scale="3" xChannelSelector="R" yChannelSelector="G" />
      </filter>
      <filter id="hand-drawn" x="-5%" y="-5%" width="110%" height="110%">
        <feTurbulence type="turbulence" baseFrequency="0.05" numOctaves="2" result="turbulence" />
        <feDisplacementMap in="SourceGraphic" in2="turbulence" scale="2" xChannelSelector="R" yChannelSelector="G" />
      </filter>
    </defs>
  </svg>
);

// Hand-drawn logo storefront icon
export const CafeLogoIcon: React.FC<{ className?: string }> = ({ className = "w-16 h-16" }) => {
  return (
    <svg 
      viewBox="0 0 100 80" 
      fill="none" 
      stroke="currentColor" 
      strokeWidth="2.5" 
      strokeLinecap="round" 
      strokeLinejoin="round" 
      className={`${className}`}
      style={{ filter: "url(#hand-drawn)" }}
    >
      {/* Roof Awning */}
      <path d="M10 25 L90 25 L80 10 L20 10 Z" fill="#D43A43" stroke="currentColor" />
      <path d="M20 25 C20 30 25 30 25 25 C25 30 30 30 30 25 C30 30 35 30 35 25 C35 30 40 30 40 25 C40 30 45 30 45 25 C45 30 50 30 50 25 C50 30 55 30 55 25 C55 30 60 30 60 25 C60 30 65 30 65 25 C65 30 70 30 70 25 C70 30 75 30 75 25 C75 30 80 30 80 25" stroke="currentColor" />
      
      {/* Windows and Door */}
      <path d="M15 25 L15 70 L85 70 L85 25" />
      
      {/* Door */}
      <path d="M45 45 L45 70 M55 45 L55 70 M45 45 C45 40 55 40 55 45" />
      <circle cx="58" cy="57" r="1.5" fill="currentColor" />
      
      {/* Window panes */}
      <path d="M22 35 L38 35 L38 55 L22 55 Z" />
      <path d="M30 35 L30 55 M22 45 L38 45" />

      <path d="M62 35 L78 35 L78 55 L62 55 Z" />
      <path d="M70 35 L70 55 M62 45 L78 45" />
      
      {/* Little Plants outside */}
      <path d="M10 70 C10 65 13 65 15 70" fill="#5B7065" />
      <path d="M85 70 C83 65 80 65 80 70" fill="#5B7065" />
      
      {/* Sign text details */}
      <path d="M35 17 L65 17" strokeWidth="1.5" />
    </svg>
  );
};

// Recreating the cover scene: People talking at a cafe table
export const CafeSceneSketch: React.FC<{ className?: string }> = ({ className = "w-full max-w-sm" }) => {
  return (
    <svg 
      viewBox="0 0 400 300" 
      fill="none" 
      className={`${className}`}
      style={{ filter: "url(#hand-drawn)" }}
    >
      {/* Yellow clothing fills (underneath outlines) */}
      {/* Left person shirt */}
      <path d="M95 185 C95 170 100 160 120 160 C130 165 140 160 145 180 L135 220 L105 220 Z" fill="#F5C846" opacity="0.85" />
      {/* Right person shirt */}
      <path d="M285 180 C295 160 305 160 325 160 C335 170 338 185 330 220 L300 220 L285 195 Z" fill="#F5C846" opacity="0.85" />
      {/* Middle person shirt */}
      <path d="M202 185 C205 168 215 160 230 160 C245 160 250 168 253 185 L245 220 L210 220 Z" fill="#FAF8F5" stroke="#221F1F" strokeWidth="1" strokeDasharray="3 3" />
      {/* Middle person yellow detail (e.g. apron strap or pocket) */}
      <rect x="218" y="180" width="18" height="25" fill="#F5C846" opacity="0.85" />

      {/* OUTLINES */}
      <g stroke="#221F1F" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
        {/* Table */}
        <path d="M120 220 L280 220" />
        <path d="M130 220 L130 280 M270 220 L270 280" strokeWidth="2" />
        
        {/* Table items */}
        {/* Laptop/Tablet */}
        <path d="M225 205 L255 205 L260 220 L220 220 Z" />
        <path d="M255 205 L255 190 L245 190 M255 197 L248 197" strokeWidth="1.5" />
        {/* Coffee cup */}
        <path d="M165 210 C165 205 175 205 175 210 L173 220 L167 220 Z" />
        <path d="M175 212 C178 212 178 217 175 217" />
        
        {/* Left Person (sitting) */}
        {/* Head */}
        <circle cx="105" cy="140" r="14" />
        {/* Hair / Glasses */}
        <path d="M92 135 C95 125 115 125 118 135" />
        <circle cx="102" cy="140" r="3" fill="#221F1F" />
        <path d="M105 140 L110 140" />
        {/* Body */}
        <path d="M105 154 C100 160 95 170 95 190 L108 245" />
        {/* Arms holding paper/tablet */}
        <path d="M110 175 L125 185 L135 170" />
        <path d="M105 175 L120 190 L130 185" strokeWidth="2" />
        {/* Menu brochure in hand */}
        <path d="M125 165 L140 180 L135 195 L120 180 Z" fill="#D43A43" stroke="#221F1F" strokeWidth="2" />
        {/* Legs / Chair */}
        <path d="M98 210 L80 210 L75 255" strokeWidth="2" />
        <path d="M95 240 L105 280 M90 238 L88 280" strokeWidth="1.5" />
        <path d="M108 245 L112 280 L120 280" />
        <path d="M102 245 L100 280 L95 280" />

        {/* Middle Person */}
        {/* Head */}
        <circle cx="230" cy="138" r="13" />
        <path d="M220 130 C223 120 237 120 240 130" />
        <circle cx="232" cy="138" r="3" fill="#221F1F" />
        {/* Body */}
        <path d="M230 151 C222 158 218 170 218 195" />
        <path d="M230 151 C238 158 242 170 242 195" />
        {/* Hands / Activity */}
        <path d="M215 175 L200 178 L202 190" />
        <path d="M245 175 L260 178 L258 190" />

        {/* Right Person */}
        {/* Head */}
        <circle cx="318" cy="142" r="14" />
        {/* Hair bun */}
        <circle cx="323" cy="126" r="6" />
        <circle cx="314" cy="142" r="3" fill="#221F1F" />
        {/* Body */}
        <path d="M318 156 C322 165 328 175 328 195 L310 250" />
        {/* Arms typing */}
        <path d="M308 175 L288 185 L278 200" />
        <path d="M312 175 L295 192 L285 202" />
        {/* Chair / Legs */}
        <path d="M328 205 L345 205 L350 255 M335 240 L342 280" strokeWidth="1.5" />
        <path d="M310 250 L295 280 L285 280" />
        <path d="M305 250 L290 280" strokeWidth="1.5" />
      </g>
    </svg>
  );
};

// Hand-drawn Coffee Steam Sketch
export const CoffeeSteamSketch: React.FC<{ className?: string }> = ({ className = "w-24 h-24" }) => {
  return (
    <svg 
      viewBox="0 0 100 100" 
      fill="none" 
      stroke="currentColor" 
      strokeWidth="2.5" 
      strokeLinecap="round" 
      strokeLinejoin="round" 
      className={`${className}`}
      style={{ filter: "url(#hand-drawn)" }}
    >
      {/* Steam lines with styling */}
      <path d="M42 25 C40 15 48 10 45 2" className="coffee-steam text-brand-red/60" style={{ animationDelay: "0s" }} />
      <path d="M50 25 C48 12 55 8 52 0" className="coffee-steam text-brand-red/60" style={{ animationDelay: "1.2s" }} />
      <path d="M58 25 C56 16 62 11 60 3" className="coffee-steam text-brand-red/60" style={{ animationDelay: "0.6s" }} />
      
      {/* Cup Body */}
      <path d="M30 45 L70 45 C70 45 70 70 50 70 C30 70 30 45 30 45 Z" fill="#F4F0E6" />
      <path d="M70 50 C77 50 77 60 70 60" /> {/* Handle */}
      
      {/* Plate */}
      <path d="M20 75 L80 75 C80 80 20 80 20 75 Z" fill="#F4F0E6" />
      <path d="M22 75 C25 78 75 78 78 75" />
      
      {/* Table Surface line */}
      <path d="M5 85 L95 85" strokeWidth="1" strokeDasharray="3 3" />
    </svg>
  );
};

// Hand-drawn Croissant Pastry
export const CroissantSketch: React.FC<{ className?: string }> = ({ className = "w-24 h-24" }) => {
  return (
    <svg 
      viewBox="0 0 100 80" 
      fill="none" 
      stroke="currentColor" 
      strokeWidth="2.5" 
      strokeLinecap="round" 
      strokeLinejoin="round" 
      className={`${className}`}
      style={{ filter: "url(#hand-drawn)" }}
    >
      {/* Fill */}
      <path d="M15 45 C15 25 35 15 50 15 C65 15 85 25 85 45 C75 48 60 38 50 38 C40 38 25 48 15 45 Z" fill="#F5C846" opacity="0.3" />
      
      {/* Flaky Layers */}
      <path d="M15 45 C20 40 30 35 50 35 C70 35 80 40 85 45" />
      <path d="M23 38 C30 30 40 25 50 25 C60 25 70 30 77 38" />
      <path d="M32 28 C38 20 45 18 50 18 C55 18 62 20 68 28" />
      
      {/* Main Crescent Shell Outline */}
      <path d="M10 50 C20 48 35 44 50 44 C65 44 80 48 90 50 C95 45 85 25 70 15 C55 8 45 8 30 15 C15 25 5 45 10 50 Z" />
      
      {/* Details */}
      <path d="M45 44 L45 54 M55 44 L55 54" strokeWidth="1.5" />
    </svg>
  );
};

// Hand-drawn Plant/Flower sketch
export const CozyPlantSketch: React.FC<{ className?: string }> = ({ className = "w-24 h-24" }) => {
  return (
    <svg 
      viewBox="0 0 80 100" 
      fill="none" 
      stroke="currentColor" 
      strokeWidth="2" 
      strokeLinecap="round" 
      strokeLinejoin="round" 
      className={`${className}`}
      style={{ filter: "url(#hand-drawn)" }}
    >
      {/* Pot */}
      <path d="M25 65 L55 65 L50 90 L30 90 Z" fill="#FAF8F5" />
      <path d="M22 65 L58 65" strokeWidth="3" />
      
      {/* Stems & Leaves */}
      {/* Center Stem */}
      <path d="M40 65 Q40 30 35 15" stroke="#5B7065" strokeWidth="2.5" />
      <path d="M35 15 C30 12 25 18 35 25 C45 32 40 20 35 15 Z" fill="#5B7065" opacity="0.8" />
      
      {/* Left Stem */}
      <path d="M40 65 Q25 45 15 35" stroke="#5B7065" />
      <path d="M15 35 C10 32 8 38 18 42 Z" fill="#5B7065" opacity="0.8" />
      <path d="M25 52 C20 48 18 54 28 58 Z" fill="#5B7065" opacity="0.8" />
      
      {/* Right Stem */}
      <path d="M40 65 Q55 45 65 30" stroke="#5B7065" />
      <path d="M65 30 C70 27 72 33 62 37 Z" fill="#5B7065" opacity="0.8" />
      <path d="M52 48 C57 44 59 50 49 54 Z" fill="#5B7065" opacity="0.8" />
    </svg>
  );
};
