import { useEffect, useState } from 'react';
import { useAppState } from '../context/AppContext';

export default function TacticalAmbientHud() {
  const { theme } = useAppState();
  const isDark = theme === 'dark';

  const [latency, setLatency] = useState(8);
  const [coords, setCoords] = useState({ lat: '40.4167', lng: '-3.7037' }); // Madrid coords default
  const [systemGrid, setSystemGrid] = useState('SEC_ALPHA_4');

  // Simulate real-time updates for C4ISR telemetry
  useEffect(() => {
    const interval = setInterval(() => {
      setLatency(prev => {
        const change = Math.floor(Math.random() * 3) - 1;
        return Math.max(5, Math.min(15, prev + change));
      });
      
      // Slightly drift coords to simulate orbital drift or tactical movement
      setCoords(prev => {
        const latNum = parseFloat(prev.lat) + (Math.random() - 0.5) * 0.0001;
        const lngNum = parseFloat(prev.lng) + (Math.random() - 0.5) * 0.0001;
        return {
          lat: latNum.toFixed(4),
          lng: lngNum.toFixed(4)
        };
      });

      // Periodic grid sector code change
      if (Math.random() > 0.8) {
        const sectors = ['SEC_ALPHA_4', 'SEC_ALPHA_5', 'SEC_BRAVO_2', 'SEC_TANGO_9'];
        setSystemGrid(sectors[Math.floor(Math.random() * sectors.length)]);
      }
    }, 3000);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden select-none">
      {/* Dynamic Laser Scanning Line */}
      <div 
        className={`absolute left-0 right-0 h-[2px] shadow-sm transition-all duration-300 ${
          isDark 
            ? 'bg-gradient-to-r from-transparent via-[#c8aa82]/20 to-transparent shadow-[0_0_8px_rgba(200,170,130,0.4)]' 
            : 'bg-gradient-to-r from-transparent via-[#8b6b44]/30 to-transparent shadow-[0_0_8px_rgba(139,107,68,0.3)]'
        }`}
        style={{
          animation: 'tactical-sweep 10s infinite linear',
          opacity: 0.6
        }}
      />

      {/* Cybernetic Scanline Overlay */}
      <div className={`absolute inset-0 bg-[linear-gradient(rgba(18,16,16,0)_50%,rgba(0,0,0,0.25)_50%)] bg-[length:100%_4px] transition-opacity duration-300 ${
        isDark ? 'opacity-15' : 'opacity-[0.03]'
      }`} />

      {/* Top Left Corner Bracket & Telemetry */}
      <div className={`absolute top-24 left-6 md:left-12 flex flex-col font-mono text-[9px] tracking-wider transition-colors duration-300 ${
        isDark ? 'text-[#c8aa82]/40' : 'text-[#8b6b44]/75'
      }`}>
        <div className="flex items-center gap-1.5">
          <span className={`w-1.5 h-1.5 rounded-full animate-ping ${isDark ? 'bg-[#c8aa82]/60' : 'bg-[#8b6b44]/80'}`} />
          <span>SYS_STATUS: ACTIVE</span>
        </div>
        <div>GRID: {systemGrid}</div>
      </div>
      <div className={`absolute top-24 left-4 md:left-10 w-4 h-4 border-t border-l transition-colors duration-300 ${
        isDark ? 'border-[#c8aa82]/30' : 'border-[#8b6b44]/45'
      }`} />

      {/* Top Right Corner Bracket & Telemetry */}
      <div className={`absolute top-24 right-6 md:right-12 flex flex-col items-end font-mono text-[9px] tracking-wider transition-colors duration-300 ${
        isDark ? 'text-[#c8aa82]/40' : 'text-[#8b6b44]/75'
      }`}>
        <div>SAT_LINK: ONLINE</div>
        <div>LATENCY: {latency}ms</div>
      </div>
      <div className={`absolute top-24 right-4 md:right-10 w-4 h-4 border-t border-r transition-colors duration-300 ${
        isDark ? 'border-[#c8aa82]/30' : 'border-[#8b6b44]/45'
      }`} />

      {/* Bottom Left Corner Bracket & Telemetry */}
      <div className={`absolute bottom-6 left-6 md:left-12 flex flex-col font-mono text-[9px] tracking-wider z-10 transition-colors duration-300 ${
        isDark ? 'text-[#c8aa82]/40' : 'text-[#8b6b44]/75'
      }`}>
        <div>LOC_COORD: {coords.lat}° N</div>
        <div>          {coords.lng}° W</div>
      </div>
      <div className={`absolute bottom-4 left-4 md:left-10 w-4 h-4 border-b border-l transition-colors duration-300 ${
        isDark ? 'border-[#c8aa82]/30' : 'border-[#8b6b44]/45'
      }`} />

      {/* Bottom Right Corner Bracket & Telemetry */}
      <div className={`absolute bottom-6 right-6 md:right-12 flex flex-col items-end font-mono text-[9px] tracking-wider z-10 transition-colors duration-300 ${
        isDark ? 'text-[#c8aa82]/40' : 'text-[#8b6b44]/75'
      }`}>
        <div>SEC_COMM: ENCRYPTED</div>
        <div>CH_FREQ: 894.25 MHz</div>
      </div>
      <div className={`absolute bottom-4 right-4 md:right-10 w-4 h-4 border-b border-r transition-colors duration-300 ${
        isDark ? 'border-[#c8aa82]/30' : 'border-[#8b6b44]/45'
      }`} />

      {/* Global CSS Styles for Custom Tactical Animations */}
      <style>{`
        @keyframes tactical-sweep {
          0% {
            top: -5%;
          }
          50% {
            top: 105%;
          }
          100% {
            top: -5%;
          }
        }
      `}</style>
    </div>
  );
}
