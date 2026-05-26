import { useRef, useEffect, useState } from 'react';
import AmberCascades from './AmberCascades';
import LiquidGlassButton from '../components/LiquidGlassButton';
import { useAppState } from '../context/AppContext';
import DecryptText from '../components/DecryptText';

export default function Hero() {
  const titleRef = useRef<HTMLHeadingElement>(null);
  const [titleWidth, setTitleWidth] = useState<number>(0);
  const { state, isAdmin, theme } = useAppState();
  const { heroConfig } = state;
  const isDark = theme === 'dark';

  useEffect(() => {
    const measure = () => {
      if (titleRef.current) setTitleWidth(titleRef.current.offsetWidth);
    };
    measure();
    window.addEventListener('resize', measure);
    return () => window.removeEventListener('resize', measure);
  }, []);

  if (!heroConfig.title) {
    return null;
  }

  return (
    <section
      id="hero"
      className="relative w-full overflow-hidden"
      style={{ height: '100vh' }}
    >
      <AmberCascades />
      <div
        className="relative z-10 flex flex-col justify-between pointer-events-none"
        style={{
          height: '100%',
          padding: '28vh 5vw 8vh',
        }}
      >
        <div className={`relative ${isAdmin ? 'border border-dashed border-amber-500/30 p-4 rounded-xl max-w-fit' : ''}`}>
          {isAdmin && (
            <span 
              className="absolute -top-3 left-4 px-2 py-0.5 rounded font-mono text-[9px] uppercase tracking-wider"
              style={{
                background: 'rgba(200, 170, 130, 0.9)',
                color: '#000000',
                border: '1px solid rgba(255, 255, 255, 0.2)'
              }}
            >
              Héroe Principal (Editable)
            </span>
          )}
          
          <h1
            ref={titleRef}
            style={{
              fontFamily: "'GeistMono', monospace",
              fontWeight: 400,
              fontSize: 'clamp(48px, 6vw, 96px)',
              lineHeight: 1.0,
              letterSpacing: '-3px',
              color: isDark ? '#ffffff' : '#1b1c1d',
              textShadow: isDark ? '0 4px 24px rgba(0,0,0,0.8)' : '0 2px 10px rgba(0,0,0,0.05)',
              marginBottom: 'clamp(32px, 4vw, 56px)',
              width: 'fit-content',
            }}
          >
            <DecryptText text={heroConfig.title} />
          </h1>
          {heroConfig.subtitleLine1 && (
            <p
              style={{
                fontFamily: "'GeistMono', monospace",
                fontWeight: 200,
                fontSize: 'clamp(15px, 1.5vw, 22px)',
                lineHeight: 1.7,
                letterSpacing: '-0.3px',
                color: isDark ? '#ffffff' : '#2d2f31',
                margin: '0 0 12px 0',
                width: titleWidth || 'auto',
                maxWidth: '100%',
                textShadow: isDark ? '0 2px 12px rgba(0,0,0,0.6)' : 'none',
              }}
            >
              {heroConfig.subtitleLine1}
            </p>
          )}
          {heroConfig.subtitleLine2 && (
            <p
              style={{
                fontFamily: "'GeistMono', monospace",
                fontWeight: 200,
                fontSize: 'clamp(15px, 1.5vw, 22px)',
                lineHeight: 1.7,
                letterSpacing: '-0.3px',
                color: isDark ? '#ffffff' : '#2d2f31',
                margin: 0,
                width: titleWidth || 'auto',
                maxWidth: '100%',
                textShadow: isDark ? '0 2px 12px rgba(0,0,0,0.6)' : 'none',
              }}
            >
              {heroConfig.subtitleLine2}
            </p>
          )}
        </div>

        {heroConfig.ctaText && (
          <div style={{ display: 'flex', justifyContent: 'center' }} className="pointer-events-auto">
            <LiquidGlassButton
              onClick={() => {
                document.querySelector('#curriculum')?.scrollIntoView({ behavior: 'smooth' });
              }}
            >
              {heroConfig.ctaText}
            </LiquidGlassButton>
          </div>
        )}
      </div>
    </section>
  );
}

