import React, { createContext, useContext, useState, useEffect } from 'react';
import {
  siteConfig as defaultSiteConfig,
  navigationConfig as defaultNavigationConfig,
  heroConfig as defaultHeroConfig,
  capabilitiesConfig as defaultCapabilitiesConfig,
  capabilityDetailConfig as defaultCapabilityDetailConfig,
  architectureConfig as defaultArchitectureConfig,
  researchConfig as defaultResearchConfig,
  footerConfig as defaultFooterConfig
} from '../config';
import type {
  CapabilityItem,
  CapabilityDetailData,
  ResearchProject,
  TacticalPoint,
  OperationMapConfig
} from '../config';

// Contacto Config Interface
export interface ContactsConfig {
  sectionLabel: string;
  email: string;
  phone: string;
  address: string;
  workingHours: string;
  formTitle: string;
  formSubtitle: string;
  web3FormsAccessKey?: string;
}

export const defaultContactsConfig: ContactsConfig = {
  sectionLabel: "Contacto",
  email: "contacto@sentineldefense.mil",
  phone: "+34 910 123 456",
  address: "Av. de la Constitución, 45, Edificio Alpha, Madrid, España",
  workingHours: "Lunes a Viernes: 08:00 - 17:00 (CET)",
  formTitle: "Solicitar Información Clasificada",
  formSubtitle: "Envíenos sus consultas técnicas o solicitudes de cotización a través de nuestro canal seguro.",
  web3FormsAccessKey: ""
};

// Catalog Item Detail Page Interface
export interface CatalogItemDetail {
  slug: string;
  title: string;
  subtitle: string;
  discipline: string;
  year: string;
  image: string;
  paragraphs: string[];
  blueprintType: 'radar' | 'optical' | 'lidar' | 'signal';
  specs: { label: string; value: string }[];
  galleryLayout?: 'carousel' | 'bento' | 'grid';
  images?: string[];
  videoUrl?: string;
  operationMap?: OperationMapConfig;
}

// Helper to slugify
export const slugify = (text: string) => {
  return text
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '') // remove accents
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)/g, '');
};

