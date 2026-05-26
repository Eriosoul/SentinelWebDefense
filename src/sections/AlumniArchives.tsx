import { useEffect, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import gsap from 'gsap';
import { useAppState, slugify } from '../context/AppContext';
import GlowCard from '../components/GlowCard';
import DecryptText from '../components/DecryptText';

interface ProjectCardProps {
  project: any;
  index: number;
  innerRef: (el: HTMLDivElement | null) => void;
  onClick: () => void;
}

function ProjectCard({ project, innerRef, onClick }: ProjectCardProps) {
  const [isHovered, setIsHovered] = useState(false);
  const { theme } = useAppState();
  const isDark = theme === 'dark';

  return (
    <div
      ref={innerRef}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      className="w-full h-full"
    >
      <GlowCard
        onClick={onClick}
        className="p-5 flex flex-col h-full backdrop-blur-md transition-all duration-300"
      >
        <div
          className={`relative overflow-hidden mb-4 rounded-lg ${isDark ? 'bg-white/5' : 'bg-black/5'}`}
          style={{ aspectRatio: '1/1' }}
        >
          {project.image ? (
            <img
              src={project.image}
              alt={project.title}
              className="w-full h-full object-cover transition-all duration-700"
              style={{
                opacity: isHovered ? 1 : (isDark ? 0.45 : 0.75),
                filter: isHovered ? 'grayscale(0%) brightness(1.1)' : 'grayscale(100%)',
                transform: isHovered ? 'scale(1.05)' : 'scale(1)',
              }}
              loading="lazy"
            />
          ) : (
            <div className={`w-full h-full flex items-center justify-center font-mono text-[10px] ${isDark ? 'text-white/20' : 'text-black/20'}`}>
              SIN IMAGEN
            </div>
          )}
        </div>
        <h4
          style={{
            fontFamily: "'EB Garamond', serif",
            fontWeight: 400,
            fontSize: 18,
            color: isDark ? '#ffffff' : '#1b1c1d',
            margin: '0 0 6px 0',
            lineHeight: 1.3,
          }}
        >
          <DecryptText scrambled={!isHovered} text={project.title} />
        </h4>
        <div className="flex items-center justify-between mt-auto pt-2">
          <span
            style={{
              fontFamily: "'Inter', sans-serif",
              fontWeight: 200,
              fontSize: 12,
              color: isDark ? '#dadada' : '#4a4b4c',
              opacity: 0.6,
            }}
          >
            {project.discipline}
          </span>
          <span
            style={{
              fontFamily: "'Fira Code', monospace",
              fontWeight: 400,
              fontSize: 11,
              color: isDark ? '#dadada' : '#4a4b4c',
              opacity: 0.4,
            }}
          >
            {project.year}
          </span>
        </div>
      </GlowCard>
    </div>
  );
}

export default function AlumniArchives() {
  const navigate = useNavigate();
  const gridRef = useRef<HTMLDivElement>(null);
  const itemRefs = useRef<(HTMLDivElement | null)[]>([]);
  const { state, isAdmin, theme } = useAppState();
  const { researchConfig } = state;
  const isDark = theme === 'dark';

  useEffect(() => {
    const items = itemRefs.current.filter(Boolean) as HTMLDivElement[];

    items.forEach((item) => {
      gsap.set(item, { opacity: 1, y: 0 }); // Default state
    });

    items.forEach((item) => {
      gsap.set(item, { opacity: 0, y: 30 });
    });

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const idx = items.indexOf(entry.target as HTMLDivElement);
            gsap.to(entry.target, {
              opacity: 1,
              y: 0,
              duration: 0.8,
              delay: (idx % 4) * 0.1,
              ease: 'power2.out',
            });
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.05 }
    );

    items.forEach((item) => observer.observe(item));

    return () => observer.disconnect();
  }, [researchConfig.projects.length]);

  if (!researchConfig.sectionLabel && researchConfig.projects.length === 0) {
    return null;
  }

  return (
    <section
      id="alumni"
      style={{
        padding: '150px 5vw',
        background: isDark ? '#0a0a0a' : '#f6f5f0',
        position: 'relative',
        zIndex: 2,
        transition: 'background 0.5s ease',
      }}
    >
      <div style={{ maxWidth: 1400, margin: '0 auto' }}>
        {researchConfig.sectionLabel && (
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
            <span><DecryptText text={researchConfig.sectionLabel} /></span>
            {isAdmin && (
              <span 
                className="px-2 py-0.5 rounded text-[10px]"
                style={{ 
                  background: 'rgba(200, 170, 130, 0.2)', 
                  color: 'rgba(200, 170, 130, 1)',
                  border: '1px dashed rgba(200, 170, 130, 0.5)'
                }}
              >
                Catálogo (Editable en Panel)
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

        <div
          ref={gridRef}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6"
        >
          {researchConfig.projects.map((project, i) => {
            const slug = project.slug || slugify(project.title);
            return (
              <ProjectCard
                key={`${project.title}-${i}`}
                project={project}
                index={i}
                innerRef={(el) => { itemRefs.current[i] = el; }}
                onClick={() => {
                  navigate(`/catalog/${slug}`);
                  window.scrollTo(0, 0);
                }}
              />
            );
          })}
        </div>
      </div>
    </section>
  );
}
