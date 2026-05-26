// ============================================================
// Site Configuration
// ============================================================

export interface SiteConfig {
  language: string;
  brandName: string;
}

export const siteConfig: SiteConfig = {
  language: "es",
  brandName: "Sentinel Defense",
};

// ============================================================
// Navigation
// ============================================================

export interface NavLink {
  label: string;
  href: string;
}

export interface NavigationConfig {
  links: NavLink[];
  ctaText: string;
}

export const navigationConfig: NavigationConfig = {
  links: [
    { label: "Productos", href: "#curriculum" },
    { label: "Tecnología", href: "#cinematic" },
    { label: "Catálogo", href: "#alumni" },
    { label: "Contacto", href: "#footer" },
  ],
  ctaText: "Cotizar ahora",
};

// ============================================================
// Hero
// ============================================================

export interface HeroConfig {
  title: string;
  subtitleLine1: string;
  subtitleLine2: string;
  ctaText: string;
}

export const heroConfig: HeroConfig = {
  title: "Sentinel Defense",
  subtitleLine1:
    "Tecnología de sensores militar de última generación para fuerzas de defensa y seguridad nacional.",
  subtitleLine2: "Detección, visión y radar de precisión.",
  ctaText: "Explorar productos",
};

// ============================================================
// Capabilities (Curriculum section)
// ============================================================

export interface CapabilityItem {
  title: string;
  slug: string;
  description: string;
  image: string;
}

export interface CapabilitiesConfig {
  sectionLabel: string;
  items: CapabilityItem[];
}

export const capabilitiesConfig: CapabilitiesConfig = {
  sectionLabel: "Líneas de Producto",
  items: [
    {
      title: "Sensores Visuales Tácticos",
      slug: "sensores-visuales",
      description:
        "Cámaras multispectrales, sistemas ópticos de largo alcance y sensores de reconocimiento terrestre y aéreo con resolución 4K+ y estabilización giroscópica.",
      image: "images/capability-1.jpg",
    },
    {
      title: "Detectores DRF",
      slug: "detectores-drf",
      description:
        "Sistemas de detección, rastreo y neutralización de drones mediante análisis de firma de radiofrecuencia, cobertura de 400 MHz a 6 GHz con alcance de 8 km.",
      image: "images/capability-2.jpg",
    },
    {
      title: "Radars de Vigilancia",
      slug: "radars",
      description:
        "Radars de pulso doppler, phased array y SAR para vigilancia terrestre, marítima y aérea. Detección de objetivos de baja sección radar en todo clima.",
      image: "images/capability-3.jpg",
    },
    {
      title: "Visión Nocturna & Térmica",
      slug: "vision-nocturna",
      description:
        "Gafas y scopes de visión nocturna GEN3+, cámaras térmicas de infrarrojo medio y largo, fusores de imagen tácticos para operaciones 24/7.",
      image: "images/capability-4.jpg",
    },
  ],
};

// ============================================================
// Capability Detail (sub-pages)
// ============================================================

export interface TacticalPoint {
  id: string;
  label: string;
  x: number; // percentage 0-100
  y: number; // percentage 0-100
  type: 'threat' | 'sensor' | 'hq' | 'drone';
  description?: string;
}

export interface OperationMapConfig {
  title: string;
  description: string;
  points: TacticalPoint[];
}

export interface CapabilityDetailData {
  title: string;
  subtitle: string;
  paragraphs: string[];
  galleryLayout?: 'carousel' | 'bento' | 'grid';
  images?: string[];
  videoUrl?: string;
  operationMap?: OperationMapConfig;
}

export interface CapabilityDetailConfig {
  sectionLabel: string;
  backLinkText: string;
  prevLabel: string;
  nextLabel: string;
  notFoundText: string;
  capabilities: Record<string, CapabilityDetailData>;
}