// Initial default details for the 12 catalog items
export const defaultCatalogDetails: Record<string, CatalogItemDetail> = {
  "tms-4000-multiespectral": {
    slug: "tms-4000-multiespectral",
    title: "TMS-4000 Multiespectral",
    subtitle: "Sensor táctico multiespectral para reconocimiento terrestre y aéreo en 8K.",
    discipline: "Sensor Óptico",
    year: "2026",
    image: "images/research-1.jpg",
    blueprintType: "optical",
    paragraphs: [
      "El TMS-4000 de Sentinel Defense es un sensor óptico de última generación diseñado para operar bajo las condiciones de combate más adversas. Integra una cámara óptica RGB de resolución ultra alta 8K junto con un sensor de infrarrojo térmico de onda larga (LWIR).",
      "El procesador digital embebido de IA combina ambas señales ópticas en tiempo real, permitiendo a los operadores detectar firmas térmicas y, simultáneamente, leer identificadores y detalles físicos claros a distancias superiores a 6 kilómetros.",
      "Construido bajo el estándar de durabilidad militar MIL-STD-810H, este dispositivo es resistente a polvo extremo, inmersión y temperaturas de entre -40°C y +70°C."
    ],
    specs: [
      { label: "Resolución del Sensor", value: "8K Ultra-HD (RGB) + 640x512 (LWIR)" },
      { label: "Alcance Operativo", value: "6.2 km (Identificación de objetivos)" },
      { label: "Estabilización", value: "Gimbal giroscópico activo de 3 ejes" },
      { label: "Consumo Energético", value: "24V DC / 35W de potencia máxima" }
    ],
    galleryLayout: 'bento',
    images: [
      'images/research-1.jpg',
      'images/research-2.jpg',
      'images/research-3.jpg'
    ],
    videoUrl: 'https://assets.mixkit.co/videos/preview/mixkit-abstract-laser-lights-background-loop-41712-large.mp4',
    operationMap: {
      title: "SISTEMA ÓPTICO TMS-4000 - SECTOR CENTRO",
      description: "Reconocimiento e identificación de largo alcance. Fusión de sensores térmicos y diurnos para detección de amenazas terrestres y aéreas.",
      points: [
        { id: '1', label: "CÁMARA FUSIÓN TMS-1", x: 30, y: 75, type: 'sensor', description: "TMS-4000 en torreta de control costera. Barrido óptico activo." },
        { id: '2', label: "BLANCO MÓVIL TERRESTRE", x: 45, y: 35, type: 'threat', description: "Vehículo todoterreno blindado intruso detectado a 5.8km." },
        { id: '3', label: "PUESTO COMANDO TÁCTICO", x: 50, y: 88, type: 'hq', description: "Visualización en tiempo real del feed óptico/térmico fusionado." },
        { id: '4', label: "UNIDAD DE VIGILANCIA AÉREA", x: 70, y: 40, type: 'drone', description: "Recon UAS patrullando cuadrante. Proporcionando coordenadas secundarias." }
      ]
    }
  },
  "terrascan-lidar-m-2": {
    slug: "terrascan-lidar-m-2",
    title: "TerraScan LiDAR M-2",
    subtitle: "Escaneo tridimensional láser de alta precisión y penetración de follaje.",
    discipline: "Mapeo 3D",
    year: "2025",
    image: "images/research-2.jpg",
    blueprintType: "lidar",
    paragraphs: [
      "El TerraScan LiDAR M-2 es un generador de cartografía tridimensional aérea y terrestre que emite hasta 2.4 millones de pulsos láser por segundo. Permite trazar mapas de elevación con precisión de milímetros.",
      "Gracias a su tecnología avanzada de captación multi-retorno, el sensor puede filtrar el follaje de bosques y selvas para escanear de forma nítida la superficie terrestre, detectando obstáculos ocultos, búnkeres o vehículos camuflados.",
      "El dispositivo está diseñado tanto para integración en vehículos autónomos de exploración como para gimbals de aeronaves de reconocimiento táctico."
    ],
    specs: [
      { label: "Frecuencia de Pulsos", value: "2.400.000 pulsos/segundo" },
      { label: "Precisión de Medida", value: "<1.2 cm (Error cuadrático medio)" },
      { label: "Rango Máximo", value: "1.500 metros en condiciones estándar" },
      { label: "Canales de Retorno", value: "Hasta 5 retornos discretos por pulso" }
    ],
    galleryLayout: 'bento',
    images: [
      'images/research-2.jpg',
      'images/research-3.jpg',
      'images/research-4.jpg'
    ],
    videoUrl: 'https://assets.mixkit.co/videos/preview/mixkit-hud-interface-radar-screen-scanning-41584-large.mp4',
    operationMap: {
      title: "MALLA DE PUNTOS LIDAR - SECTOR SUR",
      description: "Escaneo tridimensional láser de alta resolución. Filtrado de follaje y reconstrucción digital de búnkeres y vehículos ocultos.",
      points: [
        { id: '1', label: "TerraScan LiDAR M-2 Aéreo", x: 45, y: 30, type: 'drone', description: "Emisor LiDAR montado en UAV. Escaneando terreno." },
        { id: '2', label: "BUNKER OCULTO DEFENSA", x: 30, y: 55, type: 'threat', description: "Estructura fortificada detectada bajo follaje a 1.2km." },
        { id: '3', label: "NODO EXPLORACIÓN VEHICULAR", x: 60, y: 70, type: 'sensor', description: "UAV terrestre recibiendo mapa 3D en tiempo real." },
        { id: '4', label: "CENTRO DE COMANDO SUR", x: 50, y: 88, type: 'hq', description: "Visualización de malla de puntos 3D de alta densidad." }
      ]
    }
  },
  "aurora-ew-j7": {
    slug: "aurora-ew-j7",
    title: "Aurora EW-J7",
    subtitle: "Módulo integrado de guerra electrónica y análisis del espectro de RF.",
    discipline: "Guerra Electrónica",
    year: "2026",
    image: "images/research-3.jpg",
    blueprintType: "signal",
    paragraphs: [
      "El sistema de combate radioeléctrico Aurora EW-J7 proporciona capacidades ofensivas y defensivas de interferencia y geolocalización de señales en entornos electromagnéticos altamente saturados.",
      "Monitorea el espectro electromagnético de forma pasiva desde 100 MHz hasta 40 GHz, clasificando automáticamente señales de radares de contrafuego, emisiones de radio hostiles y enlaces satelitales tácticos.",
      "Permite la inyección dirigida de contramedidas de ruido electromagnético, cegando a los radares enemigos de búsqueda terrestres a distancias estratégicas."
    ],
    specs: [
      { label: "Rango de Frecuencia", value: "100 MHz a 40 GHz" },
      { label: "Potencia de Jamming", value: "Hasta 450W de potencia radiada" },
      { label: "Sensibilidad de Entrada", value: "-110 dBm en todo el ancho de banda" },
      { label: "Modo Operativo", value: "Barrido automático y bloqueo selectivo" }
    ],
    galleryLayout: 'grid',
    images: [
      'images/research-3.jpg',
      'images/research-4.jpg',
      'images/research-1.jpg'
    ],
    videoUrl: 'https://assets.mixkit.co/videos/preview/mixkit-futuristic-digital-cyber-connection-lines-41595-large.mp4',
    operationMap: {
      title: "BLOQUEO DE SEÑAL ELECTROMAGNÉTICA - SECTOR NORTE",
      description: "Contramedidas electrónicas de RF y jamming selectivo dirigido sobre radares terrestres hostiles.",
      points: [
        { id: '1', label: "MÓDULO INTERFERENCIA AURORA", x: 35, y: 65, type: 'sensor', description: "Emitiendo ruido electromagnético de bloqueo dirigido." },
        { id: '2', label: "RADAR HOSTIL DETECTADO", x: 65, y: 25, type: 'threat', description: "Radar de búsqueda enemigo cegado por completo." },
        { id: '3', label: "COMANDO OPERATIVO NORTE", x: 50, y: 85, type: 'hq', description: "Coordinando avance libre de interferencia y vectorización." }
      ]
    }
  },
  "hawkeye-uas-tx": {
    slug: "hawkeye-uas-tx",
    title: "HawkEye UAS-TX",
    subtitle: "Radar táctico compacto de apertura sintética para vehículos aéreos.",
    discipline: "Vigilancia Aérea",
    year: "2025",
    image: "images/research-4.jpg",
    blueprintType: "radar",
    paragraphs: [
      "El HawkEye UAS-TX es un micro-radar SAR (Radar de Apertura Sintética) de banda X optimizado para su despliegue en vehículos aéreos no tripulados tácticos de tamaño medio.",
      "Capaz de realizar reconocimiento e inteligencia a través de nubes densas, lluvia, tormentas de arena y en oscuridad absoluta, proporcionando imágenes coherentes de la superficie como si de una fotografía aérea se tratase.",
      "El software de a bordo incorpora algoritmos de detección de cambio coherente (Coherent Change Detection), lo cual alerta sobre huellas de neumáticos nuevas, excavaciones o movimiento de tropas enemigas."
    ],
    specs: [
      { label: "Banda de Operación", value: "Banda X de radar militar" },
      { label: "Resolución Espacial", value: "0.25 metros en modo Spotlight" },
      { label: "Peso del Módulo", value: "7.8 kg (Optimizado para drones)" },
      { label: "Modos de Imagen", value: "Stripmap, Spotlight y MTI (Indicador Móvil)" }
    ],
    galleryLayout: 'carousel',
    images: [
      'images/research-4.jpg',
      'images/research-1.jpg',
      'images/research-2.jpg'
    ],
    videoUrl: 'https://assets.mixkit.co/videos/preview/mixkit-circuit-board-digital-technological-connections-41710-large.mp4',
    operationMap: {
      title: "BARRIDO DE APERTURA SINTÉTICA (SAR) - COSTA",
      description: "Simulación de rastreo de objetivos costeros en oscuridad absoluta a través de cobertura de nubes densas.",
      points: [
        { id: '1', label: "HawkEye SAR (UAV-TX-1)", x: 25, y: 35, type: 'drone', description: "Patrullando a 4,000 pies. Trazando radar de apertura sintética." },
        { id: '2', label: "EMBARCACIÓN RÁPIDA INTRUSA", x: 55, y: 45, type: 'threat', description: "Objetivo hostil detectado en el mar a través de niebla espesa." },
        { id: '3', label: "CENTRO TÁCTICO INTEGRADO", x: 50, y: 80, type: 'hq', description: "Generando imagen de coherencia SAR y clasificación por IA." }
      ]
    }
  },
  "nvg-x7-gen3": {
    slug: "nvg-x7-gen3",
    title: "NVG-X7 Gen3+",
    subtitle: "Gafas tácticas de visión nocturna militar de fósforo blanco y amplio campo visual.",
    discipline: "Visión Nocturna",
    year: "2026",
    image: "images/research-1.jpg",
    blueprintType: "optical",
    paragraphs: [
      "Las gafas NVG-X7 representan el estándar de oro en equipamiento táctico de infantería. Al utilizar tecnología de fósforo blanco Gen3+ en lugar del fósforo verde tradicional, proporciona una resolución de contraste y claridad de profundidad sin precedentes.",
      "Su procesador digital incorpora autogating para mitigar el deslumbramiento ante fogonazos de disparos o fuentes de luz urbana repentinas, protegiendo los ojos del combatiente y manteniendo la ventaja táctica en entornos de iluminación mixta.",
      "Están equipadas con un sensor térmico interno auxiliar que permite fusionar una retícula infrarroja en el centro de la pantalla visual para identificar firmas térmicas humanas en entornos boscosos complejos."
    ],
    specs: [
      { label: "Generación de Tubo", value: "GEN 3+ (Fósforo Blanco de alta calidad)" },
      { label: "Resolución de Imagen", value: "76 lp/mm (Líneas por milímetro)" },
      { label: "Campo Visual (FOV)", value: "50 grados de amplitud" },
      { label: "Duración de Batería", value: "Hasta 40 horas operativas" }
    ],
    galleryLayout: 'bento',
    images: [
      'images/research-1.jpg',
      'images/research-3.jpg',
      'images/research-2.jpg'
    ],
    videoUrl: 'https://assets.mixkit.co/videos/preview/mixkit-abstract-laser-lights-background-loop-41712-large.mp4',
    operationMap: {
      title: "ENLACE FUSIÓN NVG-X7 - INFANTERÍA RED",
      description: "Monitoreo en tiempo real de escuadrones de infantería ligera y marcas térmicas fusionadas en entornos cerrados.",
      points: [
        { id: '1', label: "UNIDAD Alpha EN VANGUARDIA", x: 30, y: 60, type: 'sensor', description: "Lentes en modo fusión térmica. Localizando firmas." },
        { id: '2', label: "AMENAZA TERRESTRE OCULTA", x: 50, y: 35, type: 'threat', description: "Firma de calor humana detectada en trinchera." },
        { id: '3', label: "PUESTO DE MANDO AVANZADO", x: 50, y: 88, type: 'hq', description: "Monitoreando constantes biológicas y feed de video en tiempo real." }
      ]
    }
  },
  "thermalscope-640-lw": {
    slug: "thermalscope-640-lw",
    title: "ThermalScope 640-LW",
    subtitle: "Mira térmica táctica infrarroja de resolución 640x512 para armamento militar.",
    discipline: "Imagen Térmica",
    year: "2024",
    image: "images/research-2.jpg",
    blueprintType: "optical",
    paragraphs: [
      "El ThermalScope 640-LW es una mira montable en armamento diseñada para tiradores designados y fuerzas especiales que requieren precisión extrema en distancias medias y largas en la más absoluta oscuridad.",
      "Su detector de microbolómetro no refrigerado de silicio policristalino detecta variaciones de calor de hasta 0.03°C, permitiendo diferenciar un objetivo hostil de fauna silvestre o rocas calientes incluso en condiciones de polvo severo.",
      "Cuenta con múltiples retículas digitales balísticas ajustables en el software de la mira, así como zoom digital inteligente que no pixela el objetivo gracias a la optimización de bordes por IA."
    ],
    specs: [
      { label: "Resolución Infrarroja", value: "640x512 píxeles" },
      { label: "Paso de Píxel", value: "12 micras (Microbolómetro avanzado)" },
      { label: "Rango de Detección", value: "2.200 metros (Silueta humana)" },
      { label: "Ajuste Dióptrico", value: "-6 a +2 dioptrías" }
    ],
    galleryLayout: 'bento',
    images: [
      'images/research-2.jpg',
      'images/research-4.jpg',
      'images/research-3.jpg'
    ],
    videoUrl: 'https://assets.mixkit.co/videos/preview/mixkit-hud-interface-radar-screen-scanning-41584-large.mp4',
    operationMap: {
      title: "LÍNEA DE TIRO INFRARROJO THERMALSCOPE",
      description: "Monitoreo de distancias de tiro y compensación balística térmica en condiciones de polvo severo.",
      points: [
        { id: '1', label: "TIRADOR ESPECIALIZADO", x: 20, y: 70, type: 'sensor', description: "Mira balística calibrada a 800m. Modulando zoom por IA." },
        { id: '2', label: "VEHÍCULO ENEMIGO DETECTADO", x: 75, y: 30, type: 'threat', description: "Todoterreno en reposo. Firma térmica de motor alta." },
        { id: '3', label: "COMANDO CONTROL LÍNEA", x: 50, y: 88, type: 'hq', description: "Recibiendo metadatos del telémetro láser activo." }
      ]
    }
  },
  "drf-sentinel-v3": {
    slug: "drf-sentinel-v3",
    title: "DRF-Sentinel V3",
    subtitle: "Detector pasivo y neutralizador de drones comerciales mediante firma RF.",
    discipline: "Detección Drones",
    year: "2026",
    image: "images/research-3.jpg",
    blueprintType: "radar",
    paragraphs: [
      "El DRF-Sentinel V3 es una estación móvil de seguridad anti-UAS que realiza un escaneo espectral pasivo continuo, interceptando señales de radiofrecuencia para geolocalizar drones de consumo hostiles y a sus pilotos.",
      "Al ser un detector pasivo, no emite señal alguna, manteniendo las bases militares e instalaciones críticas protegidas de manera discreta. Una vez detectada la señal, cuenta con la opción de activar un jammer directivo selectivo.",
      "El software unificado genera alarmas instantáneas y reportes periciales sobre las frecuencias utilizadas, guardando registros de telemetría forense militar."
    ],
    specs: [
      { label: "Área de Cobertura", value: "Semicírculo de 8 km de radio operativo" },
      { label: "Frecuencias Anti-UAS", value: "2.4 GHz, 5.8 GHz y bandas GPS/GLONASS" },
      { label: "Tiempo de Reacción", value: "<1.5 segundos de detección automática" },
      { label: "Modo de Jamming", value: "Electromagnético directivo enfocado" }
    ],
    galleryLayout: 'grid',
    images: [
      'images/research-3.jpg',
      'images/research-1.jpg',
      'images/research-4.jpg'
    ],
    videoUrl: 'https://assets.mixkit.co/videos/preview/mixkit-futuristic-digital-cyber-connection-lines-41595-large.mp4',
    operationMap: {
      title: "RED ANTI-UAS DRF-SENTINEL V3",
      description: "Triangulación pasiva de radiofrecuencias para detección e interferencia de drones intrusos.",
      points: [
        { id: '1', label: "ESTACIÓN PASIVA Sentinel-A", x: 20, y: 75, type: 'sensor', description: "Escaneando frecuencias de control. Señal captada." },
        { id: '2', label: "ESTACIÓN PASIVA Sentinel-B", x: 80, y: 75, type: 'sensor', description: "Triangulando coordenadas de dron intruso." },
        { id: '3', label: "DRON INTRUSO DETECTADO", x: 50, y: 25, type: 'threat', description: "UAV comercial hostil detectado a 4.2km. Emisión: 2.4GHz." },
        { id: '4', label: "CENTRO DE COMANDO OPERACIONES", x: 50, y: 88, type: 'hq', description: "Coordinando neutralizador electromagnético focalizado." }
      ]
    }
  },
  "skyguard-radar-360": {
    slug: "skyguard-radar-360",
    title: "SkyGuard Radar 360",
    subtitle: "Radar Doppler 3D de barrido total para detección de amenazas de baja cota.",
    discipline: "Radar Vigilancia",
    year: "2025",
    image: "images/research-4.jpg",
    blueprintType: "radar",
    paragraphs: [
      "El SkyGuard Radar 360 es un radar Doppler pulsado tridimensional táctico y robusto, diseñado específicamente para detectar objetivos con una Sección Radar muy baja, como microdrones o misiles planeadores.",
      "Proporciona un escaneo completo de 360° en acimut y una cobertura en elevación de hasta 45°, permitiendo la integración rápida con sistemas de armas antiaéreas y sistemas C4ISR gubernamentales.",
      "Su chasis blindado resiste explosiones ligeras de mortero indirecto y su antena plana modular (AESA) reduce el coste de mantenimiento a prácticamente cero."
    ],
    specs: [
      { label: "Rango de Detección", value: "15 km (Objetivo de RCS = 0.01m²)" },
      { label: "Tipo de Antena", value: "AESA (Escaneo electrónico activo)" },
      { label: "Tasa de Actualización", value: "1.5 segundos (Escaneo completo 360°)" },
      { label: "Clasificación de Objetivos", value: "IA Doppler (Aeronave, Dron, Ave, Proyectil)" }
    ],
    galleryLayout: 'carousel',
    images: [
      'images/research-4.jpg',
      'images/research-2.jpg',
      'images/research-1.jpg'
    ],
    videoUrl: 'https://assets.mixkit.co/videos/preview/mixkit-hud-interface-radar-screen-scanning-41584-large.mp4',
    operationMap: {
      title: "RED COBERTURA SKYGUARD AESA - ZONA AÉREA",
      description: "Detección doppler 3D de aeronaves y proyectiles de baja cota. Cobertura completa de 360 grados.",
      points: [
        { id: '1', label: "ANTENA AESA SKYGUARD", x: 50, y: 75, type: 'sensor', description: "Escaneo electrónico activo. Transmitiendo tracks." },
        { id: '2', label: "AMENAZA DE BAJA COTA (RCS: 0.01m²)", x: 30, y: 25, type: 'threat', description: "Microdron táctico aproximándose a 12km. Altitud: 50m." },
        { id: '3', label: "BATERÍA DE INTERCEPCIÓN", x: 75, y: 50, type: 'drone', description: "Sistema defensivo de armas en alerta de fuego." },
        { id: '4', label: "CUARTEL GENERAL DEFENSIVO", x: 50, y: 92, type: 'hq', description: "Integración de tracks en red de comando." }
      ]
    }
  },
  "fusioncam-ft-200": {
    slug: "fusioncam-ft-200",
    title: "FusionCam FT-200",
    subtitle: "Cámara táctica con fusión activa de canales visibles e infrarrojos.",
    discipline: "Fusión de Imagen",
    year: "2026",
    image: "images/research-1.jpg",
    blueprintType: "optical",
    paragraphs: [
      "La FusionCam FT-200 es una cámara de vigilancia perimetral de ultra largo alcance que superpone de manera píxel a píxel una cámara óptica diurna y una térmica de infrarrojo de onda media (MWIR).",
      "Esto elimina la fatiga del operador al mostrar una única pantalla coherente donde los objetivos calientes (como motores de vehículos o intrusos) aparecen coloreados e integrados dentro de la imagen diurna nítida.",
      "Cuenta con un chasis anticorrosión de grado marino, lo cual la hace ideal para defensa de fronteras litorales, puertos estratégicos e instalaciones navales."
    ],
    specs: [
      { label: "Sensor MWIR", value: "Refrigerado a base de Antimoniuro de Indio (InSb)" },
      { label: "Lente Visible", value: "Zoom Motorizado 15-500mm (33x)" },
      { label: "Sensibilidad Térmica", value: "<25 mK (Excelente contraste térmico)" },
      { label: "Clasificación IP", value: "IP67 (Completamente sellada contra el mar)" }
    ],
    galleryLayout: 'bento',
    images: [
      'images/research-1.jpg',
      'images/research-4.jpg',
      'images/research-3.jpg'
    ],
    videoUrl: 'https://assets.mixkit.co/videos/preview/mixkit-circuit-board-digital-technological-connections-41710-large.mp4',
    operationMap: {
      title: "VIGILANCIA COSTERA FUSIONCAM - PUERTO ESTE",
      description: "Fusión óptica-térmica diurna/nocturna de largo alcance para monitoreo de embarcaciones.",
      points: [
        { id: '1', label: "TORRE FUSIONCAM ESTE-1", x: 25, y: 65, type: 'sensor', description: "Cámara en torre perimetral. Fusionando canales MWIR/RGB." },
        { id: '2', label: "EMBARCACIÓN NO IDENTIFICADA", x: 50, y: 35, type: 'threat', description: "Firma térmica de motor detectada a 8.2km. Rumbo: 120°." },
        { id: '3', label: "CONTROL NAVAL DE FRONTERAS", x: 50, y: 88, type: 'hq', description: "Monitoreo del feed unificado de video fusión costera." }
      ]
    }
  },
  "signalhound-pro": {
    slug: "signalhound-pro",
    title: "SignalHound Pro",
    subtitle: "Analizador táctico portátil de espectro de radiofrecuencia y señales RF.",
    discipline: "Análisis RF",
    year: "2024",
    image: "images/research-3.jpg",
    blueprintType: "signal",
    paragraphs: [
      "El SignalHound Pro es un analizador táctico de RF diseñado para operaciones encubiertas de inteligencia de señales (SIGINT) y contramedidas electrónicas portátiles en entornos tácticos.",
      "Su tamaño compacto y ligero permite a las unidades de operaciones especiales llevarlo en su chaleco táctico, conectándolo a terminales rugerizados android o portátiles militares mediante USB-C de alta velocidad.",
      "Realiza barridos espectrales completos en milisegundos e intercepta señales de salto de frecuencia (Frequency Hopping) de transmisiones enemigas encriptadas."
    ],
    specs: [
      { label: "Ancho de Banda", value: "10 kHz a 6 GHz en tiempo real" },
      { label: "Tasa de Barrido", value: "28 GHz por segundo a resolución de 10kHz" },
      { label: "Alimentación", value: "USB-C Directo / 5V DC (Bajo consumo)" },
      { label: "Software Táctico", value: "Análisis espectral e interceptador balístico" }
    ],
    galleryLayout: 'grid',
    images: [
      'images/research-3.jpg',
      'images/research-2.jpg',
      'images/research-4.jpg'
    ],
    videoUrl: 'https://assets.mixkit.co/videos/preview/mixkit-futuristic-digital-cyber-connection-lines-41595-large.mp4',
    operationMap: {
      title: "ANALIZADOR RF SIGNALHOUND - FRECUENCIAS",
      description: "Geolocalización portátil de fuentes de emisión enemigas y saltos de frecuencia (SIGINT).",
      points: [
        { id: '1', label: "SignalHound Pro Portátil", x: 30, y: 70, type: 'sensor', description: "Unidad SIGINT móvil interceptando espectro." },
        { id: '2', label: "EMISOR HOSTIL ENCRIPTADO", x: 60, y: 35, type: 'threat', description: "Estación de radio enemiga detectada con saltos de frecuencia." },
        { id: '3', label: "PUESTO COORDINACIÓN TÁCTICO", x: 50, y: 88, type: 'hq', description: "Visualización del espectrograma y decodificación." }
      ]
    }
  },
  "borderwatch-s-band": {
    slug: "borderwatch-s-band",
    title: "BorderWatch S-Band",
    subtitle: "Radar de vigilancia costera y terrestre de Banda S para protección de fronteras.",
    discipline: "Radar Perímetro",
    year: "2025",
    image: "images/research-4.jpg",
    blueprintType: "radar",
    paragraphs: [
      "El BorderWatch S-Band es un sistema de radar perimetral costero y terrestre a gran escala que opera en la Banda S para superar atenuaciones causadas por lluvia densa o tormentas en el mar.",
      "Está optimizado para la detección de embarcaciones ilegales de tamaño milimétrico, balsas neumáticas y personas arrastrándose en zonas desérticas abiertas de manera automatizada.",
      "Un solo radar puede vigilar de manera ininterrumpida perímetros fronterizos de más de 40 kilómetros, reduciendo notablemente la necesidad de patrullas físicas de guardias de seguridad."
    ],
    specs: [
      { label: "Rango de Alcance Costero", value: "48 kilómetros para barcos pequeños" },
      { label: "Frecuencia de Operación", value: "Banda S (2.7 a 3.1 GHz)" },
      { label: "Protección Climática", value: "Operación todo clima (Hasta vientos de 150 km/h)" },
      { label: "Integración C2", value: "Protocolo Asterix y salida nativa a consolas navales" }
    ],
    galleryLayout: 'carousel',
    images: [
      'images/research-4.jpg',
      'images/research-1.jpg',
      'images/research-2.jpg'
    ],
    videoUrl: 'https://assets.mixkit.co/videos/preview/mixkit-hud-interface-radar-screen-scanning-41584-large.mp4',
    operationMap: {
      title: "RADARES DE FRONTERA BORDERWATCH BANDA S",
      description: "Vigilancia e intrusión terrestre y costera automatizada de gran escala en todo clima.",
      points: [
        { id: '1', label: "RADAR BORDERWATCH BANDA S", x: 50, y: 75, type: 'sensor', description: "Radar activo en torre de 40m. Escaneando costa." },
        { id: '2', label: "INTRUSIÓN TERRESTRE DETECTADA", x: 35, y: 40, type: 'threat', description: "Grupo de objetivos detectados avanzando en zona desértica." },
        { id: '3', label: "COMANDO CENTRAL FRONTERIZO", x: 50, y: 92, type: 'hq', description: "Enlace C2 activo. Desplegando equipo de intercepción." }
      ]
    }
  },
  "microuas-c100": {
    slug: "microuas-c100",
    title: "MicroUAS C100",
    subtitle: "Microdron de reconocimiento táctico y patrulla silenciosa perimetral.",
    discipline: "Dron Táctico",
    year: "2026",
    image: "images/research-2.jpg",
    blueprintType: "radar",
    paragraphs: [
      "El MicroUAS C100 es una microaeronave no tripulada de despegue vertical diseñada para unidades tácticas de infantería ligera y patrullaje de perímetro en bases de seguridad nacional.",
      "Sus rotores especiales y motores eléctricos sin escobillas le permiten volar de manera silenciosa por debajo de los 30 metros de cota sin llamar la atención acústica ni visual de posibles intrusos.",
      "Transmite video térmico cifrado a la estación base y cuenta con algoritmos de vuelo autónomo que le permiten regresar al punto de origen en caso de interferencias electrónicas severas."
    ],
    specs: [
      { label: "Autonomía de Vuelo", value: "45 minutos por batería táctica" },
      { label: "Radio de Operación", value: "5 km de enlace digital en tiempo real" },
      { label: "Cámara Embebida", value: "Cámara dual visible y microbolómetro térmico" },
      { label: "Peso al Despegar", value: "1.4 kg (Altamente portable)" }
    ],
    galleryLayout: 'bento',
    images: [
      'images/research-2.jpg',
      'images/research-3.jpg',
      'images/research-1.jpg'
    ],
    videoUrl: 'https://assets.mixkit.co/videos/preview/mixkit-circuit-board-digital-technological-connections-41710-large.mp4',
    operationMap: {
      title: "RUTA VUELO SILENCIOSO MICROUAS - PERÍMETRO",
      description: "Vigilancia autónoma perimetral aérea y triangulación de firmas con control de base.",
      points: [
        { id: '1', label: "MicroUAS C100 Patrulla", x: 35, y: 45, type: 'drone', description: "Dron táctico silencioso volando a 25m de cota. Patrullando." },
        { id: '2', label: "INTENTO DE ACCESO INTRUSO", x: 55, y: 35, type: 'threat', description: "Firma de calor sospechosa detectada junto a la valla." },
        { id: '3', label: "BASE MILITAR CENTRAL", x: 50, y: 88, type: 'hq', description: "Estación base de telemetría y guiado autónomo." }
      ]
    }
  }
};

