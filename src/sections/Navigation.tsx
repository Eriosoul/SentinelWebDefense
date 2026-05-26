import { useEffect, useState } from 'react';
import { useAppState } from '../context/AppContext';
import DecryptText from '../components/DecryptText';
import { Sun, Moon } from 'lucide-react';

export default function Navigation() {
  const [scrolled, setScrolled] = useState(false);
  const { state, theme, toggleTheme } = useAppState();
  const { siteConfig, navigationConfig } = state;

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 80);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    const el = document.querySelector(href);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  if (!siteConfig.brandName && navigationConfig.links.length === 0) {
    return null;
  }

  const isDark = theme === 'dark';

  return (
    <nav
      className="fixed top-0 left-0 right-0 z-50 flex items-center justify-between transition-all duration-500"
      style={{
        height: 80,
        padding: '0 5vw',
        backgroundColor: scrolled 
          ? (isDark ? 'rgba(10, 10, 10, 0.95)' : 'rgba(246, 245, 240, 0.95)') 
          : 'transparent',
        backdropFilter: scrolled ? 'blur(8px)' : 'none',
        borderBottom: scrolled 
          ? (isDark ? '1px solid rgba(255, 255, 255, 0.05)' : '1px solid rgba(0, 0, 0, 0.08)') 
          : 'none',
      }}
    >
      <a
        href="#hero"
        onClick={(e) => handleClick(e, '#hero')}
        className="no-underline font-mono transition-colors duration-300"
        style={{
          fontSize: 18,
          fontWeight: 400,
          letterSpacing: '-0.5px',
          color: isDark ? '#ffffff' : '#1b1c1d'
        }}
      >
        <DecryptText text={siteConfig.brandName} />
      </a>

      <div className="flex items-center gap-6 md:gap-10">
        <div className="hidden md:flex items-center" style={{ gap: 40 }}>
          {navigationConfig.links.map((link) => {
            const targetHref = link.label.toLowerCase().includes('contacto') ? '#contacto' : link.href;
            return (
              <a
                key={link.label}
                href={targetHref}
                onClick={(e) => handleClick(e, targetHref)}
                className="nav-link"
                style={{
                  color: isDark ? '#dadada' : '#1b1c1d'
                }}
              >
                {link.label}
              </a>
            );
          })}
        </div>

        {/* Tactical sliding theme toggle switch */}
        <button
          onClick={toggleTheme}
          className="flex items-center justify-between p-1 rounded-full w-14 h-7 border border-[#c8aa82]/30 bg-black/20 dark:bg-black/60 backdrop-blur-md cursor-pointer transition-all duration-300 relative overflow-hidden shrink-0"
          title={isDark ? 'Cambiar a Modo Claro (Sand-Dune)' : 'Cambiar a Modo Oscuro (Command-Black)'}
        >
          {/* Animated slider pill */}
          <div 
            className="absolute top-[2px] bottom-[2px] w-6 h-6 rounded-full bg-[#c8aa82] shadow-[0_0_8px_rgba(200,170,130,0.5)] transition-all duration-300"
            style={{
              left: isDark ? 'calc(100% - 26px)' : '2px'
            }}
          />
          <Sun size={12} className={`z-10 ml-1.5 transition-colors duration-300 ${!isDark ? 'text-black font-bold' : 'text-[#c8aa82]/40'}`} />
          <Moon size={12} className={`z-10 mr-1.5 transition-colors duration-300 ${isDark ? 'text-black font-bold' : 'text-[#c8aa82]/40'}`} />
        </button>

        {navigationConfig.ctaText && (
          <a
            href="#contacto"
            onClick={(e) => handleClick(e, '#contacto')}
            className="nav-link hidden md:inline-block"
            style={{
              color: isDark ? '#dadada' : '#1b1c1d'
            }}
          >
            {navigationConfig.ctaText}
          </a>
        )}
      </div>
    </nav>
  );
}