export const capabilityDetailConfig: CapabilityDetailConfig = {
  sectionLabel: "Producto",
  backLinkText: "Volver al inicio",
  prevLabel: "Anterior",
  nextLabel: "Siguiente",
  notFoundText: "Producto no encontrado.",
  capabilities: {
    "sensores-visuales": {
      title: "Sensores Visuales Tácticos",
      subtitle: "Óptica de precisión para cualquier condición operativa.",
      paragraphs: [
        "Nuestra línea de sensores visuales tácticos abarca desde cámaras multispectrales portátiles hasta sistemas de reconocimiento aéreo de largo alcance. Cada unidad incorpora sensores CMOS de última generación con capacidad de captura en resoluciones superiores a 4K, incluso en condiciones de baja luminosidad extremas.",
        "Los sistemas de estabilización giroscópica de tres ejes garantizan imágenes nítidas desde plataformas en movimiento: vehículos terrestres, embarcaciones, aeronaves tácticas y UAS. La integración con algoritmos de IA permite detección automática, clasificación y seguimiento de objetivos en tiempo real.",
        "Ofrecemos configuraciones estandarizadas (MIL-STD-810H) y personalizadas para cada plataforma. Todos nuestros sensores son compatibles con los principales sistemas C4ISR y pueden operar de forma autónoma o en red, facilitando la integración en arquitecturas de comando existentes.",
      ],
    },
    "detectores-drf": {
      title: "Detectores DRF (Drone RF)",
      subtitle: "Neutralización de amenazas aéreas no tripuladas.",
      paragraphs: [
        "Los detectores DRF de Sentinel Defense proporcionan protección integral contra drones de consumo y sistemas UAS modificados mediante análisis pasivo de firma de radiofrecuencia. Nuestra tecnología intercepta y clasifica señales de control, telemetría y video en tiempo real sin emitir señal alguna, manteniendo la discreción operativa.",
        "Cobertura espectral completa de 400 MHz a 6 GHz, con capacidad de extensión hasta 40 GHz para sistemas avanzados. La arquitectura modular permite desplegar desde estaciones fijas de perímetro hasta sistemas móviles man-portable y vehiculares, integrando detección, clasificación, geolocalización y opcionalmente neutralización electrónica.",
        "Nuestros detectores DRF están operativos en instalaciones críticas, bases militares, centros de datos y eventos de alto perfil. La interfaz de software proporciona un cuadro de situación unificado, integrando múltiples sensores en una sola pantalla táctica con alertas automáticas y registros forenses completos.",
      ],
      galleryLayout: 'bento',
      images: [
        'images/research-3.jpg',
        'images/research-4.jpg',
        'images/research-1.jpg'
      ],
      videoUrl: 'https://assets.mixkit.co/videos/preview/mixkit-abstract-laser-lights-background-loop-41712-large.mp4',
      operationMap: {
        title: "RED DE INTERCEPCIÓN DRF - SECTOR ALPHA",
        description: "Simulación de despliegue defensivo pasivo perimetral. Detección de intrusión UAS en zona restringida y triangulación.",
        points: [
          { id: '1', label: "DETECTOR DRF Alpha-1", x: 25, y: 70, type: 'sensor', description: "Estación de escucha pasiva activa. Triangulando." },
          { id: '2', label: "DETECTOR DRF Alpha-2", x: 75, y: 70, type: 'sensor', description: "Estación perimetral de escucha pasiva en espera." },
          { id: '3', label: "UAV INTRUSO (RCS: 0.05m²)", x: 50, y: 25, type: 'threat', description: "Vehículo hostil no tripulado detectado a 3.4km. Frecuencia: 5.8GHz." },
          { id: '4', label: "COMANDO CENTRAL (C4ISR)", x: 50, y: 85, type: 'hq', description: "Centro de operaciones de defensa unificada." },
          { id: '5', label: "INTERCEPTOR Sentinel-X", x: 62, y: 45, type: 'drone', description: "Dron cazador amigable en curso de interceptación." }
        ]
      }
    },
    radars: {
      title: "Radars de Vigilancia",
      subtitle: "Conciencia situacional total, en todo momento.",
      paragraphs: [
        "La familia de radars Sentinel cubre todas las necesidades de vigilancia moderna: desde radars de contrafuego para detección de origen de proyectiles, hasta radars de vigilancia aérea de largo alcance y sistemas SAR para reconocimiento terrestre de alta resolución. Todos nuestros radars operan en condiciones todo-tiempo y las 24 horas.",
        "Nuestros radars de phased array activo (AESA) ofrecen escaneo electrónico sin partes móviles, reduciendo drásticamente el mantenimiento y aumentando la fiabilidad operativa. La tecnología de compresión de pulso y procesamiento doppler permite detectar objetivos de baja sección radar (stealth) y drones de pequeñas dimensiones a distancias significativas.",
        "Cada sistema radar se entrega con su consola de operador, software de análisis y capacidad de exportación de tracks por redes tácticas. Ofrecemos soporte de ciclo de vida completo, incluyendo actualizaciones de firmware, calibración periódica y entrenamiento de operadores certificado por el fabricante.",
      ],
    },
    "vision-nocturna": {
      title: "Visión Nocturna & Térmica",
      subtitle: "Ventaja táctica cuando el sol se oculta.",
      paragraphs: [
        "Nuestra línea de visión nocturna abarca desde monoculares GEN3+ de uso individual hasta sistemas de armas térmicos montados y cámaras de fusión de imagen para plataformas. Los tubos de intensificación de imagen ofrecen resolución de 72 lp/mm mínimo con autogating para operaciones en entornos con iluminación mixta.",
        "Las cámaras térmicas de infrarrojo no refrigeradas y refrigeradas (MWIR y LWIR) detectan firmas de calor a kilómetros de distancia, independientemente de las condiciones de niebla, humo o polvo. Nuestros fusores de imagen combinan canal térmico y visual en una sola vista, proporcionando identificación positiva donde otros sistemas fallan.",
        "Todos los dispositivos son resistentes a golpes, inmersión y temperaturas extremas (-40°C a +60°C). Disponemos de kits de montaje para cascos, armas y vehículos, así como soluciones integradas para sistemas de armas remotos y torretas. Garantizamos soporte técnico y recambios con entrega prioritaria para operaciones críticas.",
      ],
    },
  },
};

