import { useAppState } from '../context/AppContext';

export default function Footer() {
  const { state, isAdmin, loginAdmin, theme } = useAppState();
  const { footerConfig } = state;
  const isDark = theme === 'dark';

  if (!footerConfig.heading && footerConfig.columns.length === 0) {
    return null;
  }

  const handleAdminAccess = (e: React.MouseEvent) => {
    e.preventDefault();
    if (isAdmin) {
      alert("Ya tienes sesión de administrador activa. Abre el panel flotante en la esquina inferior derecha.");
    } else {
      const pass = prompt("Ingrese contraseña de administrador:");
      if (pass !== null) {
        if (loginAdmin(pass)) {
          alert("Acceso de administrador concedido. Panel desbloqueado.");
        } else {
          alert("Contraseña incorrecta.");
        }
      }
    }
  };

  return (
    <footer
      id="footer"
      style={{
        padding: '150px 5vw 60px',
        background: isDark ? '#0a0a0a' : '#eceae0',
        position: 'relative',
        zIndex: 2,
        borderTop: isDark ? '1px solid rgba(255, 255, 255, 0.1)' : '1px solid rgba(0, 0, 0, 0.08)',
        transition: 'background 0.5s ease, border-top 0.5s ease',
      }}
    >
      <div style={{ maxWidth: 1400, margin: '0 auto' }}>
        {footerConfig.heading && (
          <h2
            style={{
              fontFamily: "'EB Garamond', serif",
              fontWeight: 400,
              fontSize: 'clamp(40px, 5vw, 80px)',
              lineHeight: 1.1,
              letterSpacing: '-1.44px',
              color: isDark ? '#ffffff' : '#1b1c1d',
              marginBottom: 80,
            }}
          >
            {footerConfig.heading}
          </h2>
        )}

        {footerConfig.columns.length > 0 && (
          <div
            className="grid grid-cols-1 md:grid-cols-2"
            style={{ gap: 60, marginBottom: 120 }}
          >
            {footerConfig.columns.map((column, colIndex) => (
              <div key={colIndex} className="flex flex-col" style={{ gap: 16 }}>
                {column.title && (
                  <span
                    style={{
                      fontFamily: "'Inter', sans-serif",
                      fontSize: 12,
                      fontWeight: 300,
                      letterSpacing: '3px',
                      textTransform: 'uppercase',
                      color: isDark ? '#dadada' : '#1b1c1d',
                      opacity: 0.4,
                      marginBottom: 8,
                    }}
                  >
                    {column.title}
                  </span>
                )}
                {column.links.map((link) => {
                  let href = "#";
                  if (link.toLowerCase().includes("contacto")) href = "#contacto";
                  else if (
                    link.toLowerCase().includes("producto") || 
                    link.toLowerCase().includes("sensor") || 
                    link.toLowerCase().includes("radar") || 
                    link.toLowerCase().includes("visión")
                  ) {
                    href = "#curriculum";
                  }

                  return (
                    <a
                      key={link}
                      href={href}
                      onClick={(e) => {
                        if (href !== "#") {
                          e.preventDefault();
                          document.querySelector(href)?.scrollIntoView({ behavior: 'smooth' });
                        }
                      }}
                      className="nav-link"
                      style={{ width: 'fit-content', color: isDark ? '#dadada' : '#1b1c1d' }}
                    >
                      {link}
                    </a>
                  );
                })}
              </div>
            ))}
          </div>
        )}

        <div
          className="flex flex-col md:flex-row items-start md:items-center justify-between"
          style={{
            paddingTop: 24,
            borderTop: isDark ? '1px solid rgba(255, 255, 255, 0.06)' : '1px solid rgba(0, 0, 0, 0.06)',
            gap: 16,
          }}
        >
          {footerConfig.copyright && (
            <span
              style={{
                fontFamily: "'Inter', sans-serif",
                fontWeight: 200,
                fontSize: 12,
                color: isDark ? '#dadada' : '#4a4b4c',
                opacity: 0.4,
              }}
            >
              {footerConfig.copyright}
            </span>
          )}
          <div className="flex flex-wrap items-center gap-x-6 gap-y-2">
            {footerConfig.bottomLinks.length > 0 && (
              <div className="flex items-center" style={{ gap: 24 }}>
                {footerConfig.bottomLinks.map((bottomLink) => (
                  <a
                    key={bottomLink.label}
                    href={bottomLink.href || '#'}
                    style={{
                      fontFamily: "'Inter', sans-serif",
                      fontWeight: 200,
                      fontSize: 12,
                      color: isDark ? '#dadada' : '#4a4b4c',
                      opacity: 0.4,
                      textDecoration: 'none',
                      transition: 'opacity 0.3s',
                    }}
                    onMouseEnter={(e) => { (e.target as HTMLElement).style.opacity = '0.8'; }}
                    onMouseLeave={(e) => { (e.target as HTMLElement).style.opacity = '0.4'; }}
                  >
                    {bottomLink.label}
                  </a>
                ))}
              </div>
            )}
            
            {/* Discrete Admin Link */}
            <a
              href="#admin"
              onClick={handleAdminAccess}
              style={{
                fontFamily: "'Inter', sans-serif",
                fontWeight: 200,
                fontSize: 11,
                color: isDark ? 'rgba(200, 170, 130, 0.4)' : 'rgba(160, 110, 50, 0.5)',
                textDecoration: 'none',
                transition: 'color 0.3s',
                cursor: 'pointer'
              }}
              onMouseEnter={(e) => { (e.target as HTMLElement).style.color = isDark ? 'rgba(200, 170, 130, 0.8)' : 'rgba(160, 110, 50, 0.9)'; }}
              onMouseLeave={(e) => { (e.target as HTMLElement).style.color = isDark ? 'rgba(200, 170, 130, 0.4)' : 'rgba(160, 110, 50, 0.5)'; }}
            >
              {isAdmin ? "[Administrador Activo]" : "[Acceso Admin]"}
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}