// Interface of full app state
export interface AppState {
  siteConfig: typeof defaultSiteConfig;
  navigationConfig: typeof defaultNavigationConfig;
  heroConfig: typeof defaultHeroConfig;
  capabilitiesConfig: typeof defaultCapabilitiesConfig;
  capabilityDetailConfig: typeof defaultCapabilityDetailConfig;
  architectureConfig: typeof defaultArchitectureConfig;
  researchConfig: typeof defaultResearchConfig;
  footerConfig: typeof defaultFooterConfig;
  contactsConfig: ContactsConfig;
  catalogDetails: Record<string, CatalogItemDetail>; // Managed catalog detail pages
}

const LOCAL_STORAGE_KEY = 'sentinel_defense_app_state_v3'; // Bumped version for Phase 5 Dossier & Phase 6.5 theme

interface AppContextType {
  state: AppState;
  isAdmin: boolean;
  theme: 'dark' | 'light';
  toggleTheme: () => void;
  loginAdmin: (password: string) => boolean;
  logoutAdmin: () => void;
  updateSiteConfig: (config: Partial<AppState['siteConfig']>) => void;
  updateHeroConfig: (config: Partial<AppState['heroConfig']>) => void;
  updateArchitectureConfig: (config: Partial<AppState['architectureConfig']>) => void;
  updateFooterConfig: (config: Partial<AppState['footerConfig']>) => void;
  updateContactsConfig: (config: Partial<AppState['contactsConfig']>) => void;
  addProduct: (product: CapabilityItem, detail: CapabilityDetailData) => void;
  updateProduct: (slug: string, product: Partial<CapabilityItem>, detail: Partial<CapabilityDetailData>) => void;
  deleteProduct: (slug: string) => void;
  addCatalogItem: (item: ResearchProject, detail?: Partial<CatalogItemDetail>) => void;
  updateCatalogItem: (slug: string, item: Partial<ResearchProject>, detail: Partial<CatalogItemDetail>) => void;
  deleteCatalogItem: (slug: string) => void;
  resetToDefaults: () => void;
  importState: (jsonString: string) => boolean;
  exportState: () => string;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export function AppStateProvider({ children }: { children: React.ReactNode }) {
  const [isAdmin, setIsAdmin] = useState(() => {
    return sessionStorage.getItem('sentinel_defense_is_admin') === 'true';
  });

  const [theme, setTheme] = useState<'dark' | 'light'>(() => {
    const saved = localStorage.getItem('sentinel_theme');
    if (saved === 'dark' || saved === 'light') return saved;
    const systemPrefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
    return systemPrefersDark ? 'dark' : 'light';
  });

  useEffect(() => {
    localStorage.setItem('sentinel_theme', theme);
    const root = window.document.documentElement;
    if (theme === 'dark') {
      root.classList.add('dark');
      root.classList.remove('light');
    } else {
      root.classList.add('light');
      root.classList.remove('dark');
    }
  }, [theme]);

  const toggleTheme = () => {
    setTheme(prev => prev === 'dark' ? 'light' : 'dark');
  };

  const [state, setState] = useState<AppState>(() => {
    const saved = localStorage.getItem(LOCAL_STORAGE_KEY);
    if (saved) {
      try {
        const parsed = JSON.parse(saved);
        return {
          siteConfig: { ...defaultSiteConfig, ...parsed.siteConfig },
          navigationConfig: { ...defaultNavigationConfig, ...parsed.navigationConfig },
          heroConfig: { ...defaultHeroConfig, ...parsed.heroConfig },
          capabilitiesConfig: { ...defaultCapabilitiesConfig, ...parsed.capabilitiesConfig },
          capabilityDetailConfig: { ...defaultCapabilityDetailConfig, ...parsed.capabilityDetailConfig },
          architectureConfig: { ...defaultArchitectureConfig, ...parsed.architectureConfig },
          researchConfig: { ...defaultResearchConfig, ...parsed.researchConfig },
          footerConfig: { ...defaultFooterConfig, ...parsed.footerConfig },
          contactsConfig: { ...defaultContactsConfig, ...parsed.contactsConfig },
          catalogDetails: { ...defaultCatalogDetails, ...parsed.catalogDetails }
        };
      } catch (e) {
        console.error("Error parsing saved state, reverting to defaults", e);
      }
    }
    return {
      siteConfig: defaultSiteConfig,
      navigationConfig: defaultNavigationConfig,
      heroConfig: defaultHeroConfig,
      capabilitiesConfig: defaultCapabilitiesConfig,
      capabilityDetailConfig: defaultCapabilityDetailConfig,
      architectureConfig: defaultArchitectureConfig,
      researchConfig: defaultResearchConfig,
      footerConfig: defaultFooterConfig,
      contactsConfig: defaultContactsConfig,
      catalogDetails: defaultCatalogDetails
    };
  });

  useEffect(() => {
    localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(state));
  }, [state]);

