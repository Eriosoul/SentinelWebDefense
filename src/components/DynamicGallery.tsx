import { useState } from 'react';
import { ChevronLeft, ChevronRight, X, Plus, Image as ImageIcon } from 'lucide-react';

interface DynamicGalleryProps {
  layout: 'carousel' | 'bento' | 'grid';
  images: string[];
  isEditing?: boolean;
  onUpdateImages?: (images: string[]) => void;
}

export default function DynamicGallery({ 
  layout = 'bento', 
  images = [], 
  isEditing = false,
  onUpdateImages 
}: DynamicGalleryProps) {
  const [activeIndex, setActiveIndex] = useState(0);

  const handleRemoveImage = (index: number) => {
    if (onUpdateImages) {
      const updated = images.filter((_, i) => i !== index);
      onUpdateImages(updated);
      if (activeIndex >= updated.length && activeIndex > 0) {
        setActiveIndex(updated.length - 1);
      }
    }
  };

  const handleAddImagePlaceholder = () => {
    if (onUpdateImages) {
      // Add a placeholder image from the existing pool
      const pool = [
        'images/research-1.jpg',
        'images/research-2.jpg',
        'images/research-3.jpg',
        'images/research-4.jpg'
      ];
      const nextImg = pool[images.length % pool.length];
      onUpdateImages([...images, nextImg]);
    }
  };

  const handleImageChange = (index: number, url: string) => {
    if (onUpdateImages) {
      const updated = [...images];
      updated[index] = url;
      onUpdateImages(updated);
    }
  };

  const handleImageUpload = (index: number, e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        if (typeof reader.result === 'string') {
          handleImageChange(index, reader.result);
        }
      };
      reader.readAsDataURL(file);
    }
  };

  // Helper to ensure we have a safe array
  const safeImages = images.length > 0 ? images : [
    'images/research-1.jpg',
    'images/research-2.jpg',
    'images/research-3.jpg',
    'images/research-4.jpg'
  ].slice(0, layout === 'bento' ? 3 : 4);

  // Carousel navigation
  const prevSlide = () => {
    setActiveIndex(prev => (prev === 0 ? safeImages.length - 1 : prev - 1));
  };

  const nextSlide = () => {
    setActiveIndex(prev => (prev === safeImages.length - 1 ? 0 : prev + 1));
  };

  return (
    <div className="relative w-full flex flex-col gap-4">
      {/* Editor Controls Overlay */}
      {isEditing && (
        <div className="p-4 rounded-xl border border-amber-500/20 bg-amber-500/[0.02] flex flex-col gap-3">
          <div className="flex items-center justify-between">
            <span className="font-mono text-[10px] text-amber-500 uppercase tracking-widest font-bold">
              Gestor de Imágenes de Galería
            </span>
            <button
              type="button"
              onClick={handleAddImagePlaceholder}
              className="flex items-center gap-1 text-[10px] font-mono text-black bg-amber-400 hover:bg-amber-300 font-bold px-2.5 py-1 rounded transition-colors cursor-pointer"
            >
              <Plus size={10} /> Añadir Imagen
            </button>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            {safeImages.map((img, idx) => (
              <div key={idx} className="relative aspect-video rounded border border-white/10 overflow-hidden bg-white/5 group">
                <img src={img} className="w-full h-full object-cover" />
                
                {/* Remove button */}
                <button
                  type="button"
                  onClick={() => handleRemoveImage(idx)}
                  className="absolute top-1 right-1 p-1 bg-black/80 hover:bg-red-500 text-white rounded cursor-pointer transition-colors"
                  title="Eliminar imagen"
                >
                  <X size={10} />
                </button>

                {/* File input overlay */}
                <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 flex items-center justify-center transition-opacity gap-1.5 p-1 text-center">
                  <label className="p-1 rounded bg-white/10 hover:bg-white/20 text-white text-[9px] font-mono cursor-pointer flex items-center gap-1">
                    <ImageIcon size={10} /> Subir
                    <input 
                      type="file" 
                      accept="image/*" 
                      onChange={(e) => handleImageUpload(idx, e)} 
                      className="hidden" 
                    />
                  </label>
                  <input
                    type="text"
                    value={img.startsWith('data:') ? 'Imagen Local' : img}
                    onChange={(e) => handleImageChange(idx, e.target.value)}
                    disabled={img.startsWith('data:')}
                    placeholder="URL de Imagen..."
                    className="w-full bg-black/90 border border-white/20 rounded px-1 text-[8px] text-white focus:outline-none text-center"
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* RENDER VIEW LAYOUT */}
      
      {/* 1. CAROUSEL LAYOUT */}
      {layout === 'carousel' && (
        <div 
          className="relative w-full rounded-xl border border-white/10 overflow-hidden bg-black/60 backdrop-blur-md"
          style={{ aspectRatio: '16/8', minHeight: 280 }}
        >
          {/* Main Slide Image */}
          <div className="w-full h-full relative transition-all duration-500">
            <img 
              src={safeImages[activeIndex]} 
              className="w-full h-full object-cover transition-opacity duration-700 opacity-90"
              alt={`Slide ${activeIndex + 1}`}
            />
            {/* Tech Scanlines */}
            <div className="absolute inset-0 bg-scanlines pointer-events-none opacity-10" />
            <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent opacity-85" />
            
            {/* Navigation Overlay */}
            <div className="absolute inset-0 flex items-center justify-between px-4 pointer-events-none">
              <button
                type="button"
                onClick={prevSlide}
                className="w-10 h-10 rounded border border-white/10 bg-black/50 hover:bg-black/90 hover:border-amber-500/50 text-white flex items-center justify-center cursor-pointer pointer-events-auto transition-all duration-300"
              >
                <ChevronLeft size={20} />
              </button>
              <button
                type="button"
                onClick={nextSlide}
                className="w-10 h-10 rounded border border-white/10 bg-black/50 hover:bg-black/90 hover:border-amber-500/50 text-white flex items-center justify-center cursor-pointer pointer-events-auto transition-all duration-300"
              >
                <ChevronRight size={20} />
              </button>
            </div>

            {/* Bottom telemetry overlay */}
            <div className="absolute bottom-4 left-6 right-6 flex items-end justify-between font-mono text-[9px] text-white/50 select-none">
              <div className="flex flex-col gap-1">
                <span className="text-[11px] font-bold text-white tracking-wider">
                  REGISTRO VISUAL DIGITAL // IMG_{activeIndex + 1}
                </span>
                <span>RESOLUCIÓN: NATIVA CMOS 4K // COMPRESIÓN: OFF</span>
              </div>
              <div className="text-right">
                <span className="text-[14px] font-bold text-amber-500">
                  [{String(activeIndex + 1).padStart(2, '0')} / {String(safeImages.length).padStart(2, '0')}]
                </span>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* 2. BENTO GRID LAYOUT */}
      {layout === 'bento' && (
        <div className="grid grid-cols-1 md:grid-cols-12 gap-4 w-full">
          {/* Main Large Image (Spans 8 cols on MD, taller) */}
          <div 
            className="md:col-span-8 rounded-xl border border-white/10 overflow-hidden relative group bg-black/40"
            style={{ minHeight: 320 }}
          >
            <img 
              src={safeImages[0]} 
              className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-700 ease-out" 
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent opacity-80" />
            <div className="absolute bottom-4 left-5 right-5 flex justify-between items-center font-mono text-[9px] text-white/50">
              <span className="text-[10px] font-bold text-white tracking-widest">
                [VISTA DESTACADA] MULTIESPECTRAL_PRIMARY_01
              </span>
              <span>GRID_REF: A-1</span>
            </div>
            {/* Tech Corners */}
            <div className="absolute top-0 left-0 w-3 h-3 border-t border-l border-amber-500/40" />
            <div className="absolute bottom-0 right-0 w-3 h-3 border-b border-r border-amber-500/40" />
          </div>

          {/* Right Column: Stacked images (Spans 4 cols on MD) */}
          <div className="md:col-span-4 flex flex-col gap-4">
            {/* Upper Small */}
            <div className="flex-1 rounded-xl border border-white/10 overflow-hidden relative group min-h-[150px] bg-black/40">
              <img 
                src={safeImages[1] || safeImages[0]} 
                className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-700 ease-out" 
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent" />
              <div className="absolute bottom-3 left-4 font-mono text-[8px] text-white/40">
                [RECON_02] AUXILIAR
              </div>
            </div>
            
            {/* Lower Small */}
            <div className="flex-1 rounded-xl border border-white/10 overflow-hidden relative group min-h-[150px] bg-black/40">
              <img 
                src={safeImages[2] || safeImages[0]} 
                className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-700 ease-out" 
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent" />
              <div className="absolute bottom-3 left-4 font-mono text-[8px] text-white/40">
                [RECON_03] DETALLES_OPERACIÓN
              </div>
            </div>
          </div>
        </div>
      )}

      {/* 3. GRID LAYOUT */}
      {layout === 'grid' && (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 w-full">
          {safeImages.map((img, idx) => (
            <div 
              key={idx} 
              className="rounded-xl border border-white/10 overflow-hidden relative group bg-black/40"
              style={{ aspectRatio: '1/1' }}
            >
              <img 
                src={img} 
                className="w-full h-full object-cover group-hover:scale-[1.05] transition-transform duration-500 ease-out" 
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              <div className="absolute bottom-3 left-4 font-mono text-[8px] text-white/50 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                REGISTRO_TÁCTICO #{idx + 1}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
