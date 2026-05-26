import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { useAppState } from '../context/AppContext';
import DecryptText from '../components/DecryptText';

export default function CinematicVision() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const textRef = useRef<HTMLHeadingElement>(null);
  const { state, isAdmin, theme } = useAppState();
  const { architectureConfig } = state;
  const isDark = theme === 'dark';

  useEffect(() => {
    const section = sectionRef.current;
    const text = textRef.current;
    if (!section || !text) return;

    gsap.set(text, { opacity: 0, y: 40 });

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            gsap.to(text, {
              opacity: 1,
              y: 0,
              duration: 1.2,
              ease: 'power3.out',
            });
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.3 }
    );

    observer.observe(section);

    return () => observer.disconnect();
  }, []);

  if (!architectureConfig.sectionLabel && !architectureConfig.title) {
    return null;
  }

  return (
    <section
      id="cinematic"
      ref={sectionRef}
      style={{
        padding: '150px 5vw 80px',
        background: isDark ? '#0a0a0a' : '#f6f5f0',
        position: 'relative',
        zIndex: 2,
        transition: 'background 0.5s ease',
      }}
    >
      <div style={{ maxWidth: 1400, margin: '0 auto' }}>
        {architectureConfig.sectionLabel && (
          <div
            className="mb-6 flex items-center justify-between"
            style={{
              fontFamily: "'Inter', sans-serif",
              fontSize: 12,
              fontWeight: 300,
              letterSpacing: '3px',
              textTransform: 'uppercase',
              color: isDark ? '#dadada' : '#1b1c1d',
              opacity: 0.6,
            }}
          >
            <span><DecryptText text={architectureConfig.sectionLabel} /></span>

            {isAdmin && (
              <span 
                className="px-2 py-0.5 rounded text-[10px]"
                style={{ 
                  background: 'rgba(200, 170, 130, 0.2)', 
                  color: 'rgba(200, 170, 130, 1)',
                  border: '1px dashed rgba(200, 170, 130, 0.5)'
                }}
              >
                Editable en Panel
              </span>
            )}
          </div>
        )}
        <div
          className="mb-16"
          style={{
            width: '100%',
            height: 1,
            background: isDark ? 'rgba(255, 255, 255, 0.1)' : 'rgba(0, 0, 0, 0.08)',
          }}
        />

        <div className="relative">
          {architectureConfig.videoPath && (
            <div
              className="relative overflow-hidden"
              style={{
                width: '100%',
                maxWidth: '80vw',
                margin: '0 auto',
                aspectRatio: '21/9',
              }}
            >
              <video
                ref={videoRef}
                src={architectureConfig.videoPath}
                autoPlay
                muted
                loop
                playsInline
                className="w-full h-full object-cover"
                style={{ display: 'block' }}
              />
            </div>
          )}

          <div
            ref={textRef}
            className={`flex flex-col md:flex-row md:items-center relative ${isAdmin ? 'border border-dashed border-amber-500/20 p-4 rounded-xl' : ''}`}
            style={{ marginTop: 160, gap: '60px' }}
          >
            {isAdmin && (
              <span 
                className="absolute -top-3 left-4 px-1.5 py-0.5 rounded font-mono text-[8px] uppercase tracking-wider"
                style={{
                  background: 'rgba(200, 170, 130, 0.9)',
                  color: '#000000',
                }}
              >
                Textos de Tecnología
              </span>
            )}

            {architectureConfig.title && (
              <h2
                style={{
                  fontFamily: "'EB Garamond', serif",
                  fontWeight: 400,
                  fontSize: 'clamp(32px, 4vw, 64px)',
                  lineHeight: 1.15,
                  letterSpacing: '-1px',
                  color: isDark ? '#ffffff' : '#1b1c1d',
                  margin: 0,
                  flex: '0 0 50%',
                  textWrap: 'balance',
                }}
              >
                {architectureConfig.title}
              </h2>
            )}
            {architectureConfig.description && (
              <p
                style={{
                  fontFamily: "'Inter', sans-serif",
                  fontWeight: 200,
                  fontSize: 17,
                  lineHeight: 1.85,
                  color: isDark ? '#dadada' : '#4a4b4c',
                  margin: 0,
                  flex: '1 1 50%',
                  textWrap: 'pretty',
                }}
              >
                {architectureConfig.description}
              </p>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}