  const loginAdmin = (password: string) => {
    if (password.toLowerCase() === 'admin') {
      setIsAdmin(true);
      sessionStorage.setItem('sentinel_defense_is_admin', 'true');
      return true;
    }
    return false;
  };

  const logoutAdmin = () => {
    setIsAdmin(false);
    sessionStorage.removeItem('sentinel_defense_is_admin');
  };

  const updateSiteConfig = (config: Partial<AppState['siteConfig']>) => {
    setState(prev => ({
      ...prev,
      siteConfig: { ...prev.siteConfig, ...config }
    }));
  };

  const updateHeroConfig = (config: Partial<AppState['heroConfig']>) => {
    setState(prev => ({
      ...prev,
      heroConfig: { ...prev.heroConfig, ...config }
    }));
  };

  const updateArchitectureConfig = (config: Partial<AppState['architectureConfig']>) => {
    setState(prev => ({
      ...prev,
      architectureConfig: { ...prev.architectureConfig, ...config }
    }));
  };

  const updateFooterConfig = (config: Partial<AppState['footerConfig']>) => {
    setState(prev => ({
      ...prev,
      footerConfig: { ...prev.footerConfig, ...config }
    }));
  };

  const updateContactsConfig = (config: Partial<AppState['contactsConfig']>) => {
    setState(prev => ({
      ...prev,
      contactsConfig: { ...prev.contactsConfig, ...config }
    }));
  };

