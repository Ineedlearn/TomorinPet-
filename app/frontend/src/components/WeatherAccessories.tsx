import React from 'react';
import type { AccessoryType } from '../lib/weatherConfig';

interface AccessoryProps {
  type: AccessoryType;
  className?: string;
}

// SVG配件组件
const Sunglasses: React.FC<{ className?: string }> = ({ className }) => (
  <svg className={className} viewBox="0 0 120 40" fill="none" xmlns="http://www.w3.org/2000/svg">
    <rect x="5" y="8" width="42" height="26" rx="13" fill="#1a1a2e" stroke="#fbbf24" strokeWidth="3"/>
    <rect x="73" y="8" width="42" height="26" rx="13" fill="#1a1a2e" stroke="#fbbf24" strokeWidth="3"/>
    <line x1="47" y1="21" x2="73" y2="21" stroke="#fbbf24" strokeWidth="3"/>
    <line x1="5" y1="21" x2="0" y2="18" stroke="#fbbf24" strokeWidth="3"/>
    <line x1="115" y1="21" x2="120" y2="18" stroke="#fbbf24" strokeWidth="3"/>
    <ellipse cx="26" cy="21" rx="10" ry="8" fill="#312e81" opacity="0.6"/>
    <ellipse cx="94" cy="21" rx="10" ry="8" fill="#312e81" opacity="0.6"/>
  </svg>
);

const Umbrella: React.FC<{ className?: string }> = ({ className }) => (
  <svg className={className} viewBox="0 0 80 100" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M40 5 Q5 5 5 40 Q5 5 40 5 Q75 5 75 40 Q75 5 40 5Z" fill="#38bdf8" stroke="#0ea5e9" strokeWidth="2"/>
    <path d="M5 40 Q22 25 40 40 Q58 25 75 40" fill="#38bdf8" stroke="#0ea5e9" strokeWidth="2"/>
    <line x1="40" y1="40" x2="40" y2="90" stroke="#94a3b8" strokeWidth="3" strokeLinecap="round"/>
    <path d="M40 90 Q40 100 30 100" stroke="#94a3b8" strokeWidth="3" fill="none" strokeLinecap="round"/>
    <path d="M10 40 Q22 30 40 40" fill="#7dd3fc" opacity="0.5"/>
    <path d="M40 40 Q58 30 70 40" fill="#7dd3fc" opacity="0.5"/>
  </svg>
);

const Scarf: React.FC<{ className?: string }> = ({ className }) => (
  <svg className={className} viewBox="0 0 120 50" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M10 15 Q60 5 110 15 Q110 30 60 35 Q10 30 10 15Z" fill="#ef4444" stroke="#dc2626" strokeWidth="1.5"/>
    <path d="M80 30 Q85 35 80 45 Q75 50 70 45 L72 30Z" fill="#ef4444" stroke="#dc2626" strokeWidth="1.5"/>
    <line x1="20" y1="18" x2="100" y2="18" stroke="#fca5a5" strokeWidth="2" opacity="0.5"/>
    <line x1="15" y1="24" x2="105" y2="24" stroke="#fca5a5" strokeWidth="2" opacity="0.5"/>
  </svg>
);

const WinterHat: React.FC<{ className?: string }> = ({ className }) => (
  <svg className={className} viewBox="0 0 100 80" fill="none" xmlns="http://www.w3.org/2000/svg">
    <ellipse cx="50" cy="65" rx="48" ry="14" fill="#7c3aed" stroke="#6d28d9" strokeWidth="2"/>
    <path d="M15 65 Q20 20 50 5 Q80 20 85 65Z" fill="#8b5cf6" stroke="#7c3aed" strokeWidth="2"/>
    <circle cx="50" cy="5" r="8" fill="#f9a8d4" stroke="#ec4899" strokeWidth="1.5"/>
    <line x1="20" y1="45" x2="80" y2="45" stroke="#a78bfa" strokeWidth="3" opacity="0.6"/>
    <line x1="18" y1="55" x2="82" y2="55" stroke="#a78bfa" strokeWidth="3" opacity="0.6"/>
  </svg>
);

