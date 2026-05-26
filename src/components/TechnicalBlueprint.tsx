import { useEffect, useState } from 'react';
import { useAppState } from '../context/AppContext';

interface TechnicalBlueprintProps {
  type: 'radar' | 'optical' | 'lidar' | 'signal';
  title?: string;
}

export default function TechnicalBlueprint({ type, title }: TechnicalBlueprintProps) {
  const { theme } = useAppState();
  const isDark = theme === 'dark';

  const [telemetry, setTelemetry] = useState({
    scanStatus: 'OK',
    targets: 4,
    power: '98.7%',
    frequency: '9.42 GHz',
    signalStrength: '-68 dBm'
  });

  // Periodically update some telemetry numbers to look "alive"
  useEffect(() => {
    const interval = setInterval(() => {
      const randomValue = (min: number, max: number) => (Math.random() * (max - min) + min).toFixed(2);
      const randomInt = (min: number, max: number) => Math.floor(Math.random() * (max - min + 1) + min);

      setTelemetry(prev => ({
        ...prev,
        power: `${randomValue(97.5, 99.9)}%`,
        targets: randomInt(2, 6),
        frequency: type === 'signal' ? `${randomValue(2.4, 5.8)} GHz` : `${randomValue(9.1, 9.8)} GHz`,
        signalStrength: `-${randomInt(62, 75)} dBm`
      }));
    }, 3000);

    return () => clearInterval(interval);
  }, [type]);

  return (
    <div 
      className={`relative w-full overflow-hidden rounded-xl border p-4 md:p-6 select-none transition-all duration-300 ${
        isDark 
          ? 'border-white/10 bg-black/60 text-white' 
          : 'border-[#1b1c1d]/10 bg-[#eceae0]/60 text-[#1b1c1d]'
      }`}
      style={{
        aspectRatio: '21/9',
        minHeight: 250,
        boxShadow: isDark
          ? 'inset 0 0 40px rgba(0, 0, 0, 0.8), 0 8px 32px rgba(0, 0, 0, 0.4)'
          : 'inset 0 0 40px rgba(0, 0, 0, 0.05), 0 8px 32px rgba(0, 0, 0, 0.08)',
      }}
    >
      {/* High-tech corners */}
      <div className={`absolute top-0 left-0 w-3 h-3 border-t-2 border-l-2 transition-colors duration-300 ${isDark ? 'border-[rgba(200,170,130,0.6)]' : 'border-[rgba(139,107,68,0.7)]'}`} />
      <div className={`absolute top-0 right-0 w-3 h-3 border-t-2 border-r-2 transition-colors duration-300 ${isDark ? 'border-[rgba(200,170,130,0.6)]' : 'border-[rgba(139,107,68,0.7)]'}`} />
      <div className={`absolute bottom-0 left-0 w-3 h-3 border-b-2 border-l-2 transition-colors duration-300 ${isDark ? 'border-[rgba(200,170,130,0.6)]' : 'border-[rgba(139,107,68,0.7)]'}`} />
      <div className={`absolute bottom-0 right-0 w-3 h-3 border-b-2 border-r-2 transition-colors duration-300 ${isDark ? 'border-[rgba(200,170,130,0.6)]' : 'border-[rgba(139,107,68,0.7)]'}`} />

      {/* Grid background overlay */}
      <div 
        className="absolute inset-0 opacity-15 pointer-events-none transition-opacity duration-300"
        style={{
          backgroundImage: isDark
            ? 'linear-gradient(rgba(255, 255, 255, 0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(255, 255, 255, 0.1) 1px, transparent 1px)'
            : 'linear-gradient(rgba(27, 28, 29, 0.08) 1px, transparent 1px), linear-gradient(90deg, rgba(27, 28, 29, 0.08) 1px, transparent 1px)',
          backgroundSize: '20px 20px',
        }}
      />

      {/* Side digital readouts */}
      <div className={`absolute top-4 left-4 z-10 flex flex-col gap-1 font-mono text-[9px] transition-colors duration-300 ${isDark ? 'text-[rgba(200,170,130,0.8)]' : 'text-[rgba(120,90,50,0.95)]'}`}>
        <span className={`uppercase tracking-widest text-[11px] font-bold mb-1 transition-colors duration-300 ${isDark ? 'text-white' : 'text-[#1b1c1d]'}`}>
          {title || 'ESQUEMA SISTEMA'}
        </span>
        <span className="flex items-center gap-1.5">
          <span className="w-1.5 h-1.5 bg-green-500 rounded-full animate-ping" />
          ESTADO: SYS_ACTIVE
        </span>
        <span>SYS_POWER: {telemetry.power}</span>
        <span>MODULO: {type.toUpperCase()}_SCAN</span>
      </div>

      <div className={`absolute top-4 right-4 z-10 flex flex-col items-end font-mono text-[9px] transition-colors duration-300 ${isDark ? 'text-white/50' : 'text-[#1b1c1d]/60'}`}>
        <span>REF_GRID: GPS-WGS84</span>
        <span>SIG_PWR: {telemetry.signalStrength}</span>
        <span>SCAN_FREQ: {telemetry.frequency}</span>
      </div>

      {/* RENDER ACTIVE BLUEPRINT COMPONENT */}
      <div className="w-full h-full flex items-center justify-center relative">
        
        {/* RADAR BLUEPRINT */}
        {type === 'radar' && (
          <div className="relative w-full h-full max-h-[85%] aspect-square flex items-center justify-center">
            {/* Compass rings */}
            <div className={`absolute inset-0 rounded-full border flex items-center justify-center transition-colors duration-300 ${isDark ? 'border-[rgba(200,170,130,0.15)]' : 'border-[rgba(139,107,68,0.18)]'}`}>
              <div className={`w-2/3 h-2/3 rounded-full border flex items-center justify-center transition-colors duration-300 ${isDark ? 'border-[rgba(200,170,130,0.15)]' : 'border-[rgba(139,107,68,0.15)]'}`}>
                <div className={`w-1/3 h-1/3 rounded-full border transition-colors duration-300 ${isDark ? 'border-[rgba(200,170,130,0.08)]' : 'border-[rgba(139,107,68,0.1)]'}`} />
              </div>
            </div>
            
            {/* Axis lines */}
            <div className={`absolute top-0 bottom-0 left-1/2 w-px transition-colors duration-300 ${isDark ? 'bg-[rgba(200,170,130,0.15)]' : 'bg-[rgba(139,107,68,0.18)]'}`} />
            <div className={`absolute left-0 right-0 top-1/2 h-px transition-colors duration-300 ${isDark ? 'bg-[rgba(200,170,130,0.15)]' : 'bg-[rgba(139,107,68,0.18)]'}`} />

            {/* Sweep hand */}
            <div 
              className="absolute top-1/2 left-1/2 origin-top-left"
              style={{
                width: '50%',
                height: '100%',
                background: isDark
                  ? 'linear-gradient(45deg, rgba(200,170,130,0.3) 0%, transparent 40%)'
                  : 'linear-gradient(45deg, rgba(139,107,68,0.2) 0%, transparent 40%)',
                animation: 'radar-sweep 4s linear infinite',
                borderLeft: isDark 
                  ? '1px solid rgba(200, 170, 130, 0.7)' 
                  : '1px solid rgba(139, 107, 68, 0.7)'
              }}
            />

            {/* Blinking Targets */}
            <div className="absolute w-2 h-2 rounded-full bg-red-500 top-1/4 left-1/3 animate-pulse border border-white" />
            <div className="absolute w-1.5 h-1.5 rounded-full bg-red-400 top-2/3 left-2/3 animate-ping" />
            <div className="absolute w-2 h-2 rounded-full bg-amber-400 top-1/3 left-3/4 animate-pulse" />

            {/* Target labels */}
            <div className="absolute top-[20%] left-[20%] font-mono text-[8px] text-red-500 scale-90 opacity-70">
              [TRGT_01: UAV] <br /> D_8.4KM / V_42KT
            </div>
            <div className="absolute bottom-[25%] right-[25%] font-mono text-[8px] text-red-400 scale-90 opacity-60">
              [TRGT_02: ROTOR] <br /> D_4.2KM / V_12KT
            </div>

            {/* Center point */}
            <div className={`absolute w-1.5 h-1.5 rounded-full transition-colors duration-300 ${isDark ? 'bg-[rgba(200,170,130,1)]' : 'bg-[rgba(139,107,68,1)]'}`} />
          </div>
        )}

        {/* OPTICAL SENSOR BLUEPRINT */}
        {type === 'optical' && (
          <div className="relative w-full h-full max-w-[80%] flex items-center justify-center">
            {/* Camera Reticle */}
            <div className={`absolute inset-0 border flex items-center justify-center rounded-lg transition-colors duration-300 ${isDark ? 'border-white/5' : 'border-[#1b1c1d]/5'}`}>
              {/* Target brackets */}
              <div className={`absolute top-6 left-6 w-8 h-8 border-t-2 border-l-2 transition-colors duration-300 ${isDark ? 'border-white/30' : 'border-[#1b1c1d]/30'}`} />
              <div className={`absolute top-6 right-6 w-8 h-8 border-t-2 border-r-2 transition-colors duration-300 ${isDark ? 'border-white/30' : 'border-[#1b1c1d]/30'}`} />
              <div className={`absolute bottom-6 left-6 w-8 h-8 border-b-2 border-l-2 transition-colors duration-300 ${isDark ? 'border-white/30' : 'border-[#1b1c1d]/30'}`} />
              <div className={`absolute bottom-6 right-6 w-8 h-8 border-b-2 border-r-2 transition-colors duration-300 ${isDark ? 'border-white/30' : 'border-[#1b1c1d]/30'}`} />
              
              {/* Focus center bracket */}
              <div className={`w-24 h-24 border rounded relative flex items-center justify-center animate-pulse transition-colors duration-300 ${isDark ? 'border-[rgba(200,170,130,0.5)]' : 'border-[rgba(139,107,68,0.5)]'}`}>
                <div className={`w-3 h-px transition-colors duration-300 ${isDark ? 'bg-[rgba(200,170,130,1)]' : 'bg-[rgba(139,107,68,1)]'}`} />
                <div className={`h-3 w-px transition-colors duration-300 ${isDark ? 'bg-[rgba(200,170,130,1)]' : 'bg-[rgba(139,107,68,1)]'}`} />
                
                {/* Simulated lock overlay */}
                <span className={`absolute -bottom-5 font-mono text-[8px] tracking-widest font-bold transition-colors duration-300 ${isDark ? 'text-[rgba(200,170,130,1)]' : 'text-[rgba(139,107,68,1)]'}`}>
                  AUTO_LOCK
                </span>
              </div>
            </div>

            {/* Scanning line overlay */}
            <div 
              className={`absolute left-0 right-0 h-0.5 transition-all duration-300 ${
                isDark 
                  ? 'bg-[rgba(200,170,130,0.4)] shadow-[0_0_10px_rgba(200,170,130,0.8)]' 
                  : 'bg-[rgba(139,107,68,0.5)] shadow-[0_0_10px_rgba(139,107,68,0.6)]'
              }`}
              style={{
                animation: 'optical-scan 3s ease-in-out infinite'
              }}
            />

            {/* Dials */}
            <div className={`absolute bottom-4 left-8 font-mono text-[8px] flex gap-4 transition-colors duration-300 ${isDark ? 'text-white/40' : 'text-[#1b1c1d]/50'}`}>
              <span>ZOOM: 12.0X</span>
              <span>F/4.5</span>
              <span>FOV: 8.6 DEG</span>
            </div>
            <div className={`absolute bottom-4 right-8 font-mono text-[8px] transition-colors duration-300 ${isDark ? 'text-white/40' : 'text-[#1b1c1d]/50'}`}>
              <span>RGB/LWIR FUSION</span>
            </div>
          </div>
        )}

        {/* LIDAR BLUEPRINT */}
        {type === 'lidar' && (
          <div className="relative w-full h-full max-w-[80%] flex items-center justify-center overflow-hidden">
            {/* Terrain grid lines */}
            <svg 
              className="w-full h-full"
              style={{ maxHeight: '90%' }}
              viewBox="0 0 600 200"
            >
              {/* Perspective laser scanning terrain */}
              <g 
                stroke={isDark ? "rgba(200,170,130,0.3)" : "rgba(139,107,68,0.4)"} 
                strokeWidth="1" 
                fill="none"
                className="transition-all duration-300"
              >
                {/* Horizontal perspective lines */}
                <path d="M 50 150 Q 300 110 550 150" />
                <path d="M 70 130 Q 300 95 530 130" className="animate-pulse" />
                <path d="M 90 110 Q 300 80 510 110" />
                <path d="M 120 90 Q 300 70 480 90" />
                <path d="M 150 70 Q 300 55 450 70" />
                <path d="M 180 55 Q 300 45 420 55" />
                
                {/* Vertical ray beams connecting perspective */}
                <line x1="50" y1="150" x2="180" y2="55" />
                <line x1="150" y1="150" x2="230" y2="55" />
                <line x1="250" y1="150" x2="280" y2="55" />
                <line x1="350" y1="150" x2="320" y2="55" />
                <line x1="450" y1="150" x2="370" y2="55" />
                <line x1="550" y1="150" x2="420" y2="55" />
              </g>

              {/* Hologram terrain points */}
              <g fill={isDark ? "rgba(200,170,130,0.95)" : "rgba(139,107,68,0.95)"} className="transition-all duration-300">
                <circle cx="210" cy="115" r="2.5" className="animate-ping" />
                <circle cx="380" cy="100" r="2" />
                <circle cx="160" cy="85" r="1.5" />
                <circle cx="280" cy="65" r="2" className="animate-pulse" />
                <circle cx="430" cy="120" r="2.5" />
                <circle cx="290" cy="110" r="2" />
                <circle cx="340" cy="80" r="1.5" />
              </g>

              {/* Laser beam */}
              <line 
                x1="300" 
                y1="0" 
                x2="280" 
                y2="65" 
                stroke={isDark ? "rgba(200, 170, 130, 0.7)" : "rgba(139, 107, 68, 0.8)"} 
                strokeWidth="1.5" 
                strokeDasharray="4 2"
                className="animate-pulse transition-all duration-300"
              />
            </svg>

            {/* Diagnostic text */}
            <div className={`absolute top-[75%] left-1/2 -translate-x-1/2 font-mono text-[8px] text-center w-full transition-colors duration-300 ${isDark ? 'text-[rgba(200,170,130,1)]' : 'text-[rgba(139,107,68,1)]'}`}>
              LIDAR SCANNING WIREFRAME // POINTS COUNT: 402,912 // RESOLUTION: 1.5MM
            </div>
          </div>
        )}

        {/* SIGNAL BLUEPRINT (RF/Oscilloscope) */}
        {type === 'signal' && (
          <div className="relative w-full h-full max-w-[85%] flex items-center justify-center">
            {/* Oscilloscope background grid */}
            <div className={`absolute inset-0 border rounded flex items-center justify-center transition-colors duration-300 ${isDark ? 'border-white/5' : 'border-[#1b1c1d]/5'}`}>
              {/* Horizontal center line */}
              <div className={`absolute left-0 right-0 h-px transition-colors duration-300 ${isDark ? 'bg-white/10' : 'bg-[#1b1c1d]/10'}`} />
            </div>

            {/* Animated waveforms */}
            <svg viewBox="0 0 500 120" className="w-full h-24 overflow-visible">
              {/* Wave 1: Carrier */}
              <path
                d="M0,60 C50,20 100,100 150,60 C200,20 250,100 300,60 C350,20 400,100 450,60 L500,60"
                fill="none"
                stroke={isDark ? "rgba(200, 170, 130, 0.8)" : "rgba(139, 107, 68, 0.8)"}
                strokeWidth="1.5"
                className="animated-wave transition-all duration-300"
                style={{
                  strokeDasharray: '500',
                  strokeDashoffset: '0',
                  animation: 'signal-flow 10s linear infinite'
                }}
              />
              {/* Wave 2: Glitched high freq */}
              <path
                d="M0,60 Q30,50 60,60 T120,60 T180,60 T240,60 T300,60 T360,60 T420,60 T480,60 L500,60"
                fill="none"
                stroke={isDark ? "rgba(255, 255, 255, 0.2)" : "rgba(27, 28, 29, 0.15)"}
                strokeWidth="1"
                className="transition-all duration-300"
                style={{
                  animation: 'signal-flow-fast 4s linear infinite'
                }}
              />
            </svg>

            {/* Pulse overlays */}
            <div className={`absolute top-1/3 left-1/3 flex items-center gap-1 font-mono text-[8px] px-2 py-0.5 rounded border transition-all duration-300 ${
              isDark 
                ? 'bg-black/80 text-[rgba(200,170,130,1)] border-amber-500/20' 
                : 'bg-[#eceae0] text-[rgba(120,90,50,1)] border-[rgba(139,107,68,0.2)] shadow-sm'
            }`}>
              <span className="w-1.5 h-1.5 bg-amber-500 rounded-full animate-ping" />
              PEAK: 4.86 GHz [DECODED]
            </div>

            <div className={`absolute bottom-1 right-2 font-mono text-[8px] transition-colors duration-300 ${isDark ? 'text-white/30' : 'text-[#1b1c1d]/40'}`}>
              BANDWIDTH: 1.2 GHz
            </div>
          </div>
        )}
      </div>

      {/* CSS Styles for the Animations */}
      <style>{`
        @keyframes radar-sweep {
          from {
            transform: translate(-50%, -50%) rotate(0deg);
          }
          to {
            transform: translate(-50%, -50%) rotate(360deg);
          }
        }
        @keyframes optical-scan {
          0% {
            top: 10%;
          }
          50% {
            top: 90%;
          }
          100% {
            top: 10%;
          }
        }
        @keyframes signal-flow {
          to {
            stroke-dashoffset: -1000;
          }
        }
        @keyframes signal-flow-fast {
          0% {
            transform: translateX(0);
          }
          100% {
            transform: translateX(-50%);
          }
        }
        .animate-spin-slow {
          animation: spin 8s linear infinite;
        }
        @keyframes spin {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
      `}</style>
    </div>
  );
}

