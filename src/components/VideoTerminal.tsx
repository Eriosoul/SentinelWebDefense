import { useState, useRef, useEffect } from 'react';
import { Play, Pause, Volume2, VolumeX, RefreshCw, Film } from 'lucide-react';
import { useAppState } from '../context/AppContext';

interface VideoTerminalProps {
  videoUrl?: string;
  isEditing?: boolean;
  onUpdateVideoUrl?: (url: string) => void;
}

export default function VideoTerminal({
  videoUrl,
  isEditing = false,
  onUpdateVideoUrl
}: VideoTerminalProps) {
  const { theme } = useAppState();
  const isDark = theme === 'dark';

  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(true);
  const [error, setError] = useState(false);
  const [telemetry, setTelemetry] = useState({
    bitrate: '3.8 Mbps',
    fps: '60 FPS',
    latency: '15 ms',
    noise: '1.2%'
  });

  const videoRef = useRef<HTMLVideoElement>(null);

  // Telemetry noise loop
  useEffect(() => {
    const interval = setInterval(() => {
      setTelemetry({
        bitrate: `${(Math.random() * (4.5 - 3.2) + 3.2).toFixed(1)} Mbps`,
        fps: Math.random() > 0.9 ? '59 FPS' : '60 FPS',
        latency: `${Math.floor(Math.random() * (18 - 12) + 12)} ms`,
        noise: `${(Math.random() * (2.1 - 0.8) + 0.8).toFixed(1)}%`
      });
    }, 4000);
    return () => clearInterval(interval);
  }, []);

  const togglePlay = () => {
    if (videoRef.current) {
      if (isPlaying) {
        videoRef.current.pause();
      } else {
        videoRef.current.play().catch(() => {});
      }
      setIsPlaying(!isPlaying);
    }
  };

  const toggleMute = () => {
    if (videoRef.current) {
      videoRef.current.muted = !isMuted;
      setIsMuted(!isMuted);
    }
  };

  const restartVideo = () => {
    if (videoRef.current) {
      videoRef.current.currentTime = 0;
      videoRef.current.play().catch(() => {});
      setIsPlaying(true);
    }
  };

  // Safe fallback video if none provided
  const activeVideoUrl = videoUrl || 'https://assets.mixkit.co/videos/preview/mixkit-abstract-laser-lights-background-loop-41712-large.mp4';

  return (
    <div className="relative w-full flex flex-col gap-4">
      {/* Inline editor in admin mode */}
      {isEditing && (
        <div className={`p-4 rounded-xl border flex flex-col gap-2 transition-all duration-300 ${
          isDark 
            ? 'border-amber-500/20 bg-amber-500/[0.02] text-white' 
            : 'border-amber-600/30 bg-amber-50/50 text-[#1b1c1d]'
        }`}>
          <label className={`font-mono text-[10px] uppercase tracking-widest font-bold block mb-1 transition-colors duration-300 ${
            isDark ? 'text-amber-500' : 'text-amber-700'
          }`}>
            Canal de Video Táctico (URL MP4)
          </label>
          <div className="flex gap-2">
            <input
              type="text"
              value={videoUrl || ''}
              onChange={(e) => onUpdateVideoUrl && onUpdateVideoUrl(e.target.value)}
              placeholder="Ej. https://servidor.mil/operacion.mp4 (Dejar en blanco para demostración por defecto)"
              className={`flex-1 border rounded px-3 py-2 text-[12px] font-mono focus:outline-none transition-colors duration-300 ${
                isDark 
                  ? 'bg-white/5 border-white/10 text-white focus:border-amber-500/50' 
                  : 'bg-black/5 border-[#1b1c1d]/15 text-[#1b1c1d] focus:border-amber-600/50'
              }`}
            />
            {videoUrl && (
              <button
                type="button"
                onClick={() => onUpdateVideoUrl && onUpdateVideoUrl('')}
                className="px-3 rounded bg-red-500/10 border border-red-500/20 hover:bg-red-500/20 text-red-300 text-[11px] font-mono cursor-pointer"
              >
                Limpiar
              </button>
            )}
          </div>
          <span className={`text-[9px] font-mono transition-colors duration-300 ${isDark ? 'text-white/30' : 'text-[#1b1c1d]/40'}`}>
            * Soporta enlaces MP4 directos de internet o rutas locales de la app.
          </span>
        </div>
      )}

      {/* Main Terminal Viewport */}
      <div 
        className={`relative w-full rounded-xl border overflow-hidden select-none group transition-colors duration-300 ${
          isDark ? 'border-white/10 bg-black/90' : 'border-[#1b1c1d]/15 bg-black/90'
        }`}
        style={{ aspectRatio: '16/9', minHeight: 260 }}
      >
        {/* Technical CRT Scanlines & Screen Glass Curve Overlay */}
        <div className="absolute inset-0 bg-scanlines pointer-events-none opacity-[0.12] z-20" />
        <div className="absolute inset-0 pointer-events-none bg-radial-gradient z-20 opacity-30" />
        
        {/* Corner Brackets */}
        <div className="absolute top-4 left-4 z-20 w-3 h-3 border-t-2 border-l-2 border-white/20" />
        <div className="absolute top-4 right-4 z-20 w-3 h-3 border-t-2 border-r-2 border-white/20" />
        <div className="absolute bottom-14 left-4 z-20 w-3 h-3 border-b-2 border-l-2 border-white/20" />
        <div className="absolute bottom-14 right-4 z-20 w-3 h-3 border-b-2 border-r-2 border-white/20" />

        {/* Video Player */}
        <video
          ref={videoRef}
          src={activeVideoUrl}
          loop
          muted={isMuted}
          playsInline
          className="w-full h-full object-cover opacity-80"
          onPlay={() => setIsPlaying(true)}
          onPause={() => setIsPlaying(false)}
          onError={() => setError(true)}
        />

        {/* Play/Pause Overlay Centered Button (Hidden on play unless hovered) */}
        <div 
          className="absolute inset-0 flex items-center justify-center bg-black/20 group-hover:bg-black/40 z-10 transition-colors cursor-pointer"
          onClick={togglePlay}
        >
          {(!isPlaying || error) && (
            <div className="w-16 h-16 rounded-full border border-amber-500/50 bg-black/70 flex items-center justify-center text-amber-500 shadow-[0_0_20px_rgba(245,158,11,0.2)] hover:scale-105 transition-transform duration-300">
              {error ? <Film size={24} /> : <Play size={24} className="ml-1" />}
            </div>
          )}
        </div>

        {/* Telemetry overlay - Top HUD */}
        <div className="absolute top-6 left-6 z-10 flex flex-col gap-0.5 font-mono text-[8px] text-[rgba(200,170,130,0.85)] pointer-events-none">
          <span className="text-[10px] font-bold text-white tracking-widest flex items-center gap-1.5 mb-1">
            <span className={`w-1.5 h-1.5 rounded-full ${isPlaying ? 'bg-red-500 animate-pulse' : 'bg-amber-500'}`} />
            FEED_TÁCTICO // LIVE_MONITOR
          </span>
          <span>ANCHO_BANDA: {telemetry.bitrate}</span>
          <span>TASA_MARCOS: {telemetry.fps}</span>
          <span>LATENCIA_RED: {telemetry.latency}</span>
        </div>

        <div className="absolute top-6 right-6 z-10 flex flex-col items-end font-mono text-[8px] text-white/50 pointer-events-none">
          <span>ENLACE: DECRYPTED_AES256</span>
          <span>RUIDO_RF: {telemetry.noise}</span>
          <span>MODO: {isMuted ? 'SILENCIOSO' : 'AUDIO_ON'}</span>
        </div>

        {/* Controls HUD - Bottom Bar */}
        <div className="absolute bottom-0 left-0 right-0 h-12 bg-black/90 border-t border-white/5 px-6 flex items-center justify-between z-30">
          <div className="flex items-center gap-4">
            <button
              onClick={togglePlay}
              className="text-white/60 hover:text-white transition-colors cursor-pointer"
              title={isPlaying ? 'Pausa' : 'Reproducir'}
            >
              {isPlaying ? <Pause size={14} /> : <Play size={14} />}
            </button>
            
            <button
              onClick={toggleMute}
              className="text-white/60 hover:text-white transition-colors cursor-pointer"
              title={isMuted ? 'Activar sonido' : 'Silenciar'}
            >
              {isMuted ? <VolumeX size={14} /> : <Volume2 size={14} />}
            </button>

            <button
              onClick={restartVideo}
              className="text-white/60 hover:text-white transition-colors cursor-pointer"
              title="Reiniciar"
            >
              <RefreshCw size={12} />
            </button>
          </div>

          <div className="font-mono text-[9px] text-white/40 tracking-wider">
            {isPlaying ? 'SYS_FEED: TRANSMITIENDO...' : 'SYS_FEED: PAUSADO'}
          </div>
        </div>
      </div>
      
      {/* Styles for CRT effects */}
      <style>{`
        .bg-scanlines {
          background: linear-gradient(
            rgba(18, 16, 16, 0) 50%, 
            rgba(0, 0, 0, 0.25) 50%
          ), linear-gradient(
            90deg, 
            rgba(255, 0, 0, 0.06), 
            rgba(0, 255, 0, 0.02), 
            rgba(0, 0, 255, 0.06)
          );
          background-size: 100% 4px, 6px 100%;
        }
        .bg-radial-gradient {
          background: radial-gradient(
            circle,
            transparent 60%,
            rgba(0,0,0,0.8) 100%
          );
        }
      `}</style>
    </div>
  );
}
