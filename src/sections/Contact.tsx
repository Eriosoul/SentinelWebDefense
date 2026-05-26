import { useState } from 'react';
import { useAppState } from '../context/AppContext';
import { toast } from 'sonner';
import { Mail, Phone, MapPin, Clock, ShieldAlert, Send } from 'lucide-react';
import DecryptText from '../components/DecryptText';

export default function Contact() {
  const { state, isAdmin, theme } = useAppState();
  const { contactsConfig } = state;
  const isDark = theme === 'dark';

  const [formData, setFormData] = useState({
    name: '',
    organization: '',
    email: '',
    message: '',
    securityLevel: 'public'
  });
  const [sending, setSending] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) {
      toast.error('Por favor, complete todos los campos obligatorios.');
      return;
    }

    setSending(true);

    // Pure local tactical simulation
    setTimeout(() => {
      toast.success('Transmisión cifrada enviada con éxito.', {
        description: 'Su consulta ha sido registrada de forma segura en Sentinel Defense.',
        duration: 5000,
      });
      setFormData({
        name: '',
        organization: '',
        email: '',
        message: '',
        securityLevel: 'public'
      });
      setSending(false);
    }, 1500);
  };

  return (
    <section
      id="contacto"
      className="relative"
      style={{
        padding: '120px 5vw',
        background: isDark 
          ? 'linear-gradient(180deg, #0a0a0a 0%, #0e0e0e 100%)' 
          : 'linear-gradient(180deg, #f6f5f0 0%, #eceae0 100%)',
        position: 'relative',
        zIndex: 2,
        borderTop: isDark ? '1px solid rgba(255, 255, 255, 0.05)' : '1px solid rgba(0, 0, 0, 0.08)',
        transition: 'background 0.5s ease, border-top 0.5s ease',
      }}
    >
      <div style={{ maxWidth: 1200, margin: '0 auto' }}>
        {/* Section Header */}
        {contactsConfig.sectionLabel && (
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
            <span><DecryptText text={contactsConfig.sectionLabel} /></span>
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

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Contact Information (Left Column) */}
          <div className={`lg:col-span-5 flex flex-col gap-8 ${isAdmin ? 'border border-dashed border-amber-500/20 p-4 rounded-xl' : ''}`}>
            <div>
              <h2
                style={{
                  fontFamily: "'EB Garamond', serif",
                  fontWeight: 400,
                  fontSize: 'clamp(32px, 4vw, 56px)',
                  lineHeight: 1.1,
                  letterSpacing: '-1px',
                  color: isDark ? '#ffffff' : '#1b1c1d',
                  marginBottom: 20,
                }}
              >
                <DecryptText text="Establezcamos Contacto" />
              </h2>

              <p
                style={{
                  fontFamily: "'Inter', sans-serif",
                  fontWeight: 200,
                  fontSize: 15,
                  lineHeight: 1.7,
                  color: isDark ? '#dadada' : '#4a4b4c',
                  opacity: 0.8,
                  marginBottom: 32,
                }}
              >
                Para consultas gubernamentales, requerimientos tácticos oficiales o solicitudes de especificaciones de hardware clasificado, utilice nuestros canales directos o complete el formulario seguro.
              </p>
            </div>

            <div className="flex flex-col gap-6">
              {/* Email */}
              <div className="flex items-start gap-4">
                <div 
                  className="flex items-center justify-center rounded-lg"
                  style={{
                    width: 44,
                    height: 44,
                    background: isDark ? 'rgba(255, 255, 255, 0.03)' : 'rgba(0, 0, 0, 0.02)',
                    border: isDark ? '1px solid rgba(255, 255, 255, 0.08)' : '1px solid rgba(0, 0, 0, 0.06)',
                    color: isDark ? 'rgba(200, 170, 130, 1)' : 'rgba(160, 110, 50, 1)',
                  }}
                >
                  <Mail size={20} />
                </div>
                <div>
                  <span className={`text-[11px] block uppercase tracking-wider ${isDark ? 'text-white/40' : 'text-black/40'} mb-1`}>Correo Electrónico Directo</span>
                  <a 
                    href={`mailto:${contactsConfig.email}`} 
                    className={`hover:text-[rgba(200,170,130,1)] dark:hover:text-[rgba(200,170,130,1)] font-mono text-[14px] transition-colors duration-300 ${isDark ? 'text-white' : 'text-black'}`}
                  >
                    {contactsConfig.email}
                  </a>
                </div>
              </div>

              {/* Phone */}
              <div className="flex items-start gap-4">
                <div 
                  className="flex items-center justify-center rounded-lg"
                  style={{
                    width: 44,
                    height: 44,
                    background: isDark ? 'rgba(255, 255, 255, 0.03)' : 'rgba(0, 0, 0, 0.02)',
                    border: isDark ? '1px solid rgba(255, 255, 255, 0.08)' : '1px solid rgba(0, 0, 0, 0.06)',
                    color: isDark ? 'rgba(200, 170, 130, 1)' : 'rgba(160, 110, 50, 1)',
                  }}
                >
                  <Phone size={20} />
                </div>
                <div>
                  <span className={`text-[11px] block uppercase tracking-wider ${isDark ? 'text-white/40' : 'text-black/40'} mb-1`}>Contacto Telefónico Seguro</span>
                  <a 
                    href={`tel:${contactsConfig.phone}`} 
                    className={`hover:text-[rgba(200,170,130,1)] dark:hover:text-[rgba(200,170,130,1)] font-mono text-[14px] transition-colors duration-300 ${isDark ? 'text-white' : 'text-black'}`}
                  >
                    {contactsConfig.phone}
                  </a>
                </div>
              </div>

              {/* Address */}
              <div className="flex items-start gap-4">
                <div 
                  className="flex items-center justify-center rounded-lg"
                  style={{
                    width: 44,
                    height: 44,
                    background: isDark ? 'rgba(255, 255, 255, 0.03)' : 'rgba(0, 0, 0, 0.02)',
                    border: isDark ? '1px solid rgba(255, 255, 255, 0.08)' : '1px solid rgba(0, 0, 0, 0.06)',
                    color: isDark ? 'rgba(200, 170, 130, 1)' : 'rgba(160, 110, 50, 1)',
                  }}
                >
                  <MapPin size={20} />
                </div>
                <div>
                  <span className={`text-[11px] block uppercase tracking-wider ${isDark ? 'text-white/40' : 'text-black/40'} mb-1`}>Instalaciones Centrales</span>
                  <span className={`${isDark ? 'text-white/80' : 'text-black/80'} text-[14px]`}>
                    {contactsConfig.address}
                  </span>
                </div>
              </div>

              {/* Working Hours */}
              <div className="flex items-start gap-4">
                <div 
                  className="flex items-center justify-center rounded-lg"
                  style={{
                    width: 44,
                    height: 44,
                    background: isDark ? 'rgba(255, 255, 255, 0.03)' : 'rgba(0, 0, 0, 0.02)',
                    border: isDark ? '1px solid rgba(255, 255, 255, 0.08)' : '1px solid rgba(0, 0, 0, 0.06)',
                    color: isDark ? 'rgba(200, 170, 130, 1)' : 'rgba(160, 110, 50, 1)',
                  }}
                >
                  <Clock size={20} />
                </div>
                <div>
                  <span className={`text-[11px] block uppercase tracking-wider ${isDark ? 'text-white/40' : 'text-black/40'} mb-1`}>Horario Operativo</span>
                  <span className={`${isDark ? 'text-white/80' : 'text-black/80'} text-[14px] font-mono`}>
                    {contactsConfig.workingHours}
                  </span>
                </div>
              </div>
            </div>

            {/* Tactical Disclaimer */}
            <div 
              className="mt-6 p-4 rounded-lg flex gap-3 items-start"
              style={{
                background: isDark ? 'rgba(200, 170, 130, 0.03)' : 'rgba(200, 170, 130, 0.05)',
                border: isDark ? '1px solid rgba(200, 170, 130, 0.1)' : '1px solid rgba(200, 170, 130, 0.15)',
              }}
            >
              <ShieldAlert className="text-[rgba(200,170,130,1)] dark:text-[rgba(200,170,130,1)] shrink-0 mt-0.5" size={16} />
              <p className={`text-[12px] leading-relaxed ${isDark ? 'text-white/60' : 'text-black/60'}`}>
                <strong>Cumplimiento de Exportación ITAR/EAR:</strong> La información técnica compartida a través de estos canales puede estar sujeta a regulaciones de exportación militar. Todas las transmisiones están cifradas de extremo a extremo.
              </p>
            </div>
          </div>

          {/* Contact Form (Right Column) */}
          <div className="lg:col-span-7">
            <div 
              className="p-6 md:p-8 rounded-2xl relative overflow-hidden"
              style={{
                background: isDark ? 'rgba(255, 255, 255, 0.02)' : 'rgba(0, 0, 0, 0.015)',
                border: isDark ? '1px solid rgba(255, 255, 255, 0.05)' : '1px solid rgba(0, 0, 0, 0.06)',
                backdropFilter: 'blur(10px)',
              }}
            >
              {/* Gold decorative gradient line */}
              <div 
                className="absolute top-0 left-0 right-0"
                style={{
                  height: 2,
                  background: 'linear-gradient(90deg, transparent 0%, rgba(200, 170, 130, 0.5) 50%, transparent 100%)'
                }}
              />

              <h3 
                style={{
                  fontFamily: "'EB Garamond', serif",
                  fontSize: 24,
                  fontWeight: 400,
                  color: isDark ? '#ffffff' : '#1b1c1d',
                  marginBottom: 10,
                }}
              >
                {contactsConfig.formTitle}
              </h3>
              <p 
                style={{
                  fontFamily: "'Inter', sans-serif",
                  fontSize: 14,
                  fontWeight: 200,
                  color: isDark ? 'rgba(255, 255, 255, 0.6)' : 'rgba(0, 0, 0, 0.6)',
                  lineHeight: 1.5,
                  marginBottom: 28,
                }}
              >
                {contactsConfig.formSubtitle}
              </p>

              <form onSubmit={handleSubmit} className="flex flex-col gap-5">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                  {/* Name */}
                  <div className="flex flex-col gap-1.5">
                    <label className={`text-[11px] uppercase tracking-wider ${isDark ? 'text-white/60' : 'text-black/60'} font-mono`}>Nombre Completo *</label>
                    <input 
                      type="text"
                      required
                      value={formData.name}
                      onChange={(e) => setFormData({...formData, name: e.target.value})}
                      placeholder="Ej. Comandante A. Ferrer"
                      className={`w-full ${
                        isDark 
                          ? 'bg-white/5 border-white/10 text-white placeholder-white/20 focus:border-[rgba(200,170,130,0.5)]' 
                          : 'bg-black/5 border-black/10 text-black placeholder-black/30 focus:border-[rgba(160,110,50,0.5)]'
                      } border rounded-lg px-4 py-3 text-[14px] focus:outline-none transition-colors duration-300`}
                    />
                  </div>
                  {/* Organization */}
                  <div className="flex flex-col gap-1.5">
                    <label className={`text-[11px] uppercase tracking-wider ${isDark ? 'text-white/60' : 'text-black/60'} font-mono`}>Organización / Fuerza</label>
                    <input 
                      type="text"
                      value={formData.organization}
                      onChange={(e) => setFormData({...formData, organization: e.target.value})}
                      placeholder="Ej. Ministerio de Defensa"
                      className={`w-full ${
                        isDark 
                          ? 'bg-white/5 border-white/10 text-white placeholder-white/20 focus:border-[rgba(200,170,130,0.5)]' 
                          : 'bg-black/5 border-black/10 text-black placeholder-black/30 focus:border-[rgba(160,110,50,0.5)]'
                      } border rounded-lg px-4 py-3 text-[14px] focus:outline-none transition-colors duration-300`}
                    />
                  </div>
                </div>

                {/* Email */}
                <div className="flex flex-col gap-1.5">
                  <label className={`text-[11px] uppercase tracking-wider ${isDark ? 'text-white/60' : 'text-black/60'} font-mono`}>Correo Electrónico Operativo *</label>
                  <input 
                    type="email"
                    required
                    value={formData.email}
                    onChange={(e) => setFormData({...formData, email: e.target.value})}
                    placeholder="correo@defensa.gob.es"
                    className={`w-full ${
                      isDark 
                        ? 'bg-white/5 border-white/10 text-white placeholder-white/20 focus:border-[rgba(200,170,130,0.5)]' 
                        : 'bg-black/5 border-black/10 text-black placeholder-black/30 focus:border-[rgba(160,110,50,0.5)]'
                    } border rounded-lg px-4 py-3 text-[14px] focus:outline-none transition-colors duration-300`}
                  />
                </div>

                {/* Security Level / Topic */}
                <div className="flex flex-col gap-1.5">
                  <label className={`text-[11px] uppercase tracking-wider ${isDark ? 'text-white/60' : 'text-black/60'} font-mono`}>Nivel de Seguridad de la Consulta</label>
                  <select 
                    value={formData.securityLevel}
                    onChange={(e) => setFormData({...formData, securityLevel: e.target.value})}
                    className={`w-full ${
                      isDark 
                        ? 'bg-[#141414] border-white/10 text-white focus:border-[rgba(200,170,130,0.5)]' 
                        : 'bg-[#f0eee4] border-black/10 text-black focus:border-[rgba(160,110,50,0.5)]'
                    } border rounded-lg px-4 py-3 text-[14px] focus:outline-none transition-colors duration-300`}
                  >
                    <option value="public">No Clasificado (Información General)</option>
                    <option value="restricted">Restringido (Presupuestos / Cotizaciones)</option>
                    <option value="confidential">Confidencial (Requerimientos Técnicos)</option>
                    <option value="secret">Secreto (Proyectos Especiales)</option>
                  </select>
                </div>

                {/* Message */}
                <div className="flex flex-col gap-1.5">
                  <label className={`text-[11px] uppercase tracking-wider ${isDark ? 'text-white/60' : 'text-black/60'} font-mono`}>Mensaje o Requerimiento Técnico *</label>
                  <textarea 
                    required
                    rows={4}
                    value={formData.message}
                    onChange={(e) => setFormData({...formData, message: e.target.value})}
                    placeholder="Describa brevemente los requerimientos técnicos de su plataforma..."
                    className={`w-full ${
                      isDark 
                        ? 'bg-white/5 border-white/10 text-white placeholder-white/20 focus:border-[rgba(200,170,130,0.5)]' 
                        : 'bg-black/5 border-black/10 text-black placeholder-black/30 focus:border-[rgba(160,110,50,0.5)]'
                    } border rounded-lg px-4 py-3 text-[14px] focus:outline-none transition-colors duration-300 resize-none`}
                  />
                </div>

                {/* Submit button */}
                <button
                  type="submit"
                  disabled={sending}
                  className={`mt-2 w-full py-3.5 rounded-lg font-mono text-[13px] uppercase tracking-widest ${
                    isDark 
                      ? 'text-black bg-[rgba(200,170,130,1)] hover:bg-[rgba(220,190,150,1)]' 
                      : 'text-white bg-[rgba(160,110,50,1)] hover:bg-[rgba(180,130,70,1)]'
                  } font-semibold transition-all duration-300 flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed`}
                  style={{
                    boxShadow: isDark 
                      ? '0 4px 20px rgba(200, 170, 130, 0.2)' 
                      : '0 4px 20px rgba(160, 110, 50, 0.2)'
                  }}
                >
                  {sending ? (
                    <>Estableciendo Enlace...</>
                  ) : (
                    <>
                      <Send size={14} />
                      Enviar Transmisión Segura
                    </>
                  )}
                </button>
              </form>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