const Fan: React.FC<{ className?: string }> = ({ className }) => (
  <svg className={className} viewBox="0 0 80 100" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M40 60 L10 10 Q40 0 70 10 Z" fill="#fde68a" stroke="#fbbf24" strokeWidth="1.5"/>
    <path d="M40 60 L5 45 Q0 15 30 5 Z" fill="#fcd34d" stroke="#f59e0b" strokeWidth="1.5" opacity="0.8"/>
    <path d="M40 60 L75 45 Q80 15 50 5 Z" fill="#fde68a" stroke="#fbbf24" strokeWidth="1.5" opacity="0.8"/>
    <line x1="40" y1="60" x2="40" y2="95" stroke="#92400e" strokeWidth="4" strokeLinecap="round"/>
    <circle cx="40" cy="60" r="5" fill="#f59e0b"/>
    <line x1="20" y1="30" x2="60" y2="30" stroke="#fef3c7" strokeWidth="1" opacity="0.6"/>
    <line x1="15" y1="45" x2="65" y2="45" stroke="#fef3c7" strokeWidth="1" opacity="0.6"/>
  </svg>
);

const Raincoat: React.FC<{ className?: string }> = ({ className }) => (
  <svg className={className} viewBox="0 0 100 80" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M20 10 L10 30 L25 30 L25 75 L75 75 L75 30 L90 30 L80 10 Q60 0 50 5 Q40 0 20 10Z" 
          fill="#0ea5e9" stroke="#0284c7" strokeWidth="2"/>
    <path d="M20 10 Q30 20 50 20 Q70 20 80 10" fill="none" stroke="#38bdf8" strokeWidth="2"/>
    <circle cx="50" cy="35" r="4" fill="#0284c7"/>
    <circle cx="50" cy="48" r="4" fill="#0284c7"/>
    <circle cx="50" cy="61" r="4" fill="#0284c7"/>
  </svg>
);

const Earmuffs: React.FC<{ className?: string }> = ({ className }) => (
  <svg className={className} viewBox="0 0 120 50" fill="none" xmlns="http://www.w3.org/2000/svg">
    <circle cx="15" cy="25" r="14" fill="#f9a8d4" stroke="#ec4899" strokeWidth="2"/>
    <circle cx="105" cy="25" r="14" fill="#f9a8d4" stroke="#ec4899" strokeWidth="2"/>
    <path d="M15 12 Q60 0 105 12" fill="none" stroke="#ec4899" strokeWidth="4" strokeLinecap="round"/>
    <circle cx="15" cy="25" r="8" fill="#fce7f3"/>
    <circle cx="105" cy="25" r="8" fill="#fce7f3"/>
  </svg>
);

interface WeatherAccessoriesProps {
  accessories: AccessoryType[];
  weatherType: string;
}

const WeatherAccessories: React.FC<WeatherAccessoriesProps> = ({ accessories, weatherType }) => {
  const renderAccessory = (type: AccessoryType, index: number) => {
    switch (type) {
      case 'sunglasses':
        return (
          <div key={index} className="absolute" style={{ top: '22%', left: '50%', transform: 'translateX(-50%)', width: '55%', zIndex: 10 }}>
            <Sunglasses className="w-full h-auto drop-shadow-lg" />
          </div>
        );
      case 'umbrella':
        return (
          <div key={index} className="absolute" style={{ top: '-30%', right: '-15%', width: '45%', zIndex: 5 }}>
            <Umbrella className="w-full h-auto drop-shadow-lg animate-sway" />
          </div>
        );
      case 'scarf':
        return (
          <div key={index} className="absolute" style={{ top: '38%', left: '50%', transform: 'translateX(-50%)', width: '80%', zIndex: 10 }}>
            <Scarf className="w-full h-auto drop-shadow-lg" />
          </div>
        );
      case 'hat':
        return (
          <div key={index} className="absolute" style={{ top: '-18%', left: '50%', transform: 'translateX(-50%)', width: '65%', zIndex: 10 }}>
            <WinterHat className="w-full h-auto drop-shadow-lg" />
          </div>
        );
      case 'fan':
        return (
          <div key={index} className="absolute" style={{ bottom: '5%', right: '-10%', width: '35%', zIndex: 10 }}>
            <Fan className="w-full h-auto drop-shadow-lg animate-fan" />
          </div>
        );
      case 'raincoat':
        return (
          <div key={index} className="absolute" style={{ bottom: '0%', left: '50%', transform: 'translateX(-50%)', width: '85%', zIndex: 3 }}>
            <Raincoat className="w-full h-auto drop-shadow-lg" />
          </div>
        );
      case 'earmuffs':
        return (
          <div key={index} className="absolute" style={{ top: '8%', left: '50%', transform: 'translateX(-50%)', width: '90%', zIndex: 10 }}>
            <Earmuffs className="w-full h-auto drop-shadow-lg" />
          </div>
        );
      default:
        return null;
    }
  };

  return (
    <>
      {accessories.filter(a => a !== 'none').map((accessory, index) => renderAccessory(accessory, index))}
    </>
  );
};

export default WeatherAccessories;