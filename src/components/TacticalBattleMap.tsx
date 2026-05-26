import { useState, useRef, useEffect } from 'react';
import { Trash2, Shield, Radio, Bomb, Navigation as DronIcon, Crosshair } from 'lucide-react';
import { useAppState } from '../context/AppContext';
import type { TacticalPoint, OperationMapConfig } from '../config';

// Safe fallback configuration defined OUTSIDE component to prevent infinite recreation and reference changes
const defaultConfig: OperationMapConfig = {
  title: "RED DE INTERCEPCIÓN DRF - SECTOR ALPHA",
  description: "Simulación de despliegue defensivo pasivo perimetral. Detección de intrusión UAS en zona restringida y triangulación.",
  points: [
    { id: '1', label: "DETECTOR DRF Alpha-1", x: 25, y: 70, type: 'sensor', description: "Estación de escucha pasiva activa. Triangulando." },
    { id: '2', label: "DETECTOR DRF Alpha-2", x: 75, y: 70, type: 'sensor', description: "Estación perimetral de escucha pasiva en espera." },
    { id: '3', label: "UAV INTRUSO (RCS: 0.05m²)", x: 50, y: 25, type: 'threat', description: "Vehículo hostil no tripulado detectado a 3.4km. Frecuencia: 5.8GHz." },
    { id: '4', label: "COMANDO CENTRAL (C4ISR)", x: 50, y: 85, type: 'hq', description: "Centro de operaciones de defensa unificada." },
    { id: '5', label: "INTERCEPTOR Sentinel-X", x: 62, y: 45, type: 'drone', description: "Dron cazador amigable en curso de interceptación." }
  ]
};

interface TacticalBattleMapProps {
  config?: OperationMapConfig;
  isEditing?: boolean;
  onUpdateConfig?: (config: OperationMapConfig) => void;
}

