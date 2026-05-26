import { useParams, useNavigate } from 'react-router-dom';
import { useState, useEffect } from 'react';
import AmberCascades from './AmberCascades';
import TechnicalBlueprint from '../components/TechnicalBlueprint';
import { useAppState, slugify } from '../context/AppContext';
import { toast } from 'sonner';
import { ArrowLeft, Save, Edit3, Plus, Trash2, Sun, Moon } from 'lucide-react';
import DynamicGallery from '../components/DynamicGallery';
import VideoTerminal from '../components/VideoTerminal';
import TacticalBattleMap from '../components/TacticalBattleMap';
import DecryptText from '../components/DecryptText';
import GlowCard from '../components/GlowCard';
import type { OperationMapConfig } from '../config';

export default function CatalogDetail() {
  const { slug } = useParams<{ slug: string }>();
  const navigate = useNavigate();
  const { state, isAdmin, updateCatalogItem, theme, toggleTheme } = useAppState();
  const { siteConfig } = state;

  const data = slug ? state.catalogDetails[slug] : null;

  // In-situ edit states
  const [isEditing, setIsEditing] = useState(false);
  const [editTitle, setEditTitle] = useState('');
  const [editSubtitle, setEditSubtitle] = useState('');
  const [editBlueprintType, setEditBlueprintType] = useState<'radar' | 'optical' | 'lidar' | 'signal'>('radar');
  const [editParagraphs, setEditParagraphs] = useState<string[]>([]);
  const [editSpecs, setEditSpecs] = useState<{ label: string; value: string }[]>([]);
  const [editGalleryLayout, setEditGalleryLayout] = useState<'carousel' | 'bento' | 'grid'>('bento');
  const [editImages, setEditImages] = useState<string[]>([]);
  const [editVideoUrl, setEditVideoUrl] = useState<string>('');
  const [editOperationMap, setEditOperationMap] = useState<OperationMapConfig | undefined>(undefined);

  useEffect(() => {
    if (data) {
      setEditTitle(data.title || '');
      setEditSubtitle(data.subtitle || '');
      setEditBlueprintType(data.blueprintType || 'radar');
      setEditParagraphs(data.paragraphs || []);
      setEditSpecs(data.specs || []);
      setEditGalleryLayout(data.galleryLayout || 'bento');
      setEditImages(data.images || []);
      setEditVideoUrl(data.videoUrl || '');
      setEditOperationMap(data.operationMap);
    }
    setIsEditing(false); // Reset edit state when page changes
  }, [slug, data]);

  const isDark = theme === 'dark';

  if (!data) {
    return (
      <div style={{ background: isDark ? '#0a0a0a' : '#f6f5f0', minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
        <p style={{ color: isDark ? '#dadada' : '#1b1c1d', fontFamily: "'Inter', sans-serif" }}>Dispositivo del catálogo no encontrado.</p>
      </div>
    );
  }

  // Slugs for Prev / Next navigation
  const SLUGS = state.researchConfig.projects.map(proj => proj.slug || slugify(proj.title));
  const currentIndex = SLUGS.indexOf(slug!);
  const prevSlug = currentIndex > 0 ? SLUGS[currentIndex - 1] : null;
  const nextSlug = currentIndex < SLUGS.length - 1 ? SLUGS[currentIndex + 1] : null;

  const handleSaveInline = () => {
    if (!editTitle) {
      toast.error('El título es obligatorio.');
      return;
    }

    const updatedItem = {
      title: editTitle,
      discipline: data.discipline,
      year: data.year,
      image: data.image
    };

    updateCatalogItem(slug!, updatedItem, {
      slug: slugify(editTitle),
      title: editTitle,
      subtitle: editSubtitle,
      blueprintType: editBlueprintType,
      paragraphs: editParagraphs.filter(p => p.trim() !== ''),
      specs: editSpecs.filter(s => s.label.trim() !== ''),
      galleryLayout: editGalleryLayout,
      images: editImages,
      videoUrl: editVideoUrl,
      operationMap: editOperationMap
    });

    setIsEditing(false);
    toast.success('Dispositivo del catálogo actualizado in-situ con éxito.');
    
    const newSlug = slugify(editTitle);
    if (newSlug !== slug) {
      navigate(`/catalog/${newSlug}`);
    }
  };

  const handleParagraphChange = (index: number, value: string) => {
    const p = [...editParagraphs];
    p[index] = value;
    setEditParagraphs(p);
  };

  const addParagraph = () => {
    setEditParagraphs([...editParagraphs, '']);
  };

  const removeParagraph = (index: number) => {
    setEditParagraphs(editParagraphs.filter((_, idx) => idx !== index));
  };

  const handleSpecChange = (index: number, field: 'label' | 'value', value: string) => {
    const s = [...editSpecs];
    s[index] = { ...s[index], [field]: value };
    setEditSpecs(s);
  };

  const addSpec = () => {
    setEditSpecs([...editSpecs, { label: '', value: '' }]);
  };

  const removeSpec = (index: number) => {
    setEditSpecs(editSpecs.filter((_, idx) => idx !== index));
  };

  return (
    <div style={{ background: isDark ? '#0a0a0a' : '#f6f5f0', minHeight: '100vh', position: 'relative', overflowX: 'hidden', transition: 'background 0.5s ease' }}>
      {/* Digital rain background */}
      <div style={{ position: 'fixed', top: 0, left: 0, width: '100%', height: '100vh', zIndex: 0, opacity: isDark ? 0.25 : 0.4 }}>
        <AmberCascades />
      </div>

      {/* Back nav */}
      <nav
        style={{
          position: 'fixed',
          top: 0,
          left: 0,
          right: 0,
          zIndex: 40,
          height: 80,
          padding: '0 5vw',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          backgroundColor: isDark ? 'rgba(10, 10, 10, 0.9)' : 'rgba(246, 245, 240, 0.9)',
          backdropFilter: 'blur(8px)',
          borderBottom: isDark ? '1px solid rgba(255, 255, 255, 0.05)' : '1px solid rgba(0, 0, 0, 0.08)',
          transition: 'background-color 0.5s ease, border-bottom 0.5s ease',
        }}
      >
        <a
          href="/"
          onClick={(e) => { e.preventDefault(); navigate('/'); }}
          className={isDark ? "text-white no-underline hover:opacity-80 transition-opacity" : "text-[#1b1c1d] no-underline hover:opacity-80 transition-opacity"}
          style={{
            fontFamily: "'GeistMono', monospace",
            fontSize: 18,
            fontWeight: 400,
            letterSpacing: '-0.5px',
            display: 'flex',
            alignItems: 'center',
            gap: 8
          }}
        >
          <ArrowLeft size={16} className={isDark ? "text-[rgba(200,170,130,1)]" : "text-[rgba(160,110,50,1)]"} />
          {siteConfig.brandName}
        </a>

        <div className="flex items-center gap-4">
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

          {isAdmin && (
            <button
              onClick={() => {
                if (isEditing) {
                  handleSaveInline();
                } else {
                  setIsEditing(true);
                }
              }}
              className="px-3.5 py-1.5 rounded font-mono text-[11px] uppercase tracking-widest text-black bg-[rgba(200,170,130,1)] hover:bg-[rgba(220,190,150,1)] font-semibold transition-colors flex items-center gap-1.5 cursor-pointer z-50 animate-pulse"
            >
              {isEditing ? (
                <>
                  <Save size={13} />
                  Guardar Cambios
                </>
              ) : (
                <>
                  <Edit3 size={13} />
                  Editar Página
                </>
              )}
            </button>
          )}

          <a
            href="/"
            onClick={(e) => { e.preventDefault(); navigate('/'); }}
            className="nav-link"
          >
            Volver al inicio
          </a>
        </div>
      </nav>

      {/* Content */}
      <div style={{ position: 'relative', zIndex: 2 }}>
        
        {/* Dossier Hero Section */}
        <section style={{ padding: isEditing ? '220px 5vw 40px' : '150px 5vw 40px', transition: 'padding 0.4s ease', maxWidth: 1000, margin: '0 auto' }}>
          <div className={isDark ? "border border-white/10 bg-[#0e0e0e]/50 backdrop-blur-xl rounded-2xl p-6 md:p-8 relative overflow-hidden shadow-[0_8px_32px_rgba(0,0,0,0.5)]" : "border border-black/5 bg-[#eceae0]/60 backdrop-blur-xl rounded-2xl p-6 md:p-8 relative overflow-hidden shadow-[0_8px_32px_rgba(0,0,0,0.06)]"}>
            {/* Tech brackets */}
            <div className="absolute top-0 left-0 w-4 h-4 border-t-2 border-l-2 border-[#c8aa82]" />
            <div className="absolute top-0 right-0 w-4 h-4 border-t-2 border-r-2 border-[#c8aa82]" />
            <div className="absolute bottom-0 left-0 w-4 h-4 border-b-2 border-l-2 border-[#c8aa82]" />
            <div className="absolute bottom-0 right-0 w-4 h-4 border-b-2 border-r-2 border-[#c8aa82]" />

            {/* Telemetry top banner */}
            <div className={`flex justify-between items-center text-[9px] font-mono tracking-widest mb-4 uppercase ${isDark ? 'text-[#c8aa82]/60' : 'text-[#b59265]'}`}>
              <span>[ REGISTRO_CATÁLOGO // {data.discipline.toUpperCase()} ]</span>
              <span>[ REF_SYS: SD-CAT-${slug?.toUpperCase()} ]</span>
            </div>

            {isEditing ? (
              <div className={`flex flex-col gap-4 ${isDark ? 'bg-white/[0.02] border-amber-500/30' : 'bg-black/[0.02] border-amber-500/30'} border p-5 rounded-xl`}>
                <div className="flex flex-col gap-1.5">
                  <label className={`text-[10px] font-mono uppercase ${isDark ? 'text-white/40' : 'text-black/40'}`}>Título Comercial del Dispositivo</label>
                  <input 
                    type="text" 
                    value={editTitle}
                    onChange={(e) => setEditTitle(e.target.value)}
                    className={`w-full ${isDark ? 'bg-white/5 border-white/10 text-white' : 'bg-black/5 border-black/10 text-black'} border rounded px-3 py-2 text-[18px] focus:outline-none focus:border-amber-500/50`}
                  />
                </div>
                <div className="flex flex-col gap-1.5">
                  <label className={`text-[10px] font-mono uppercase ${isDark ? 'text-white/40' : 'text-black/40'}`}>Subtítulo Descriptivo</label>
                  <input 
                    type="text" 
                    value={editSubtitle}
                    onChange={(e) => setEditSubtitle(e.target.value)}
                    className={`w-full ${isDark ? 'bg-white/5 border-white/10 text-white' : 'bg-black/5 border-black/10 text-black'} border rounded px-3 py-2 text-[14px] focus:outline-none focus:border-amber-500/50`}
                  />
                </div>
                <div className="flex flex-col gap-1.5">
                  <label className={`text-[10px] font-mono uppercase ${isDark ? 'text-white/40' : 'text-black/40'}`}>Tipo de Blueprint Animado</label>
                  <select 
                    value={editBlueprintType}
                    onChange={(e) => setEditBlueprintType(e.target.value as any)}
                    className={`w-full ${isDark ? 'bg-[#141414] border-white/10 text-white' : 'bg-[#f0eee4] border-black/10 text-black'} border rounded px-3 py-2 text-[13px] focus:outline-none focus:border-amber-500/50`}
                  >
                    <option value="radar">Barrido de Radar (360° Scan)</option>
                    <option value="optical">Escáner Óptico / Térmico (Target focus)</option>
                    <option value="lidar">Malla 3D LiDAR (Terrain scan)</option>
                    <option value="signal">Espectrograma de Señal RF (Osciloscopio)</option>
                  </select>
                </div>
              </div>
            ) : (
              <>
                <h1
                  style={{
                    fontFamily: "'EB Garamond', serif",
                    fontWeight: 400,
                    fontSize: 'clamp(36px, 4.5vw, 64px)',
                    lineHeight: 1.1,
                    letterSpacing: '-1.5px',
                    color: isDark ? '#ffffff' : '#1b1c1d',
                    margin: '0 0 16px 0',
                  }}
                >
                  <DecryptText text={data.title} />
                </h1>
                {data.subtitle && (
                  <p
                    style={{
                      fontFamily: "'Inter', sans-serif",
                      fontWeight: 200,
                      fontSize: 16,
                      lineHeight: 1.6,
                      color: isDark ? 'rgba(218, 218, 218, 0.75)' : '#4a4b4c',
                      margin: 0,
                      maxWidth: 720,
                    }}
                  >
                    {data.subtitle}
                  </p>
                )}
              </>
            )}
          </div>
        </section>

        {/* Blueprint Section (Visual) */}
        <section style={{ maxWidth: 1000, margin: '0 auto 40px', padding: '0 5vw' }}>
          <TechnicalBlueprint type={data.blueprintType} title={data.title} />
        </section>

        {/* Double-Column Intel Dossier Grid */}
        <section style={{ maxWidth: 1000, margin: '0 auto 40px', padding: '0 5vw' }}>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            
            {/* Left Column: Description Paragraphs (lg:col-span-7) */}
            <div className="lg:col-span-7 flex flex-col gap-6">
              <div className={isDark ? "border border-white/5 bg-[#0e0e0e]/40 backdrop-blur-xl rounded-2xl p-6 md:p-8 relative shadow-[0_4px_24px_rgba(0,0,0,0.3)]" : "border border-black/5 bg-[#eceae0]/40 backdrop-blur-xl rounded-2xl p-6 md:p-8 relative shadow-[0_4px_24px_rgba(0,0,0,0.04)]"}>
                <div className={`absolute top-2 right-4 font-mono text-[9px] uppercase tracking-widest ${isDark ? 'text-[#c8aa82]/30' : 'text-[#b59265]'}`}>[ FICHA_INTEL // SECCIÓN_02 ]</div>

                {isEditing ? (
                  <div className={`flex flex-col gap-4 ${isDark ? 'bg-white/[0.02] border-amber-500/30' : 'bg-black/[0.02] border-amber-500/30'} border p-5 rounded-xl`}>
                    <span className={`font-mono text-[10px] uppercase tracking-wider block ${isDark ? 'text-[rgba(200,170,130,1)]' : 'text-[rgba(160,110,50,1)]'}`}>
                      Párrafos Descriptivos (In-Situ)
                    </span>
                    
                    {editParagraphs.map((paragraph, index) => (
                      <div key={index} className={`flex flex-col gap-1.5 relative border ${isDark ? 'border-white/5 bg-white/[0.01]' : 'border-black/5 bg-black/[0.01]'} p-3 rounded`}>
                        <div className="flex justify-between items-center mb-1">
                          <span className={`text-[9px] font-mono ${isDark ? 'text-white/30' : 'text-black/30'}`}>Párrafo #{index + 1}</span>
                          <button
                            type="button"
                            onClick={() => removeParagraph(index)}
                            className="text-red-400 hover:text-red-300 text-[9px] font-mono cursor-pointer"
                          >
                            [Eliminar]
                          </button>
                        </div>
                        <textarea
                          value={paragraph}
                          onChange={(e) => handleParagraphChange(index, e.target.value)}
                          rows={4}
                          className={`w-full ${isDark ? 'bg-white/5 border-white/10 text-white focus:border-amber-500/50' : 'bg-black/5 border-black/10 text-black focus:border-amber-500/50'} border rounded px-3 py-2 text-[13px] resize-none`}
                        />
                      </div>
                    ))}

                    <button
                      type="button"
                      onClick={addParagraph}
                      className={`py-2.5 border border-dashed ${isDark ? 'border-white/10 text-white/60 hover:text-white' : 'border-black/10 text-black/60 hover:text-black'} rounded font-mono text-[11px] transition-all cursor-pointer flex items-center justify-center gap-1.5`}
                    >
                      + Añadir Nuevo Párrafo
                    </button>
                  </div>
                ) : (
                  <div className="flex flex-col gap-6">
                    {data.paragraphs.map((p, i) => (
                      <div key={i} className="flex gap-4 items-start">
                        <span className={`font-mono text-[10px] mt-1 shrink-0 px-2 py-0.5 rounded border ${isDark ? 'text-[#c8aa82]/40 bg-white/5 border-white/5' : 'text-[#b59265] bg-black/5 border-black/5'}`}>
                          [{(i + 1).toString().padStart(2, '0')}]
                        </span>
                        <p
                          style={{
                            fontFamily: "'Inter', sans-serif",
                            fontWeight: 200,
                            fontSize: 15,
                            lineHeight: 1.85,
                            color: isDark ? '#dadada' : '#1b1c1d',
                            margin: 0,
                            textWrap: 'pretty'
                          }}
                        >
                          {p}
                        </p>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>

            {/* Right Column: Technical Specs GlowCard Console (lg:col-span-5) */}
            <div className="lg:col-span-5">
              <GlowCard className="p-6 flex flex-col gap-5">
                <div className={`flex justify-between items-center border-b ${isDark ? 'border-white/5' : 'border-black/5'} pb-3`}>
                  <span className={`font-mono text-[10px] uppercase tracking-widest font-bold ${isDark ? 'text-[#c8aa82]' : 'text-[#b59265]'}`}>ESPECIFICACIONES DEL NODO</span>
                  {/* Blinking green LED */}
                  <div className="flex items-center gap-1.5">
                    <span className="w-1.5 h-1.5 bg-green-500 rounded-full animate-ping" />
                    <span className="font-mono text-[8px] text-green-400 font-bold uppercase tracking-wider">LIVE STATUS</span>
                  </div>
                </div>

                {isEditing ? (
                  <div className="flex flex-col gap-4">
                    {editSpecs.map((spec, index) => (
                      <div key={index} className={`flex flex-col gap-2 p-2 border ${isDark ? 'border-white/5 bg-white/[0.01]' : 'border-black/5 bg-black/[0.01]'} rounded relative`}>
                        <button
                          type="button"
                          onClick={() => removeSpec(index)}
                          className="absolute top-1 right-1 text-red-400 hover:text-red-300 cursor-pointer"
                          title="Eliminar especificación"
                        >
                          <Trash2 size={12} />
                        </button>
                        <input 
                          type="text"
                          value={spec.label}
                          onChange={(e) => handleSpecChange(index, 'label', e.target.value)}
                          placeholder="Etiqueta (ej. Alcance)"
                          className={`bg-transparent border ${isDark ? 'border-white/10 text-white' : 'border-black/10 text-black'} rounded px-2 py-1 text-[11px] focus:outline-none`}
                        />
                        <input 
                          type="text"
                          value={spec.value}
                          onChange={(e) => handleSpecChange(index, 'value', e.target.value)}
                          placeholder="Valor (ej. 15 km)"
                          className={`bg-transparent border ${isDark ? 'border-white/10 text-white' : 'border-black/10 text-black'} rounded px-2 py-1 text-[11px] focus:outline-none`}
                        />
                      </div>
                    ))}
                    <button
                      type="button"
                      onClick={addSpec}
                      className={`py-1.5 border border-dashed ${isDark ? 'border-white/10 text-white/50 hover:text-white' : 'border-black/10 text-black/50 hover:text-black'} rounded font-mono text-[10px] transition-all cursor-pointer flex items-center justify-center gap-1.5`}
                    >
                      <Plus size={10} /> Añadir Especificación
                    </button>
                  </div>
                ) : (
                  <div className="flex flex-col gap-4 font-mono text-[10px]">
                    {data.specs && data.specs.length > 0 ? (
                      data.specs.map((spec, i) => (
                        <div key={i} className={`flex justify-between items-start border-b ${isDark ? 'border-white/5' : 'border-black/5'} pb-3 last:border-0 last:pb-0 gap-4 ${isDark ? 'text-white/50' : 'text-black/60'}`}>
                          <span className={`tracking-wide uppercase shrink-0 ${isDark ? 'text-[#c8aa82]' : 'text-[#b59265]'}`}>
                            {spec.label}
                          </span>
                          <span className={`font-bold text-right text-[11px] ${isDark ? 'text-white' : 'text-black'}`}>
                            {spec.value}
                          </span>
                        </div>
                      ))
                    ) : (
                      <span className={`italic ${isDark ? 'text-white/20' : 'text-black/20'}`}>Sin especificaciones registradas.</span>
                    )}
                  </div>
                )}
              </GlowCard>
            </div>

          </div>
        </section>

        {/* Dynamic Multimedia & Tactical battlemap */}
        <section style={{ maxWidth: 1000, margin: '0 auto 40px', padding: '0 5vw' }}>
          {isEditing && (
            <div className={`flex items-center gap-3 border p-4 rounded-xl mb-6 ${isDark ? 'bg-white/5 border-white/10 text-white/50' : 'bg-black/5 border-black/10 text-black/50'}`}>
              <span className="font-mono text-[10px] uppercase tracking-widest">DISEÑO DE GALERÍA:</span>
              {(['bento', 'carousel', 'grid'] as const).map((l) => (
                <button
                  key={l}
                  type="button"
                  onClick={() => setEditGalleryLayout(l)}
                  className={`px-3 py-1 font-mono text-[10px] uppercase rounded transition-all cursor-pointer ${
                    editGalleryLayout === l 
                      ? 'bg-[rgba(200,170,130,1)] text-black font-bold' 
                      : (isDark ? 'bg-white/5 border border-white/10 text-white/60 hover:text-white' : 'bg-black/5 border border-black/10 text-black/60 hover:text-black')
                  }`}
                >
                  {l}
                </button>
              ))}
            </div>
          )}

          <div className="mb-12">
            <DynamicGallery 
              layout={isEditing ? editGalleryLayout : (data.galleryLayout || 'bento')}
              images={isEditing ? editImages : (data.images || [])}
              isEditing={isEditing}
              onUpdateImages={setEditImages}
            />
          </div>

          {/* Tactical & Operational HUD */}
          <div className={`mb-12 border-t ${isDark ? 'border-white/5' : 'border-black/5'} pt-12`}>
            <div className="flex flex-col gap-10">
              {/* Tactical battlemap */}
              <TacticalBattleMap
                config={isEditing ? editOperationMap : data.operationMap}
                isEditing={isEditing}
                onUpdateConfig={setEditOperationMap}
              />

              {/* CRT Video Terminal */}
              {(isEditing || data.videoUrl || !data.title) && (
                <div className={`border-t ${isDark ? 'border-white/5' : 'border-black/5'} pt-8`}>
                  <div className="mb-3">
                    <h4 className={`font-mono text-[12px] uppercase tracking-wider ${isDark ? 'text-white/50' : 'text-black/50'}`}>
                      REGISTRO DE VIDEO OPERACIONAL
                    </h4>
                  </div>
                  <VideoTerminal 
                    videoUrl={isEditing ? editVideoUrl : data.videoUrl}
                    isEditing={isEditing}
                    onUpdateVideoUrl={setEditVideoUrl}
                  />
                </div>
              )}
            </div>
          </div>
        </section>

        {/* Prev / Next navigation */}
        <div style={{ maxWidth: 1000, margin: '0 auto', padding: '0 5vw 120px' }}>
          <div style={{ width: '100%', height: 1, background: isDark ? 'rgba(255,255,255,0.08)' : 'rgba(0,0,0,0.08)', marginBottom: 40 }} />
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            {prevSlug ? (
              <a
                href={`/catalog/${prevSlug}`}
                onClick={(e) => { e.preventDefault(); navigate(`/catalog/${prevSlug}`); window.scrollTo(0, 0); }}
                className="nav-link"
                style={{ display: 'flex', flexDirection: 'column', gap: 4 }}
              >
                <span style={{ fontSize: 11, opacity: 0.4, letterSpacing: '2px', textTransform: 'uppercase', color: isDark ? '#ffffff' : '#1b1c1d' }}>Anterior</span>
                <span>{state.catalogDetails[prevSlug]?.title || 'Dispositivo'}</span>
              </a>
            ) : <div />}
            {nextSlug ? (
              <a
                href={`/catalog/${nextSlug}`}
                onClick={(e) => { e.preventDefault(); navigate(`/catalog/${nextSlug}`); window.scrollTo(0, 0); }}
                className="nav-link"
                style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-end', gap: 4, textAlign: 'right' }}
              >
                <span style={{ fontSize: 11, opacity: 0.4, letterSpacing: '2px', textTransform: 'uppercase', color: isDark ? '#ffffff' : '#1b1c1d' }}>Siguiente</span>
                <span>{state.catalogDetails[nextSlug]?.title || 'Dispositivo'}</span>
              </a>
            ) : <div />}
          </div>
        </div>

      </div>
    </div>
  );
}