// ============================================================
// Architecture (CinematicVision section)
// ============================================================

export interface ArchitectureConfig {
  sectionLabel: string;
  videoPath: string;
  title: string;
  description: string;
}

export const architectureConfig: ArchitectureConfig = {
  sectionLabel: "Tecnología",
  videoPath: "/videos/cinematic-vision.mp4",
  title: "Arquitectura de sensores unificada",
  description:
    "Nuestra plataforma integra datos de sensores heterogéneos —ópticos, térmicos, radar, RF— en un único cuadro de situación táctico. Procesamiento de borde con IA embebida y exportación nativa a sistemas C4ISR.",
};

// ============================================================
// Research (AlumniArchives section)
// ============================================================

export interface ResearchProject {
  title: string;
  year: string;
  discipline: string;
  image: string;
  slug?: string;
}

export interface ResearchConfig {
  sectionLabel: string;
  projects: ResearchProject[];
}

export const researchConfig: ResearchConfig = {
  sectionLabel: "Catálogo de Productos",
  projects: [
    {
      title: "TMS-4000 Multiespectral",
      year: "2026",
      discipline: "Sensor Óptico",
      image: "images/research-1.jpg",
    },
    {
      title: "TerraScan LiDAR M-2",
      year: "2025",
      discipline: "Mapeo 3D",
      image: "images/research-2.jpg",
    },
    {
      title: "Aurora EW-J7",
      year: "2026",
      discipline: "Guerra Electrónica",
      image: "images/research-3.jpg",
    },
    {
      title: "HawkEye UAS-TX",
      year: "2025",
      discipline: "Vigilancia Aérea",
      image: "images/research-4.jpg",
    },
    {
      title: "NVG-X7 Gen3+",
      year: "2026",
      discipline: "Visión Nocturna",
      image: "images/research-1.jpg",
    },
    {
      title: "ThermalScope 640-LW",
      year: "2024",
      discipline: "Imagen Térmica",
      image: "images/research-2.jpg",
    },
    {
      title: "DRF-Sentinel V3",
      year: "2026",
      discipline: "Detección Drones",
      image: "images/research-3.jpg",
    },
    {
      title: "SkyGuard Radar 360",
      year: "2025",
      discipline: "Radar Vigilancia",
      image: "images/research-4.jpg",
    },
    {
      title: "FusionCam FT-200",
      year: "2026",
      discipline: "Fusión de Imagen",
      image: "images/research-1.jpg",
    },
    {
      title: "SignalHound Pro",
      year: "2024",
      discipline: "Análisis RF",
      image: "images/research-3.jpg",
    },
    {
      title: "BorderWatch S-Band",
      year: "2025",
      discipline: "Radar Perímetro",
      image: "images/research-4.jpg",
    },
    {
      title: "MicroUAS C100",
      year: "2026",
      discipline: "Dron Táctico",
      image: "images/research-2.jpg",
    },
  ],
};

// ============================================================
// Footer
// ============================================================

export interface FooterLinkColumn {
  title: string;
  links: string[];
}

export interface FooterBottomLink {
  label: string;
  href: string;
}

export interface FooterConfig {
  heading: string;
  columns: FooterLinkColumn[];
  copyright: string;
  bottomLinks: FooterBottomLink[];
}

export const footerConfig: FooterConfig = {
  heading: "Sentinel Defense",
  columns: [
    {
      title: "Productos",
      links: [
        "Sensores Visuales",
        "Detectores DRF",
        "Radars",
        "Visión Nocturna",
        "Guerra Electrónica",
      ],
    },
    {
      title: "Empresa",
      links: [
        "Sobre nosotros",
        "Certificaciones",
        "Carreras",
        "Noticias",
        "Contacto",
      ],
    },
  ],
  copyright: "\u00A9 2026 Sentinel Defense Systems. Todos los derechos reservados.",
  bottomLinks: [
    { label: "Política de Privacidad", href: "#" },
    { label: "Términos de Uso", href: "#" },
    { label: "Export Compliance", href: "#" },
  ],
};