  // PRODUCTS (Líneas de producto + Capability Details)
  const addProduct = (product: CapabilityItem, detail: CapabilityDetailData) => {
    setState(prev => {
      let slug = product.slug || slugify(product.title);
      if (prev.capabilitiesConfig.items.some(item => item.slug === slug)) {
        slug = `${slug}-${Date.now()}`;
      }
      
      const newProduct = { ...product, slug };
      const newCapabilities = [...prev.capabilitiesConfig.items, newProduct];
      
      const newDetails = {
        ...prev.capabilityDetailConfig.capabilities,
        [slug]: {
          galleryLayout: 'bento' as const,
          images: [
            'images/research-1.jpg',
            'images/research-2.jpg',
            'images/research-3.jpg'
          ],
          videoUrl: 'https://assets.mixkit.co/videos/preview/mixkit-abstract-laser-lights-background-loop-41712-large.mp4',
          operationMap: {
            title: `MAPA DE OPERACIÓN - ${product.title.toUpperCase()}`,
            description: `Visualización del despliegue operacional para ${product.title}.`,
            points: [
              { id: '1', label: `${product.title.toUpperCase()} (DETECTOR)`, x: 30, y: 65, type: 'sensor', description: 'Sistema táctico desplegado.' },
              { id: '2', label: "AMENAZA DE PRUEBA", x: 50, y: 30, type: 'threat', description: 'Simulación de incursión hostil.' },
              { id: '3', label: "COMANDO OPERATIVO (C4ISR)", x: 50, y: 80, type: 'hq', description: 'Centro receptor de telemetría.' }
            ] as TacticalPoint[]
          },
          ...detail
        }
      };

      return {
        ...prev,
        capabilitiesConfig: {
          ...prev.capabilitiesConfig,
          items: newCapabilities
        },
        capabilityDetailConfig: {
          ...prev.capabilityDetailConfig,
          capabilities: newDetails
        }
      };
    });
  };

