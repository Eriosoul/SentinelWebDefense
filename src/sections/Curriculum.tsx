import { useEffect, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import gsap from 'gsap';
import { useAppState } from '../context/AppContext';
import DecryptText from '../components/DecryptText';

export default function Curriculum() {
  const navigate = useNavigate();
  const { state, isAdmin, theme } = useAppState();
  const { capabilitiesConfig } = state;
  const isDark = theme === 'dark';
  
  const sectionRef = useRef<HTMLDivElement>(null);
  const itemRefs = useRef<(HTMLDivElement | null)[]>([]);
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);

  useEffect(() => {
    const items = itemRefs.current.filter(Boolean) as HTMLDivElement[];
    const observers: IntersectionObserver[] = [];

    // Reset items animation states in case length changed
    items.forEach((item) => {
      gsap.set(item, { opacity: 1, y: 0 }); // Default state
    });

    items.forEach((item, index) => {
      gsap.set(item, { opacity: 0, y: 60 });

      const observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              gsap.to(item, {
                opacity: 1,
                y: 0,
                duration: 1.0,
                delay: index * 0.15,
                ease: 'power3.out',
              });
              observer.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.1 }
      );

      observer.observe(item);
      observers.push(observer);
    });

    return () => {
      observers.forEach((o) => o.disconnect());
    };
  }, [capabilitiesConfig.items.length]);

  if (!capabilitiesConfig.sectionLabel && capabilitiesConfig.items.length === 0) {
    return null;
  }

  return (
    <section
      id="curriculum"
      ref={sectionRef}
      className="relative"
      style={{
        padding: '150px 5vw',
        minHeight: '100vh',
        background: 'transparent',
      }}
    >
      <div style={{ maxWidth: 1200, margin: '0 auto' }}>
        {capabilitiesConfig.sectionLabel && (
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
            <span><DecryptText text={capabilitiesConfig.sectionLabel} /></span>

            {isAdmin && (
              <span 
                className="px-2 py-0.5 rounded text-[10px]"
                style={{ 
                  background: 'rgba(200, 170, 130, 0.2)', 
                  color: 'rgba(200, 170, 130, 1)',
                  border: '1px dashed rgba(200, 170, 130, 0.5)'
                }}
              >
                Líneas de Producto (Editable en Panel)
              </span>
            )}
          </div>
        )}
        <div
          className="mb-20"
          style={{
            width: '100%',
            height: 1,
            background: isDark ? 'rgba(255, 255, 255, 0.1)' : 'rgba(0, 0, 0, 0.08)',
          }}
        />

        <div className="flex flex-col" style={{ gap: 100 }}>
          {capabilitiesConfig.items.map((discipline, i) => (
            <div
              key={discipline.slug}
              ref={(el) => { itemRefs.current[i] = el; }}
              className={`flex flex-col md:flex-row md:items-start relative ${isAdmin ? 'border border-dashed border-amber-500/20 p-4 rounded-xl hover:border-amber-500/50 transition-colors' : ''}`}
              style={{ gap: '40px', cursor: 'pointer' }}
              onClick={() => navigate(`/capability/${discipline.slug}`)}
              onMouseEnter={() => setHoveredIndex(i)}
              onMouseLeave={() => setHoveredIndex(null)}
            >
              {isAdmin && (
                <span 
                  className="absolute -top-3 left-4 px-1.5 py-0.5 rounded font-mono text-[8px] uppercase tracking-wider z-10"
                  style={{
                    background: 'rgba(200, 170, 130, 0.9)',
                    color: '#000000',
                  }}
                >
                  Producto #{i + 1} - Click para ver detalles y editar párrafos
                </span>
              )}

              <div style={{ flex: '0 0 70%' }}>
                <h3
                  style={{
                    fontFamily: "'EB Garamond', serif",
                    fontWeight: 400,
                    fontSize: 'clamp(40px, 5.4vw, 86.4px)',
                    lineHeight: 1.05,
                    letterSpacing: '-1.44px',
                    color: hoveredIndex === i ? 'rgba(200, 170, 130, 1)' : (isDark ? '#ffffff' : '#1b1c1d'),
                    margin: 0,
                    textWrap: 'balance',
                    transition: 'color 0.4s ease',
                  }}
                >
                  {discipline.title}
                </h3>
              </div>
              <div
                className="flex items-start"
                style={{
                  flex: '1 1 30%',
                  paddingTop: 'clamp(4px, 1vw, 16px)',
                  position: 'relative',
                  overflow: 'hidden',
                  minHeight: hoveredIndex === i ? 200 : 'auto',
                  transition: 'min-height 0.4s ease',
                }}
              >
                {/* Description text — fades out on hover */}
                <p
                  style={{
                    fontFamily: "'Inter', sans-serif",
                    fontWeight: 200,
                    fontSize: 15,
                    lineHeight: 1.8,
                    color: isDark ? '#dadada' : '#4a4b4c',
                    margin: 0,
                    textWrap: 'pretty',
                    opacity: hoveredIndex === i ? 0 : 1,
                    transition: 'opacity 0.35s ease',
                  }}
                >
                  {discipline.description}
                </p>

                {/* Image — fades in on hover */}
                {discipline.image && (
                  <img
                    src={discipline.image}
                    alt={discipline.title}
                    style={{
                      position: 'absolute',
                      inset: 0,
                      width: '100%',
                      height: '100%',
                      objectFit: 'cover',
                      opacity: hoveredIndex === i ? 1 : 0,
                      transform: hoveredIndex === i ? 'scale(1)' : 'scale(1.05)',
                      transition: 'opacity 0.45s ease, transform 0.6s cubic-bezier(0.16, 1, 0.3, 1)',
                      filter: 'grayscale(30%)',
                    }}
                    loading="lazy"
                  />
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

