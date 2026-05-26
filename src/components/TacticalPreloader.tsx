import { useEffect, useState } from 'react';

export default function TacticalPreloader() {
  const [progress, setProgress] = useState(0);
  const [visible, setVisible] = useState(true);
  const [fade, setFade] = useState(false);
  const [logs, setLogs] = useState<string[]>([]);

  const bootMessages = [
    'CONNECTING SECURE UPLINK...',
    'INITIALIZING QUANTUM ENCRYPTION...',
    'SCANNING TACTICAL INFRASTRUCTURE...',
    'DECRYPTING COMMAND DATA LAYER...',
    'ESTABLISHING GEOSPATIAL NODE CORRELATION...',
    'C4ISR SYSTEM OPERATIONAL.'
  ];

  useEffect(() => {
    // Check if preloader already ran in this session
    const hasLoaded = sessionStorage.getItem('sentinel_preloaded');
    if (hasLoaded === 'true') {
      setVisible(false);
      return;
    }

    let progressTimer: any;
    let logIndex = 0;

    // Add initial log
    setLogs([`[INFO] ${bootMessages[0]}`]);

    const runProgress = () => {
      progressTimer = setInterval(() => {
        setProgress(prev => {
          if (prev >= 100) {
            clearInterval(progressTimer);
            // Finish loader sequence
            setTimeout(() => {
              setFade(true);
              sessionStorage.setItem('sentinel_preloaded', 'true');
              setTimeout(() => {
                setVisible(false);
              }, 800); // Wait for CSS transition
            }, 600);
            return 100;
          }
          
          const step = Math.floor(Math.random() * 15) + 5;
          const nextVal = Math.min(100, prev + step);

          // Add corresponding logs based on progress intervals
          const expectedLogIndex = Math.min(
            bootMessages.length - 1,
            Math.floor((nextVal / 100) * bootMessages.length)
          );

          if (expectedLogIndex > logIndex) {
            logIndex = expectedLogIndex;
            setLogs(l => [...l, `[ OK ] ${bootMessages[expectedLogIndex]}`]);
          }

          return nextVal;
        });
      }, 180);
    };

    runProgress();

    return () => {
      clearInterval(progressTimer);
    };
  }, []);

  if (!visible) return null;

  return (
    <div 
      className={`fixed inset-0 bg-[#070707] z-[99999] flex flex-col justify-between p-8 md:p-16 pointer-events-auto transition-all duration-700 ease-in-out font-mono ${
        fade ? 'opacity-0 scale-105 pointer-events-none' : 'opacity-100 scale-100'
      }`}
    >
      {/* CRT Scanline and Flicker Overlays */}
      <div className="absolute inset-0 bg-[linear-gradient(rgba(18,16,16,0)_50%,rgba(0,0,0,0.35)_50%)] bg-[length:100%_4px] pointer-events-none opacity-20" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_30%,rgba(0,0,0,0.4)_100%)] pointer-events-none" />
      
      {/* Top Telemetry Header */}
      <div className="flex justify-between items-start text-[#c8aa82]/60 text-[10px] tracking-widest uppercase">
        <div className="flex items-center gap-2">
          <span className="w-2 h-2 bg-[#c8aa82] rounded-full animate-pulse" />
          <span>SECURE SYSTEM TERMINAL // BOOT_SEQ: v4.81</span>
        </div>
        <div>UPLINK_ID: SENTINEL-X9</div>
      </div>

      {/* Main Content Area */}
      <div className="flex flex-col justify-center items-center flex-grow max-w-2xl mx-auto w-full gap-8">
        {/* Animated Cyber Logo/Badge */}
        <div className="relative w-20 h-20 border border-[#c8aa82]/20 flex items-center justify-center rounded-lg shadow-[0_0_20px_rgba(200,170,130,0.05)]">
          <div className="absolute inset-2 border border-[#c8aa82]/40 rounded animate-spin" style={{ animationDuration: '6s' }} />
          <div className="absolute inset-4 border-t-2 border-b-2 border-r-2 border-[#c8aa82]/80 rounded animate-spin" style={{ animationDuration: '3s', animationDirection: 'reverse' }} />
          <span className="text-[#c8aa82] text-xs font-bold font-sans">S_D</span>
        </div>

        {/* Live Diagnostics Log Terminal */}
        <div className="w-full bg-black/60 border border-white/5 rounded-xl p-5 md:p-6 text-left flex flex-col gap-2 min-h-[160px] max-h-[220px] overflow-y-auto scrollbar-thin select-none">
          {logs.map((log, idx) => (
            <div 
              key={idx} 
              className={`text-[11px] md:text-xs leading-relaxed tracking-wider transition-all duration-300 ${
                idx === logs.length - 1 ? 'text-[#c8aa82] font-semibold' : 'text-[#c8aa82]/40'
              }`}
            >
              {log}
            </div>
          ))}
        </div>

        {/* Digital Loading Progress Bar */}
        <div className="w-full flex flex-col gap-3">
          <div className="flex justify-between items-center text-[#c8aa82] text-xs font-semibold tracking-widest">
            <span>DIAGNOSTIC PROCESS: {progress}%</span>
            <span>HEX_STREAM: 0x{progress.toString(16).toUpperCase().padStart(2, '0')}FE4</span>
          </div>
          
          {/* Progress bar container */}
          <div className="w-full h-[6px] bg-white/[0.03] border border-white/5 rounded-full overflow-hidden">
            <div 
              className="h-full bg-gradient-to-r from-[#c8aa82]/40 via-[#c8aa82] to-[#c8aa82] rounded-full transition-all duration-200 ease-out shadow-[0_0_8px_rgba(200,170,130,0.6)]"
              style={{ width: `${progress}%` }}
            />
          </div>
        </div>
      </div>

      {/* Bottom Telemetry Footer */}
      <div className="flex justify-between text-[#c8aa82]/30 text-[9px] tracking-wider">
        <div>COGNITIVE MATRIX COMPILING // ENCRYPT_LEVEL: GCM-256</div>
        <div>DO NOT SHUT DOWN SYSTEM</div>
      </div>
    </div>
  );
}