  const updateProduct = (slug: string, product: Partial<CapabilityItem>, detail: Partial<CapabilityDetailData>) => {
    setState(prev => {
      const items = prev.capabilitiesConfig.items.map(item => {
        if (item.slug === slug) {
          return { ...item, ...product };
        }
        return item;
      });

      const capabilitiesDetails = { ...prev.capabilityDetailConfig.capabilities };
      if (capabilitiesDetails[slug]) {
        capabilitiesDetails[slug] = {
          ...capabilitiesDetails[slug],
          ...detail
        };
      } else {
        capabilitiesDetails[slug] = {
          title: product.title || "",
          subtitle: "",
          paragraphs: [],
          ...detail
        };
      }

      if (product.slug && product.slug !== slug) {
        const newSlug = product.slug;
        capabilitiesDetails[newSlug] = capabilitiesDetails[slug];
        delete capabilitiesDetails[slug];
      }

      return {
        ...prev,
        capabilitiesConfig: {
          ...prev.capabilitiesConfig,
          items
        },
        capabilityDetailConfig: {
          ...prev.capabilityDetailConfig,
          capabilities: capabilitiesDetails
        }
      };
    });
  };

  const deleteProduct = (slug: string) => {
    setState(prev => {
      const items = prev.capabilitiesConfig.items.filter(item => item.slug !== slug);
      const capabilitiesDetails = { ...prev.capabilityDetailConfig.capabilities };
      delete capabilitiesDetails[slug];

      return {
        ...prev,
        capabilitiesConfig: {
          ...prev.capabilitiesConfig,
          items
        },
        capabilityDetailConfig: {
          ...prev.capabilityDetailConfig,
          capabilities: capabilitiesDetails
        }
      };
    });
  };

