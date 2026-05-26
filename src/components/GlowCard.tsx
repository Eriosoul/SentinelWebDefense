import React, { useRef, useState } from 'react';
import { useAppState } from '../context/AppContext';

interface GlowCardProps {
  children: React.ReactNode;
  className?: string;
  onClick?: () => void;
  style?: React.CSSProperties;
}

export default function GlowCard({ children, className = '', onClick, style = {} }: GlowCardProps) {
  const cardRef = useRef<HTMLDivElement>(null);
  const [coords, setCoords] = useState({ x: 0, y: 0 });
  const [isFocused, setIsFocused] = useState(false);
  const { theme } = useAppState();
  const isDark = theme === 'dark';

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (cardRef.current) {
      const rect = cardRef.current.getBoundingClientRect();
      setCoords({
        x: e.clientX - rect.left,
        y: e.clientY - rect.top
      });
    }
  };

  return (
    <div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseEnter={() => setIsFocused(true)}
      onMouseLeave={() => setIsFocused(false)}
      onClick={onClick}
      className={`relative overflow-hidden rounded-xl border backdrop-blur-md transition-all duration-300 ${
        isDark 
          ? 'border-white/5 bg-[#0e0e0e]/40 hover:border-white/10' 
          : 'border-black/5 bg-[#eceae0]/40 hover:border-black/10'
      } ${className}`}
      style={{
        ...style,
        cursor: onClick ? 'pointer' : 'default',
        boxShadow: isFocused 
          ? (isDark 
              ? '0 12px 40px rgba(0, 0, 0, 0.4), inset 0 0 20px rgba(255, 255, 255, 0.02)' 
              : '0 12px 40px rgba(0, 0, 0, 0.06), inset 0 0 20px rgba(0, 0, 0, 0.005)') 
          : (isDark 
              ? '0 8px 32px rgba(0, 0, 0, 0.3)' 
              : '0 8px 32px rgba(0, 0, 0, 0.02)'),
        transition: 'all 0.4s ease',
      }}
    >
      {/* Background glowing spot */}
      <div
        className="absolute pointer-events-none transition-opacity duration-500 rounded-full"
        style={{
          width: 300,
          height: 300,
          left: coords.x - 150,
          top: coords.y - 150,
          background: isDark 
            ? 'radial-gradient(circle, rgba(200, 170, 130, 0.07) 0%, rgba(200, 170, 130, 0.01) 50%, transparent 100%)'
            : 'radial-gradient(circle, rgba(181, 146, 101, 0.12) 0%, rgba(181, 146, 101, 0.02) 50%, transparent 100%)',
          opacity: isFocused ? 1 : 0,
          zIndex: 0
        }}
      />

      {/* Border glowing spot */}
      <div
        className="absolute inset-0 pointer-events-none rounded-xl"
        style={{
          border: '1px solid transparent',
          background: isDark 
            ? `radial-gradient(150px circle at ${coords.x}px ${coords.y}px, rgba(200, 170, 130, 0.25) 0%, transparent 100%)`
            : `radial-gradient(150px circle at ${coords.x}px ${coords.y}px, rgba(181, 146, 101, 0.35) 0%, transparent 100%)`,
          WebkitMaskImage: 'linear-gradient(#fff, #fff) padding-box, linear-gradient(#fff, #fff) border-box',
          WebkitMaskComposite: 'xor',
          maskComposite: 'exclude',
          opacity: isFocused ? 0.8 : 0,
          zIndex: 1,
          transition: 'opacity 0.4s ease'
        }}
      />

      <div className="relative z-10 w-full h-full">
        {children}
      </div>
    </div>
  );
}