export default function TacticalBattleMap({
  config,
  isEditing = false,
  onUpdateConfig
}: TacticalBattleMapProps) {
  const { theme } = useAppState();
  const isDark = theme === 'dark';

  const containerRef = useRef<HTMLDivElement>(null);
  const [selectedPointId, setSelectedPointId] = useState<string | null>(null);
  const [draggingPointId, setDraggingPointId] = useState<string | null>(null);
  const [scanTelemetry, setScanTelemetry] = useState({
    gpsRef: 'GPS: 40°26\'23.4"N 3°41\'20.2"W',
    scale: '1 : 25,000',
    decibel: '-72 dBm',
    targets: 0
  });

  const activeConfig = config && config.points ? config : defaultConfig;
  const { title, description, points } = activeConfig;

  // Track target count
  useEffect(() => {
    setScanTelemetry(prev => ({
      ...prev,
      targets: points.filter(p => p.type === 'threat').length
    }));
  }, [points]);

  // Periodic GPS drift simulation to make HUD alive
  useEffect(() => {
    const interval = setInterval(() => {
      setScanTelemetry(prev => ({
        ...prev,
        decibel: `-${Math.floor(Math.random() * (79 - 68) + 68)} dBm`
      }));
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  // Update a single point property
  const handleUpdatePoint = (id: string, updatedFields: Partial<TacticalPoint>) => {
    if (onUpdateConfig) {
      const updatedPoints = points.map(p => p.id === id ? { ...p, ...updatedFields } : p);
      onUpdateConfig({
        ...activeConfig,
        points: updatedPoints
      });
    }
  };

  // Delete a point
  const handleDeletePoint = (id: string) => {
    if (onUpdateConfig) {
      const updatedPoints = points.filter(p => p.id !== id);
      onUpdateConfig({
        ...activeConfig,
        points: updatedPoints
      });
      if (selectedPointId === id) setSelectedPointId(null);
    }
  };

  // Add a new point on click or button
  const handleAddPoint = (xVal = 50, yVal = 50, typeVal: TacticalPoint['type'] = 'threat') => {
    if (onUpdateConfig) {
      const newId = String(Date.now());
      const newPoint: TacticalPoint = {
        id: newId,
        label: `NUEVA UNIDAD ${points.length + 1}`,
        x: Math.round(xVal),
        y: Math.round(yVal),
        type: typeVal,
        description: "Coordenadas tácticas añadidas."
      };
      onUpdateConfig({
        ...activeConfig,
        points: [...points, newPoint]
      });
      setSelectedPointId(newId);
    }
  };

  // Add point on clicking directly on the SVG map
  const handleMapClick = (e: React.MouseEvent<SVGSVGElement>) => {
    if (!isEditing || draggingPointId) return;
    
    // Prevent adding if clicking directly on a marker node
    const target = e.target as SVGElement;
    if (target.closest('.tactical-marker')) return;

    if (containerRef.current) {
      const rect = containerRef.current.getBoundingClientRect();
      const xPercent = ((e.clientX - rect.left) / rect.width) * 100;
      const yPercent = ((e.clientY - rect.top) / rect.height) * 100;
      
      // Default to adding a threat, can be changed in panel
      handleAddPoint(xPercent, yPercent, 'threat');
    }
  };

  // Drag and Drop implementation
  const handleMouseDown = (id: string, e: React.MouseEvent) => {
    if (!isEditing) return;
    e.stopPropagation();
    setDraggingPointId(id);
    setSelectedPointId(id);
  };

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!isEditing || !draggingPointId || !containerRef.current) return;
    
    const rect = containerRef.current.getBoundingClientRect();
    let xPercent = ((e.clientX - rect.left) / rect.width) * 100;
    let yPercent = ((e.clientY - rect.top) / rect.height) * 100;

    // Constrain within bounds 2% to 98%
    xPercent = Math.max(2, Math.min(98, xPercent));
    yPercent = Math.max(2, Math.min(98, yPercent));

    handleUpdatePoint(draggingPointId, {
      x: Math.round(xPercent),
      y: Math.round(yPercent)
    });
  };

  const handleMouseUp = () => {
    setDraggingPointId(null);
  };

  // SVG lines connecting nodes to build a beautiful grid
  const renderTacticalLinks = () => {
    const links: React.ReactNode[] = [];
    const sensors = points.filter(p => p.type === 'sensor');
    const threats = points.filter(p => p.type === 'threat');
    const hqs = points.filter(p => p.type === 'hq');
    const drones = points.filter(p => p.type === 'drone');

    let linkKey = 0;

    // 1. Link Sensors to Threats (Radar scans)
    sensors.forEach(sensor => {
      threats.forEach(threat => {
        links.push(
          <g key={`sensor-threat-${linkKey++}`}>
            <line
              x1={`${sensor.x}%`}
              y1={`${sensor.y}%`}
              x2={`${threat.x}%`}
              y2={`${threat.y}%`}
              stroke="rgba(245, 158, 11, 0.4)"
              strokeWidth="1.5"
              strokeDasharray="4, 4"
              className="pulse-laser-amber"
            />
            {/* Pulsing signal dot moving along line */}
            <circle r="3" fill="#f59e0b" className="signal-dot">
              <animateMotion
                dur="3s"
                repeatCount="indefinite"
                path={`M ${sensor.x}% ${sensor.y}% L ${threat.x}% ${threat.y}%`}
                keyPoints="0;1"
                keyTimes="0;1"
              />
            </circle>
          </g>
        );
      });
    });

    // 2. Link Sensors to HQ (Telemetry feeding)
    sensors.forEach(sensor => {
      hqs.forEach(hq => {
        links.push(
          <line
            key={`sensor-hq-${linkKey++}`}
            x1={`${sensor.x}%`}
            y1={`${sensor.y}%`}
            x2={`${hq.x}%`}
            y2={`${hq.y}%`}
            stroke="rgba(34, 197, 94, 0.3)"
            strokeWidth="1"
            strokeDasharray="5, 3"
            className="pulse-laser-green"
          />
        );
      });
    });

    // 3. Link HQ to Drones (Command transmission)
    hqs.forEach(hq => {
      drones.forEach(drone => {
        links.push(
          <line
            key={`hq-drone-${linkKey++}`}
            x1={`${hq.x}%`}
            y1={`${hq.y}%`}
            x2={`${drone.x}%`}
            y2={`${drone.y}%`}
            stroke="rgba(59, 130, 246, 0.4)"
            strokeWidth="1.2"
            strokeDasharray="3, 3"
            className="pulse-laser-blue"
          />
        );
      });
    });

    // 4. Link Drones to Threats (Intercept Vector)
    drones.forEach(drone => {
      threats.forEach(threat => {
        links.push(
          <g key={`drone-threat-${linkKey++}`}>
            <line
              x1={`${drone.x}%`}
              y1={`${drone.y}%`}
              x2={`${threat.x}%`}
              y2={`${threat.y}%`}
              stroke="rgba(239, 68, 68, 0.5)"
              strokeWidth="2"
              strokeDasharray="6, 2"
              className="pulse-laser-red"
            />
            {/* Threat crosshair indicator line */}
            <circle
              cx={`${threat.x}%`}
              cy={`${threat.y}%`}
              r="22"
              fill="none"
              stroke="rgba(239, 68, 68, 0.25)"
              strokeWidth="1"
              strokeDasharray="2, 2"
              className="animate-spin-slow"
            />
          </g>
        );
      });
    });

    return links;
  };

  const selectedPoint = points.find(p => p.id === selectedPointId);

  return (
    <div className="relative w-full flex flex-col gap-6" onMouseUp={handleMouseUp}>
      {/* Title & Description */}
      <div className={`flex flex-col gap-1.5 border-l-2 pl-4 transition-colors duration-300 ${isDark ? 'border-amber-500/60' : 'border-amber-600/80'}`}>
        {isEditing ? (
          <div className={`flex flex-col gap-2 p-3 rounded-lg w-full border transition-all duration-300 ${
            isDark ? 'bg-white/[0.01] border-amber-500/20' : 'bg-black/[0.02] border-amber-600/20'
          }`}>
            <input 
              type="text"
              value={title}
              onChange={(e) => onUpdateConfig && onUpdateConfig({ ...activeConfig, title: e.target.value })}
              className={`border rounded px-2.5 py-1.5 text-[14px] font-mono font-bold focus:outline-none transition-colors duration-300 ${
                isDark ? 'bg-white/5 border-white/10 text-white' : 'bg-black/5 border-[#1b1c1d]/15 text-[#1b1c1d]'
              }`}
              placeholder="Título del Mapa Operativo"
            />
            <textarea
              value={description}
              onChange={(e) => onUpdateConfig && onUpdateConfig({ ...activeConfig, description: e.target.value })}
              rows={2}
              className={`border rounded px-2.5 py-1.5 text-[12px] focus:outline-none transition-colors duration-300 ${
                isDark ? 'bg-white/5 border-white/10 text-white/70' : 'bg-black/5 border-[#1b1c1d]/15 text-[#1b1c1d]/80'
              }`}
              placeholder="Breve descripción operacional..."
            />
          </div>
        ) : (
          <>
            <h3 className={`font-mono text-[14px] uppercase tracking-wider font-bold transition-colors duration-300 ${isDark ? 'text-white' : 'text-[#1b1c1d]'}`}>
              {title}
            </h3>
            <p className={`text-[12px] leading-relaxed max-w-3xl transition-colors duration-300 ${isDark ? 'text-white/60' : 'text-[#1b1c1d]/70'}`}>
              {description}
            </p>
          </>
        )}
      </div>

      {/* Main Grid Wrapper */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        
        {/* Map Canvas - 8 columns */}
        <div className="lg:col-span-8 flex flex-col gap-2">
          {isEditing && (
            <div className={`flex justify-between items-center px-4 py-2.5 rounded-lg text-[10px] font-mono border transition-all duration-300 ${
              isDark 
                ? 'bg-amber-500/5 border-amber-500/20 text-amber-400' 
                : 'bg-amber-50/50 border-amber-600/20 text-amber-700'
            }`}>
              <span>🛠️ MODO EDITOR: Haz clic en el mapa para CREAR amenazas, o ARRASTRA unidades para cambiarlas de lugar.</span>
              <div className="flex gap-2">
                <button
                  onClick={() => handleAddPoint(40, 50, 'sensor')}
                  className="bg-amber-500 hover:bg-amber-400 text-black px-2 py-1 rounded font-bold transition-all cursor-pointer text-[10px]"
                >
                  + Estación DRF
                </button>
                <button
                  onClick={() => handleAddPoint(50, 30, 'threat')}
                  className="bg-red-500 hover:bg-red-400 text-white px-2 py-1 rounded font-bold transition-all cursor-pointer text-[10px]"
                >
                  + Dron Hostil
                </button>
              </div>
            </div>
          )}

          <div
            ref={containerRef}
            className={`relative w-full overflow-hidden rounded-xl border select-none transition-all duration-300 ${
              isDark 
                ? 'border-white/10 bg-black/80' 
                : 'border-[#1b1c1d]/15 bg-[#e6e4d9]/90'
            }`}
            style={{
              aspectRatio: '21/9',
              minHeight: 330,
              boxShadow: isDark
                ? 'inset 0 0 50px rgba(0,0,0,0.9), 0 12px 40px rgba(0,0,0,0.5)'
                : 'inset 0 0 50px rgba(0,0,0,0.06), 0 12px 40px rgba(0,0,0,0.08)'
            }}
            onMouseMove={handleMouseMove}
          >
            {/* Tactical grid backdrop */}
            <div 
              className="absolute inset-0 opacity-[0.08] pointer-events-none transition-opacity duration-300"
              style={{
                backgroundImage: isDark
                  ? 'linear-gradient(rgba(255,255,255,0.15) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.15) 1px, transparent 1px)'
                  : 'linear-gradient(rgba(27,28,29,0.18) 1px, transparent 1px), linear-gradient(90deg, rgba(27,28,29,0.18) 1px, transparent 1px)',
                backgroundSize: '25px 25px',
              }}
            />

            {/* Glowing Sweep Line */}
            <div 
              className={`absolute top-0 bottom-0 w-px pointer-events-none transition-all duration-300 ${
                isDark 
                  ? 'bg-amber-500/20 shadow-[0_0_15px_rgba(245,158,11,0.5)]' 
                  : 'bg-amber-600/35 shadow-[0_0_15px_rgba(217,119,6,0.4)]'
              }`}
              style={{
                animation: 'radar-sweep-line 8s linear infinite'
              }}
            />

            {/* HUD Overlay - Top Left */}
            <div className={`absolute top-4 left-4 z-20 flex flex-col gap-0.5 font-mono text-[8px] transition-colors duration-300 ${
              isDark ? 'text-[rgba(200,170,130,0.7)]' : 'text-[rgba(120,90,50,0.95)]'
            } pointer-events-none`}>
              <span className={`text-[9px] font-bold tracking-widest uppercase transition-colors duration-300 ${isDark ? 'text-white' : 'text-[#1b1c1d]'}`}>
                BATTLEMAP // OPERACIÓN_ACTIVA
              </span>
              <span>GRID_COORDS: {scanTelemetry.gpsRef}</span>
              <span>ESCALA: {scanTelemetry.scale}</span>
              <span>ESTADO: {scanTelemetry.targets > 0 ? 'ALERTA_INTRUSIÓN' : 'SEGURO'}</span>
            </div>

            {/* HUD Overlay - Top Right */}
            <div className={`absolute top-4 right-4 z-20 flex flex-col items-end font-mono text-[8px] transition-colors duration-300 ${
              isDark ? 'text-white/40' : 'text-[#1b1c1d]/50'
            } pointer-events-none`}>
              <span>SCANNER: AUTO_PASSIVE</span>
              <span>SIG_POW: {scanTelemetry.decibel}</span>
              <span>CONTACTOS: {scanTelemetry.targets} DETECTADOS</span>
            </div>

            {/* Compass Rose vector element */}
            <div className="absolute bottom-4 left-4 z-10 w-12 h-12 opacity-20 pointer-events-none">
              <svg viewBox="0 0 100 100" className={`w-full h-full fill-none stroke-1 transition-colors duration-300 ${isDark ? 'stroke-white' : 'stroke-[#1b1c1d]'}`}>
                <circle cx="50" cy="50" r="45" />
                <circle cx="50" cy="50" r="10" />
                <line x1="50" y1="5" x2="50" y2="95" />
                <line x1="5" y1="50" x2="95" y2="50" />
                <path d="M 50 5 L 53 40 L 50 50 L 47 40 Z" fill={isDark ? "rgba(255,255,255,0.2)" : "rgba(27,28,29,0.2)"} />
                <path d="M 50 95 L 53 60 L 50 50 L 47 60 Z" fill={isDark ? "rgba(255,255,255,0.2)" : "rgba(27,28,29,0.2)"} />
              </svg>
            </div>

            {/* Interactive SVG Canvas */}
            <svg 
              className="absolute inset-0 w-full h-full z-10 overflow-visible"
              onClick={handleMapClick}
            >
              {/* Static target range rings */}
              <circle cx="50%" cy="50%" r="90" fill="none" stroke={isDark ? "rgba(255, 255, 255, 0.03)" : "rgba(0, 0, 0, 0.04)"} strokeWidth="1" className="transition-colors duration-300" />
              <circle cx="50%" cy="50%" r="180" fill="none" stroke={isDark ? "rgba(255, 255, 255, 0.02)" : "rgba(0, 0, 0, 0.025)"} strokeWidth="1" className="transition-colors duration-300" />

              {/* Render dynamic communication links */}
              {renderTacticalLinks()}

              {/* Render Markers */}
              {points.map((point) => {
                const isSelected = selectedPointId === point.id;
                const isDragging = draggingPointId === point.id;

                let markerColor = 'rgba(59, 130, 246, 1)'; // blue for drone/hq
                if (point.type === 'threat') markerColor = 'rgba(239, 68, 68, 1)'; // red
                if (point.type === 'sensor') markerColor = 'rgba(245, 158, 11, 1)'; // amber
                if (point.type === 'hq') markerColor = 'rgba(34, 197, 94, 1)'; // green

                return (
                  <g 
                    key={point.id}
                    className="tactical-marker cursor-grab active:cursor-grabbing group/marker"
                    onMouseDown={(e) => handleMouseDown(point.id, e)}
                    onClick={(e) => { e.stopPropagation(); setSelectedPointId(point.id); }}
                  >
                    {/* Glowing highlight anchor */}
                    <circle
                      cx={`${point.x}%`}
                      cy={`${point.y}%`}
                      r={isSelected || isDragging ? '18' : '12'}
                      fill="none"
                      stroke={markerColor}
                      strokeWidth={isSelected ? '2' : '1'}
                      className="transition-all duration-300 opacity-60 group-hover/marker:opacity-100 animate-pulse"
                    />

                    {/* Vector Node Marker Representation (relative translations to keep SVG syntax valid without percent signs inside points/d) */}
                    
                    {/* THREAT: Red crosshair diamond */}
                    {point.type === 'threat' && (
                      <g style={{ transform: `translate(${point.x}%, ${point.y}%)` }} className="transition-all duration-300">
                        <path
                          d="M 0,-8 L 6,0 L 0,8 L -6,0 Z"
                          fill="rgba(239, 68, 68, 0.4)"
                          stroke="rgba(239, 68, 68, 1)"
                          strokeWidth="1.5"
                        />
                      </g>
                    )}

                    {/* SENSOR: Radar dish antenna */}
                    {point.type === 'sensor' && (
                      <circle
                        cx={`${point.x}%`}
                        cy={`${point.y}%`}
                        r="6"
                        fill="rgba(245, 158, 11, 0.4)"
                        stroke="rgba(245, 158, 11, 1)"
                        strokeWidth="1.5"
                      />
                    )}

                    {/* COMMAND HQ: Hexagonal Command Shield */}
                    {point.type === 'hq' && (
                      <circle
                        cx={`${point.x}%`}
                        cy={`${point.y}%`}
                        r="7"
                        fill="rgba(34, 197, 94, 0.3)"
                        stroke="rgba(34, 197, 94, 1)"
                        strokeWidth="1.5"
                      />
                    )}

                    {/* FRIENDLY DRONE: Glowing Triangle */}
                    {point.type === 'drone' && (
                      <g style={{ transform: `translate(${point.x}%, ${point.y}%)` }} className="transition-all duration-300">
                        <polygon
                          points="0,-8 -6,6 6,6"
                          fill="rgba(59, 130, 246, 0.4)"
                          stroke="rgba(59, 130, 246, 1)"
                          strokeWidth="1.5"
                        />
                      </g>
                    )}

                    {/* Interactive label */}
                    <text
                      x={`${point.x}%`}
                      y={`${point.y + 3.5}%`}
                      textAnchor="middle"
                      fill={isDark ? "#ffffff" : "#1b1c1d"}
                      className="font-mono text-[8px] font-semibold select-none drop-shadow-[0_1px_2px_rgba(0,0,0,0.5)] opacity-80 group-hover/marker:opacity-100 transition-colors duration-300"
                    >
                      {point.label}
                    </text>
                  </g>
                );
              })}
            </svg>
          </div>
        </div>

        {/* Selected Marker Detail Card - 4 columns */}
        <div className="lg:col-span-4 flex flex-col gap-4 w-full">
          
          {/* Detail card display */}
          <div 
            className={`p-5 rounded-xl border backdrop-blur-xl transition-all duration-300 min-h-[330px] ${
              isDark 
                ? 'bg-black/60 border-white/5 text-white' 
                : 'bg-[#eceae0]/80 border-[#1b1c1d]/10 text-[#1b1c1d]'
            }`}
            style={{
              borderColor: selectedPoint 
                ? (isDark ? 'rgba(245, 158, 11, 0.3)' : 'rgba(217, 119, 6, 0.4)') 
                : (isDark ? 'rgba(255, 255, 255, 0.05)' : 'rgba(27, 28, 29, 0.1)'),
              boxShadow: selectedPoint 
                ? (isDark ? '0 8px 32px rgba(245, 158, 11, 0.05)' : '0 8px 32px rgba(217, 119, 6, 0.06)') 
                : 'none'
            }}
          >
            {selectedPoint ? (
              <div className="flex flex-col gap-4 h-full justify-between">
                <div className="flex flex-col gap-3">
                  <div className={`flex justify-between items-start border-b pb-3 transition-colors duration-300 ${isDark ? 'border-white/5' : 'border-[#1b1c1d]/10'}`}>
                    <span className={`font-mono text-[10px] tracking-widest uppercase font-bold flex items-center gap-1.5 transition-colors duration-300 ${isDark ? 'text-amber-500' : 'text-amber-700'}`}>
                      {selectedPoint.type === 'threat' && <Bomb size={12} className="text-red-400" />}
                      {selectedPoint.type === 'sensor' && <Radio size={12} className="text-amber-500" />}
                      {selectedPoint.type === 'hq' && <Shield size={12} className="text-green-500" />}
                      {selectedPoint.type === 'drone' && <DronIcon size={12} className="text-blue-500" />}
                      TELEMETRÍA_{selectedPoint.type.toUpperCase()}
                    </span>
                    {isEditing && (
                      <button
                        type="button"
                        onClick={() => handleDeletePoint(selectedPoint.id)}
                        className="text-red-400 hover:text-red-300 transition-colors p-1 rounded hover:bg-white/5 cursor-pointer border-none bg-transparent"
                        title="Borrar unidad"
                      >
                        <Trash2 size={13} />
                      </button>
                    )}
                  </div>

                  {isEditing ? (
                    /* Editor fields for selected point */
                    <div className="flex flex-col gap-3">
                      <div className="flex flex-col gap-1">
                        <label className={`text-[8px] font-mono uppercase transition-colors duration-300 ${isDark ? 'text-white/40' : 'text-[#1b1c1d]/50'}`}>Nombre Comercial / Unidad</label>
                        <input
                          type="text"
                          value={selectedPoint.label}
                          onChange={(e) => handleUpdatePoint(selectedPoint.id, { label: e.target.value })}
                          className={`border rounded px-2 py-1 text-[11px] font-mono focus:outline-none transition-colors duration-300 ${
                            isDark ? 'bg-white/5 border-white/10 text-white' : 'bg-black/5 border-[#1b1c1d]/15 text-[#1b1c1d]'
                          }`}
                        />
                      </div>
                      
                      <div className="flex flex-col gap-1">
                        <label className={`text-[8px] font-mono uppercase transition-colors duration-300 ${isDark ? 'text-white/40' : 'text-[#1b1c1d]/50'}`}>Tipo de Firma Táctica</label>
                        <select
                          value={selectedPoint.type}
                          onChange={(e) => handleUpdatePoint(selectedPoint.id, { type: e.target.value as any })}
                          className={`border rounded px-2 py-1 text-[11px] font-mono focus:outline-none transition-colors duration-300 ${
                            isDark ? 'bg-[#141414] border-white/10 text-white' : 'bg-[#e6e4d9] border-[#1b1c1d]/15 text-[#1b1c1d]'
                          }`}
                        >
                          <option value="threat">Amenaza Aérea (Red Diamond)</option>
                          <option value="sensor">Estación DRF Pasiva (Amber Node)</option>
                          <option value="hq">Cuartel Central C4ISR (Green Shield)</option>
                          <option value="drone">Caza Dron Amistoso (Blue Delta)</option>
                        </select>
                      </div>

                      <div className="flex flex-col gap-1">
                        <label className={`text-[8px] font-mono uppercase transition-colors duration-300 ${isDark ? 'text-white/40' : 'text-[#1b1c1d]/50'}`}>Detalles de Operación</label>
                        <textarea
                          value={selectedPoint.description || ''}
                          onChange={(e) => handleUpdatePoint(selectedPoint.id, { description: e.target.value })}
                          rows={3}
                          className={`border rounded px-2 py-1 text-[11px] focus:outline-none resize-none transition-colors duration-300 ${
                            isDark ? 'bg-white/5 border-white/10 text-white/80' : 'bg-black/5 border-[#1b1c1d]/15 text-[#1b1c1d]/90'
                          }`}
                        />
                      </div>

                      <div className={`flex justify-between text-[9px] font-mono pt-1 transition-colors duration-300 ${isDark ? 'text-white/30' : 'text-[#1b1c1d]/40'}`}>
                        <span>LAT_COOR: {selectedPoint.x}%</span>
                        <span>LON_COOR: {selectedPoint.y}%</span>
                      </div>
                    </div>
                  ) : (
                    /* Display fields for selected point */
                    <div className="flex flex-col gap-3">
                      <div className="flex flex-col gap-1">
                        <span className={`font-semibold text-[13px] font-mono block transition-colors duration-300 ${isDark ? 'text-white' : 'text-[#1b1c1d]'}`}>
                          {selectedPoint.label}
                        </span>
                        <span className={`text-[9px] font-mono transition-colors duration-300 ${isDark ? 'text-white/30' : 'text-[#1b1c1d]/40'}`}>
                          COORDINATES GPS // X: {selectedPoint.x}.00, Y: {selectedPoint.y}.00
                        </span>
                      </div>

                      <p className={`text-[12px] leading-relaxed transition-colors duration-300 ${isDark ? 'text-white/70' : 'text-[#1b1c1d]/80'}`}>
                        {selectedPoint.description || 'Sin descripción de operaciones asignada.'}
                      </p>

                      <div className={`h-px transition-colors duration-300 ${isDark ? 'bg-white/5' : 'bg-[#1b1c1d]/10'} my-1`} />

                      <div className={`flex flex-col gap-1 font-mono text-[9px] transition-colors duration-300 ${isDark ? 'text-white/40' : 'text-[#1b1c1d]/50'}`}>
                        <span className="flex justify-between">
                          <span>FRECUENCIA_TÁCTICA:</span>
                          <span className={`font-semibold transition-colors duration-300 ${isDark ? 'text-white/60' : 'text-[#1b1c1d]/75'}`}>{selectedPoint.type === 'threat' ? '5.8 GHz' : '9.4 GHz'}</span>
                        </span>
                        <span className="flex justify-between">
                          <span>POTENCIA_SENSIBLE:</span>
                          <span className={`font-semibold transition-colors duration-300 ${isDark ? 'text-white/60' : 'text-[#1b1c1d]/75'}`}>{scanTelemetry.decibel}</span>
                        </span>
                      </div>
                    </div>
                  )}
                </div>

                <div className={`text-[8px] font-mono border-t pt-3 transition-colors duration-300 ${isDark ? 'text-white/30 border-white/5' : 'text-[#1b1c1d]/40 border-[#1b1c1d]/10'}`}>
                  Pulse en cualquier marcador del mapa para cargar su canal de telemetría seguro en este panel lateral.
                </div>
              </div>
            ) : (
              <div className="flex flex-col items-center justify-center h-full text-center py-10 gap-3">
                <Crosshair size={24} className={`animate-pulse transition-colors duration-300 ${isDark ? 'text-white/20' : 'text-[#1b1c1d]/20'}`} />
                <div>
                  <h4 className={`font-mono text-[11px] uppercase tracking-wider mb-1 transition-colors duration-300 ${isDark ? 'text-white' : 'text-[#1b1c1d]'}`}>Sin Unidad Seleccionada</h4>
                  <p className={`text-[11px] leading-relaxed max-w-[200px] mx-auto transition-colors duration-300 ${isDark ? 'text-white/40' : 'text-[#1b1c1d]/50'}`}>
                    Haga clic sobre cualquier marcador táctico en el mapa para cargar su telemetría encriptada.
                  </p>
                </div>
              </div>
            )}
          </div>
        </div>

      </div>

      <style>{`
        @keyframes radar-sweep-line {
          0% { left: 0%; opacity: 0.1; }
          45% { opacity: 0.4; }
          55% { opacity: 0.4; }
          100% { left: 100%; opacity: 0.1; }
        }
        .pulse-laser-amber {
          animation: pulse-laser 2s infinite;
        }
        .pulse-laser-green {
          animation: pulse-laser 2.5s infinite;
        }
        .pulse-laser-blue {
          animation: pulse-laser 1.8s infinite;
        }
        .pulse-laser-red {
          animation: pulse-laser 1.2s infinite;
        }
        @keyframes pulse-laser {
          0% { opacity: 0.25; }
          50% { opacity: 0.75; }
          100% { opacity: 0.25; }
        }
        .signal-dot {
          filter: drop-shadow(0 0 4px currentColor);
        }
      `}</style>
    </div>
  );
}