  // CATALOG (Research Projects & Catalog Details)
  const addCatalogItem = (item: ResearchProject, detail?: Partial<CatalogItemDetail>) => {
    setState(prev => {
      let slug = item.slug || slugify(item.title);
      if (prev.researchConfig.projects.some(proj => (proj.slug || slugify(proj.title)) === slug)) {
        slug = `${slug}-${Date.now()}`;
      }

      const projectItem = { ...item, slug };
      const projects = [...prev.researchConfig.projects, projectItem];

      const newDetail: CatalogItemDetail = {
        slug,
        title: item.title,
        subtitle: detail?.subtitle || `Dispositivo táctico de alto rendimiento clasificado.`,
        discipline: item.discipline,
        year: item.year,
        image: item.image || '',
        blueprintType: detail?.blueprintType || 'radar',
        paragraphs: detail?.paragraphs || [
          `Este dispositivo perimetral representa un avance tecnológico crucial en la categoría de ${item.discipline}. Ha sido desarrollado bajo estrictas normativas militares para garantizar fiabilidad ante ataques o sabotajes.`,
          `Nuestras pruebas en campo confirman la superioridad en términos de alcance, procesamiento digital y blindaje protector contra la intemperie.`
        ],
        specs: detail?.specs || [
          { label: "Clase de Sensor", value: item.discipline },
          { label: "Modelo de Operación", value: item.title },
          { label: "Periodo Fiscal", value: item.year }
        ],
        galleryLayout: 'bento',
        images: [
          'images/research-1.jpg',
          'images/research-2.jpg',
          'images/research-3.jpg'
        ],
        videoUrl: 'https://assets.mixkit.co/videos/preview/mixkit-abstract-laser-lights-background-loop-41712-large.mp4',
        operationMap: {
          title: `MAPA DE OPERACIÓN - ${item.title.toUpperCase()}`,
          description: `Cuadro de situación táctica para el despliegue del sistema ${item.title}.`,
          points: [
            { id: '1', label: `${item.title.toUpperCase()} (SENSOR)`, x: 30, y: 65, type: 'sensor', description: 'Unidad de sensor activa en cuadrante.' },
            { id: '2', label: "AMENAZA ENEMIGA DETECTADA", x: 50, y: 30, type: 'threat', description: 'Firma hostil detectada por triangulación.' },
            { id: '3', label: "COMANDO CENTRAL (HQ)", x: 50, y: 80, type: 'hq', description: 'Puesto de mando receptor de feed táctico.' }
          ] as TacticalPoint[]
        }
      };

      return {
        ...prev,
        researchConfig: {
          ...prev.researchConfig,
          projects
        },
        catalogDetails: {
          ...prev.catalogDetails,
          [slug]: newDetail
        }
      };
    });
  };

  const updateCatalogItem = (slug: string, item: Partial<ResearchProject>, detail: Partial<CatalogItemDetail>) => {
    setState(prev => {
      const projects = prev.researchConfig.projects.map(proj => {
        const projSlug = proj.slug || slugify(proj.title);
        if (projSlug === slug) {
          return { ...proj, ...item };
        }
        return proj;
      });

      const details = { ...prev.catalogDetails };
      if (details[slug]) {
        details[slug] = {
          ...details[slug],
          ...detail,
          title: item.title || details[slug].title,
          discipline: item.discipline || details[slug].discipline,
          year: item.year || details[slug].year,
          image: item.image || details[slug].image
        };
      }

      // Handle slug change
      let targetSlug = slug;
      if (item.slug && item.slug !== slug) {
        targetSlug = item.slug;
        details[targetSlug] = details[slug];
        details[targetSlug].slug = targetSlug;
        delete details[slug];
      }

      return {
        ...prev,
        researchConfig: {
          ...prev.researchConfig,
          projects
        },
        catalogDetails: details
      };
    });
  };

  const deleteCatalogItem = (slug: string) => {
    setState(prev => {
      const projects = prev.researchConfig.projects.filter(proj => {
        const projSlug = proj.slug || slugify(proj.title);
        return projSlug !== slug;
      });

      const details = { ...prev.catalogDetails };
      delete details[slug];

      return {
        ...prev,
        researchConfig: {
          ...prev.researchConfig,
          projects
        },
        catalogDetails: details
      };
    });
  };

  const resetToDefaults = () => {
    if (window.confirm("¿Estás seguro de que quieres restablecer todo el contenido a los valores originales de fábrica? Se perderán todas tus modificaciones.")) {
      localStorage.removeItem(LOCAL_STORAGE_KEY);
      setState({
        siteConfig: defaultSiteConfig,
        navigationConfig: defaultNavigationConfig,
        heroConfig: defaultHeroConfig,
        capabilitiesConfig: defaultCapabilitiesConfig,
        capabilityDetailConfig: defaultCapabilityDetailConfig,
        architectureConfig: defaultArchitectureConfig,
        researchConfig: defaultResearchConfig,
        footerConfig: defaultFooterConfig,
        contactsConfig: defaultContactsConfig,
        catalogDetails: defaultCatalogDetails
      });
      logoutAdmin();
    }
  };

  const importState = (jsonString: string) => {
    try {
      const parsed = JSON.parse(jsonString);
      if (parsed.siteConfig && parsed.heroConfig && parsed.capabilitiesConfig) {
        setState(parsed);
        return true;
      }
    } catch (e) {
      console.error("Error importing state", e);
    }
    return false;
  };

  const exportState = () => {
    return JSON.stringify(state, null, 2);
  };

  return (
    <AppContext.Provider
      value={{
        state,
        isAdmin,
        theme,
        toggleTheme,
        loginAdmin,
        logoutAdmin,
        updateSiteConfig,
        updateHeroConfig,
        updateArchitectureConfig,
        updateFooterConfig,
        updateContactsConfig,
        addProduct,
        updateProduct,
        deleteProduct,
        addCatalogItem,
        updateCatalogItem,
        deleteCatalogItem,
        resetToDefaults,
        importState,
        exportState
      }}
    >
      {children}
    </AppContext.Provider>
  );
}

export function useAppState() {
  const context = useContext(AppContext);
  if (context === undefined) {
    throw new Error('useAppState must be used within an AppStateProvider');
  }
  return context;
}
