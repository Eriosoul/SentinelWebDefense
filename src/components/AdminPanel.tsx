import { useState, useRef } from 'react';
import { useAppState, slugify } from '../context/AppContext';
import { toast } from 'sonner';
import { 
  Settings, Lock, Unlock, Plus, Trash2, Save, 
  Upload, X, RotateCcw, Copy, FileJson, 
  Layers, PhoneCall, AlignLeft, LayoutGrid 
} from 'lucide-react';

export default function AdminPanel() {
  const {
    state,
    isAdmin,
    loginAdmin,
    logoutAdmin,
    updateSiteConfig,
    updateHeroConfig,
    updateArchitectureConfig,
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
  } = useAppState();

  const [isOpen, setIsOpen] = useState(false);
  const [password, setPassword] = useState('');
  const [activeTab, setActiveTab] = useState<'textos' | 'productos' | 'catalogo' | 'contacto' | 'config'>('textos');

  // Edit states
  const [selectedProductSlug, setSelectedProductSlug] = useState<string | 'new' | null>(null);
  const [selectedCatalogSlug, setSelectedCatalogSlug] = useState<string | 'new' | null>(null);

  // Form states for Product
  const [productForm, setProductForm] = useState({
    title: '',
    slug: '',
    description: '',
    image: '',
    subtitle: '',
    paragraphs: ['', '', '']
  });

  // Form states for Catalog Item
  const [catalogForm, setCatalogForm] = useState({
    title: '',
    year: new Date().getFullYear().toString(),
    discipline: '',
    image: '',
    subtitle: '',
    blueprintType: 'radar' as 'radar' | 'optical' | 'lidar' | 'signal',
    paragraphs: ['', '', ''],
    specs: [
      { label: 'Alcance Operativo', value: '' },
      { label: 'Resolución de Sensor', value: '' },
      { label: 'Frecuencia Táctica', value: '' }
    ]
  });

  const fileInputRef = useRef<HTMLInputElement>(null);

  // Handle Base64 file upload
  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>, callback: (base64: string) => void) => {
    const file = e.target.files?.[0];
    if (file) {
      if (file.size > 2 * 1024 * 1024) {
        toast.error('La imagen es demasiado grande. El límite recomendado es de 2MB.');
        return;
      }
      const reader = new FileReader();
      reader.onloadend = () => {
        if (typeof reader.result === 'string') {
          callback(reader.result);
          toast.success('Imagen cargada localmente con éxito.');
        }
      };
      reader.readAsDataURL(file);
    }
  };

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (loginAdmin(password)) {
      toast.success('Acceso concedido', {
        description: 'Ahora estás en modo administrador. Puedes modificar cualquier elemento de la web.',
      });
      setPassword('');
    } else {
      toast.error('Acceso denegado', {
        description: 'Contraseña incorrecta. Pista: use "admin"',
      });
    }
  };

  // Save general texts
  const handleSaveGeneral = (e: React.FormEvent) => {
    e.preventDefault();
    const data = new FormData(e.currentTarget as HTMLFormElement);
    
    updateSiteConfig({
      brandName: data.get('brandName') as string
    });

    updateHeroConfig({
      title: data.get('heroTitle') as string,
      subtitleLine1: data.get('heroSubtitle1') as string,
      subtitleLine2: data.get('heroSubtitle2') as string,
      ctaText: data.get('heroCtaText') as string
    });

    updateArchitectureConfig({
      title: data.get('techTitle') as string,
      description: data.get('techDesc') as string
    });

    toast.success('Textos generales actualizados.');
  };

  // Save contact settings
  const handleSaveContact = (e: React.FormEvent) => {
    e.preventDefault();
    const data = new FormData(e.currentTarget as HTMLFormElement);

    updateContactsConfig({
      email: data.get('email') as string,
      phone: data.get('phone') as string,
      address: data.get('address') as string,
      workingHours: data.get('workingHours') as string,
      formTitle: data.get('formTitle') as string,
      formSubtitle: data.get('formSubtitle') as string,
      web3FormsAccessKey: data.get('web3FormsAccessKey') as string,
    });

    toast.success('Datos de contacto actualizados.');
  };

  // Load product form
  const loadProductForEdit = (slug: string) => {
    const prod = state.capabilitiesConfig.items.find(p => p.slug === slug);
    const detail = state.capabilityDetailConfig.capabilities[slug];
    if (prod) {
      setProductForm({
        title: prod.title,
        slug: prod.slug,
        description: prod.description,
        image: prod.image || '',
        subtitle: detail?.subtitle || '',
        paragraphs: detail?.paragraphs ? [...detail.paragraphs, '', '', ''].slice(0, 3) : ['', '', '']
      });
      setSelectedProductSlug(slug);
    }
  };

  // Save or Create Product
  const handleSaveProduct = (e: React.FormEvent) => {
    e.preventDefault();
    if (!productForm.title) {
      toast.error('El título del producto es obligatorio.');
      return;
    }

    const filteredParagraphs = productForm.paragraphs.filter(p => p.trim() !== '');

    const capabilityItem = {
      title: productForm.title,
      slug: productForm.slug || productForm.title.toLowerCase().replace(/[^a-z0-9]+/g, '-'),
      description: productForm.description,
      image: productForm.image
    };

    const capabilityDetail = {
      title: productForm.title,
      subtitle: productForm.subtitle,
      paragraphs: filteredParagraphs
    };

    if (selectedProductSlug === 'new') {
      addProduct(capabilityItem, capabilityDetail);
      toast.success('Nueva línea de producto y página creadas con éxito.');
    } else if (selectedProductSlug) {
      updateProduct(selectedProductSlug, capabilityItem, capabilityDetail);
      toast.success('Línea de producto actualizada con éxito.');
    }

    setSelectedProductSlug(null);
  };

  // Delete product
  const handleDeleteProduct = (slug: string) => {
    if (window.confirm('¿Estás seguro de que quieres eliminar este producto? Se borrará también su página de detalle asociada.')) {
      deleteProduct(slug);
      toast.success('Producto eliminado con éxito.');
      if (selectedProductSlug === slug) setSelectedProductSlug(null);
    }
  };

  // Load catalog form
  const loadCatalogForEdit = (slug: string) => {
    const item = state.researchConfig.projects.find(p => (p.slug || slugify(p.title)) === slug);
    const detail = state.catalogDetails[slug];
    if (item) {
      setCatalogForm({
        title: item.title,
        year: item.year,
        discipline: item.discipline,
        image: item.image || '',
        subtitle: detail?.subtitle || '',
        blueprintType: detail?.blueprintType || 'radar',
        paragraphs: detail?.paragraphs ? [...detail.paragraphs, '', '', ''].slice(0, 3) : ['', '', ''],
        specs: detail?.specs ? [...detail.specs, { label: '', value: '' }, { label: '', value: '' }].slice(0, 3) : [
          { label: 'Alcance Operativo', value: '' },
          { label: 'Resolución de Sensor', value: '' },
          { label: 'Frecuencia Táctica', value: '' }
        ]
      });
      setSelectedCatalogSlug(slug);
    }
  };

  // Save or Create Catalog Item
  const handleSaveCatalog = (e: React.FormEvent) => {
    e.preventDefault();
    if (!catalogForm.title || !catalogForm.discipline) {
      toast.error('El título y la disciplina son obligatorios.');
      return;
    }

    const filteredParagraphs = catalogForm.paragraphs.filter(p => p.trim() !== '');
    const filteredSpecs = catalogForm.specs.filter(s => s.label.trim() !== '');

    const slug = slugify(catalogForm.title);
    const projectItem = {
      title: catalogForm.title,
      year: catalogForm.year,
      discipline: catalogForm.discipline,
      image: catalogForm.image,
      slug
    };

    const catalogDetailData = {
      slug,
      title: catalogForm.title,
      subtitle: catalogForm.subtitle || `Dispositivo de la categoría ${catalogForm.discipline}.`,
      discipline: catalogForm.discipline,
      year: catalogForm.year,
      image: catalogForm.image,
      blueprintType: catalogForm.blueprintType,
      paragraphs: filteredParagraphs,
      specs: filteredSpecs
    };

    if (selectedCatalogSlug === 'new') {
      addCatalogItem(projectItem, catalogDetailData);
      toast.success('Dispositivo añadido al catálogo y página de detalle creada con éxito.');
    } else if (selectedCatalogSlug) {
      updateCatalogItem(selectedCatalogSlug, projectItem, catalogDetailData);
      toast.success('Dispositivo del catálogo actualizado con éxito.');
    }

    setSelectedCatalogSlug(null);
  };

  // Delete catalog item
  const handleDeleteCatalog = (slug: string) => {
    if (window.confirm('¿Estás seguro de que deseas eliminar este elemento del catálogo? Se borrará también su página de detalles.')) {
      deleteCatalogItem(slug);
      toast.success('Elemento del catálogo eliminado.');
      if (selectedCatalogSlug === slug) setSelectedCatalogSlug(null);
    }
  };

  const handleCopyJSON = () => {
    navigator.clipboard.writeText(exportState());
    toast.success('JSON copiado al portapapeles.', {
      description: 'Pásaselo a los programadores para guardarlo permanentemente en config.ts'
    });
  };

  const handleImportJSON = (e: React.FormEvent) => {
    e.preventDefault();
    const data = new FormData(e.currentTarget as HTMLFormElement);
    const jsonStr = data.get('importJson') as string;
    if (importState(jsonStr)) {
      toast.success('Configuración importada con éxito.');
    } else {
      toast.error('Error al importar.', {
        description: 'Asegúrese de que el formato JSON sea válido.'
      });
    }
  };

  return (
    <>
      {/* Floating Toggle Button */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="fixed bottom-6 right-6 z-50 p-4 rounded-full flex items-center justify-center cursor-pointer transition-all duration-300 group"
        style={{
          background: isAdmin ? 'rgba(200, 170, 130, 1)' : 'rgba(30, 30, 30, 0.9)',
          border: '1px solid rgba(255, 255, 255, 0.1)',
          color: isAdmin ? '#000000' : 'rgba(200, 170, 130, 1)',
          boxShadow: '0 8px 32px rgba(0, 0, 0, 0.5)',
          backdropFilter: 'blur(8px)',
        }}
        title="Panel de Administración"
      >
        {isAdmin ? (
          <Unlock size={22} className="group-hover:rotate-12 transition-transform duration-300" />
        ) : (
          <Lock size={22} className="group-hover:scale-110 transition-transform duration-300" />
        )}
        <span className="max-w-0 overflow-hidden group-hover:max-w-[150px] transition-all duration-500 ease-out whitespace-nowrap text-[12px] font-mono font-bold tracking-widest pl-0 group-hover:pl-2">
          {isAdmin ? 'ADMINISTRAR' : 'MODO ADMIN'}
        </span>
      </button>

      {/* Admin Panel Drawer Sidebar */}
      <div
        className="fixed top-0 right-0 h-full z-[100] flex flex-col transition-all duration-500 ease-out border-l border-white/5 shadow-2xl"
        style={{
          width: 'min(500px, 90vw)',
          background: 'rgba(10, 10, 10, 0.98)',
          backdropFilter: 'blur(20px)',
          transform: isOpen ? 'translateX(0)' : 'translateX(100%)',
        }}
      >
        {/* Panel Header */}
        <div className="p-6 border-b border-white/10 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Settings className="text-[rgba(200,170,130,1)] animate-spin-slow" size={20} />
            <h3 className="font-mono text-[14px] uppercase tracking-widest text-white font-bold">
              Panel de Control
            </h3>
          </div>
          <button 
            onClick={() => setIsOpen(false)}
            className="p-1 rounded hover:bg-white/10 text-white/60 hover:text-white transition-colors duration-200 cursor-pointer"
          >
            <X size={20} />
          </button>
        </div>

        {/* NOT LOGGED IN MODE */}
        {!isAdmin ? (
          <div className="flex-1 p-8 flex flex-col justify-center items-center gap-6">
            <div className="w-16 h-16 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-[rgba(200,170,130,1)]">
              <Lock size={28} />
            </div>
            <div className="text-center max-w-sm">
              <h4 className="font-mono text-white text-[16px] mb-2 uppercase tracking-wide">Acceso Restringido</h4>
              <p className="text-white/60 text-[13px] leading-relaxed">
                Este panel permite a los editores no-programadores modificar los textos, imágenes y productos de la web de forma interactiva.
              </p>
            </div>

            <form onSubmit={handleLogin} className="w-full max-w-xs flex flex-col gap-4">
              <div className="flex flex-col gap-1">
                <input 
                  type="password"
                  placeholder="Ingrese contraseña..."
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full bg-white/5 border border-white/15 rounded-lg px-4 py-3 text-center text-white text-[14px] font-mono tracking-widest focus:outline-none focus:border-[rgba(200,170,130,0.5)] transition-colors"
                  autoFocus
                />
                <span className="text-[10px] text-white/40 text-center font-mono mt-1">Pista de desarrollo: contraseña es "admin"</span>
              </div>
              <button 
                type="submit"
                className="w-full py-3 rounded-lg bg-[rgba(200,170,130,1)] text-black hover:bg-[rgba(220,190,150,1)] font-mono text-[12px] uppercase font-bold tracking-widest cursor-pointer transition-colors"
              >
                Desbloquear Panel
              </button>
            </form>
          </div>
        ) : (
          /* LOGGED IN MODE */
          <>
            {/* Navigation Tabs */}
            <div className="flex border-b border-white/5 text-[11px] font-mono uppercase tracking-wider overflow-x-auto select-none">
              <button
                onClick={() => { setActiveTab('textos'); setSelectedProductSlug(null); setSelectedCatalogSlug(null); }}
                className={`flex-1 py-3 text-center border-b-2 cursor-pointer transition-all duration-300 ${activeTab === 'textos' ? 'text-[rgba(200,170,130,1)] border-[rgba(200,170,130,1)] bg-white/[0.02]' : 'text-white/40 border-transparent hover:text-white/80'}`}
              >
                <AlignLeft size={14} className="inline mr-1" /> Textos
              </button>
              <button
                onClick={() => { setActiveTab('productos'); setSelectedProductSlug(null); }}
                className={`flex-1 py-3 text-center border-b-2 cursor-pointer transition-all duration-300 ${activeTab === 'productos' ? 'text-[rgba(200,170,130,1)] border-[rgba(200,170,130,1)] bg-white/[0.02]' : 'text-white/40 border-transparent hover:text-white/80'}`}
              >
                <Layers size={14} className="inline mr-1" /> Productos
              </button>
              <button
                onClick={() => { setActiveTab('catalogo'); setSelectedCatalogSlug(null); }}
                className={`flex-1 py-3 text-center border-b-2 cursor-pointer transition-all duration-300 ${activeTab === 'catalogo' ? 'text-[rgba(200,170,130,1)] border-[rgba(200,170,130,1)] bg-white/[0.02]' : 'text-white/40 border-transparent hover:text-white/80'}`}
              >
                <LayoutGrid size={14} className="inline mr-1" /> Catálogo
              </button>
              <button
                onClick={() => { setActiveTab('contacto'); }}
                className={`flex-1 py-3 text-center border-b-2 cursor-pointer transition-all duration-300 ${activeTab === 'contacto' ? 'text-[rgba(200,170,130,1)] border-[rgba(200,170,130,1)] bg-white/[0.02]' : 'text-white/40 border-transparent hover:text-white/80'}`}
              >
                <PhoneCall size={14} className="inline mr-1" /> Contacto
              </button>
              <button
                onClick={() => { setActiveTab('config'); }}
                className={`flex-1 py-3 text-center border-b-2 cursor-pointer transition-all duration-300 ${activeTab === 'config' ? 'text-[rgba(200,170,130,1)] border-[rgba(200,170,130,1)] bg-white/[0.02]' : 'text-white/40 border-transparent hover:text-white/80'}`}
              >
                <FileJson size={14} className="inline mr-1" /> Ajustes
              </button>
            </div>

            {/* Scrollable Form Area */}
            <div className="flex-1 overflow-y-auto p-6 scrollbar-thin scrollbar-thumb-white/10">
              
              {/* TAB 1: TEXTOS GENERALES */}
              {activeTab === 'textos' && (
                <form onSubmit={handleSaveGeneral} className="flex flex-col gap-6">
                  <h4 className="font-mono text-white/50 text-[11px] uppercase tracking-wider mb-2">Página de Inicio / Hero</h4>
                  
                  {/* Brand name */}
                  <div className="flex flex-col gap-1.5">
                    <label className="text-[11px] font-mono uppercase text-white/60">Nombre Comercial</label>
                    <input 
                      type="text" 
                      name="brandName"
                      defaultValue={state.siteConfig.brandName}
                      className="w-full bg-white/5 border border-white/10 rounded px-3 py-2 text-[13px] text-white focus:outline-none focus:border-amber-500/50"
                    />
                  </div>

                  {/* Hero Title */}
                  <div className="flex flex-col gap-1.5">
                    <label className="text-[11px] font-mono uppercase text-white/60">Título Principal Hero</label>
                    <input 
                      type="text" 
                      name="heroTitle"
                      defaultValue={state.heroConfig.title}
                      className="w-full bg-white/5 border border-white/10 rounded px-3 py-2 text-[13px] text-white focus:outline-none focus:border-amber-500/50"
                    />
                  </div>

                  {/* Hero Subtitle 1 */}
                  <div className="flex flex-col gap-1.5">
                    <label className="text-[11px] font-mono uppercase text-white/60">Subtítulo Línea 1</label>
                    <textarea 
                      name="heroSubtitle1"
                      rows={2}
                      defaultValue={state.heroConfig.subtitleLine1}
                      className="w-full bg-white/5 border border-white/10 rounded px-3 py-2 text-[13px] text-white focus:outline-none focus:border-amber-500/50 resize-none"
                    />
                  </div>

                  {/* Hero Subtitle 2 */}
                  <div className="flex flex-col gap-1.5">
                    <label className="text-[11px] font-mono uppercase text-white/60">Subtítulo Línea 2</label>
                    <input 
                      type="text" 
                      name="heroSubtitle2"
                      defaultValue={state.heroConfig.subtitleLine2}
                      className="w-full bg-white/5 border border-white/10 rounded px-3 py-2 text-[13px] text-white focus:outline-none focus:border-amber-500/50"
                    />
                  </div>

                  {/* Hero CTA */}
                  <div className="flex flex-col gap-1.5">
                    <label className="text-[11px] font-mono uppercase text-white/60">Botón de Acción Hero</label>
                    <input 
                      type="text" 
                      name="heroCtaText"
                      defaultValue={state.heroConfig.ctaText}
                      className="w-full bg-white/5 border border-white/10 rounded px-3 py-2 text-[13px] text-white focus:outline-none focus:border-amber-500/50"
                    />
                  </div>

                  <div className="h-px bg-white/5 my-4" />
                  <h4 className="font-mono text-white/50 text-[11px] uppercase tracking-wider mb-2">Sección de Tecnología</h4>

                  {/* Tech Section Title */}
                  <div className="flex flex-col gap-1.5">
                    <label className="text-[11px] font-mono uppercase text-white/60">Título de Tecnología</label>
                    <input 
                      type="text" 
                      name="techTitle"
                      defaultValue={state.architectureConfig.title}
                      className="w-full bg-white/5 border border-white/10 rounded px-3 py-2 text-[13px] text-white focus:outline-none focus:border-amber-500/50"
                    />
                  </div>

                  {/* Tech Section Description */}
                  <div className="flex flex-col gap-1.5">
                    <label className="text-[11px] font-mono uppercase text-white/60">Descripción de Tecnología</label>
                    <textarea 
                      name="techDesc"
                      rows={4}
                      defaultValue={state.architectureConfig.description}
                      className="w-full bg-white/5 border border-white/10 rounded px-3 py-2 text-[13px] text-white focus:outline-none focus:border-amber-500/50 resize-none"
                    />
                  </div>

                  {/* Submit buttons */}
                  <button 
                    type="submit"
                    className="w-full mt-4 py-3 rounded bg-[rgba(200,170,130,1)] text-black hover:bg-[rgba(220,190,150,1)] font-mono text-[12px] uppercase font-bold tracking-widest cursor-pointer transition-colors flex items-center justify-center gap-2"
                  >
                    <Save size={14} /> Guardar Textos Generales
                  </button>
                </form>
              )}

              {/* TAB 2: PRODUCTOS Y NUEVAS PÁGINAS */}
              {activeTab === 'productos' && (
                <div>
                  {selectedProductSlug === null ? (
                    /* Product list */
                    <div className="flex flex-col gap-4">
                      <div className="flex items-center justify-between mb-2">
                        <h4 className="font-mono text-white/50 text-[11px] uppercase tracking-wider">Líneas de Producto</h4>
                        <button
                          onClick={() => {
                            setProductForm({
                              title: '',
                              slug: '',
                              description: '',
                              image: '',
                              subtitle: '',
                              paragraphs: ['', '', '']
                            });
                            setSelectedProductSlug('new');
                          }}
                          className="flex items-center gap-1 text-[11px] font-mono text-[rgba(200,170,130,1)] bg-amber-500/5 border border-amber-500/20 rounded px-2.5 py-1.5 hover:bg-amber-500/10 transition-colors duration-200 cursor-pointer"
                        >
                          <Plus size={12} /> Añadir Producto / Página
                        </button>
                      </div>

                      <div className="flex flex-col gap-2">
                        {state.capabilitiesConfig.items.map((prod) => (
                          <div 
                            key={prod.slug}
                            className="p-4 rounded-lg bg-white/[0.02] border border-white/5 flex items-center justify-between hover:border-white/15 hover:bg-white/[0.04] transition-all duration-300"
                          >
                            <div className="flex items-center gap-3">
                              {prod.image && (
                                <img 
                                  src={prod.image} 
                                  alt={prod.title} 
                                  className="w-10 h-10 object-cover rounded bg-white/5" 
                                />
                              )}
                              <div>
                                <span className="font-semibold text-white text-[13px] block">{prod.title}</span>
                                <span className="text-[10px] font-mono text-white/40">/capability/{prod.slug}</span>
                              </div>
                            </div>
                            <div className="flex items-center gap-2">
                              <button
                                onClick={() => loadProductForEdit(prod.slug)}
                                className="px-2.5 py-1 text-[11px] font-mono rounded bg-white/5 border border-white/10 hover:bg-white/10 text-white/80 cursor-pointer transition-colors"
                              >
                                Editar
                              </button>
                              <button
                                onClick={() => handleDeleteProduct(prod.slug)}
                                className="p-1 rounded hover:bg-red-500/15 text-red-400 hover:text-red-300 transition-colors cursor-pointer"
                                title="Eliminar Producto"
                              >
                                <Trash2 size={15} />
                              </button>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  ) : (
                    /* Add / Edit product form */
                    <form onSubmit={handleSaveProduct} className="flex flex-col gap-5">
                      <div className="flex items-center justify-between border-b border-white/5 pb-3">
                        <h4 className="font-mono text-[12px] text-[rgba(200,170,130,1)] uppercase font-bold tracking-wider">
                          {selectedProductSlug === 'new' ? 'Crear Nuevo Producto y Página' : 'Editar Producto / Página'}
                        </h4>
                        <button
                          type="button"
                          onClick={() => setSelectedProductSlug(null)}
                          className="text-white/40 hover:text-white text-[11px] font-mono cursor-pointer"
                        >
                          Atrás
                        </button>
                      </div>

                      {/* Title */}
                      <div className="flex flex-col gap-1.5">
                        <label className="text-[11px] font-mono uppercase text-white/60">Título de Producto *</label>
                        <input 
                          type="text" 
                          value={productForm.title}
                          onChange={(e) => setProductForm({...productForm, title: e.target.value})}
                          placeholder="Ej. Domo Quantum de Sensor"
                          required
                          className="w-full bg-white/5 border border-white/10 rounded px-3 py-2 text-[13px] text-white focus:outline-none focus:border-amber-500/50"
                        />
                      </div>

                      {/* Slug */}
                      <div className="flex flex-col gap-1.5">
                        <label className="text-[11px] font-mono uppercase text-white/60">Slug (URL) *</label>
                        <input 
                          type="text" 
                          value={productForm.slug}
                          onChange={(e) => setProductForm({...productForm, slug: e.target.value.toLowerCase().replace(/[^a-z0-9\-]+/g, '-')})}
                          placeholder="ej-domo-quantum"
                          required
                          className="w-full bg-white/5 border border-white/10 rounded px-3 py-2 text-[13px] font-mono text-white focus:outline-none focus:border-amber-500/50"
                        />
                      </div>

                      {/* Short Description (Home page) */}
                      <div className="flex flex-col gap-1.5">
                        <label className="text-[11px] font-mono uppercase text-white/60">Descripción Breve (Listado en Inicio) *</label>
                        <textarea 
                          value={productForm.description}
                          onChange={(e) => setProductForm({...productForm, description: e.target.value})}
                          placeholder="Breve descripción que se muestra en la pantalla de inicio..."
                          rows={2}
                          required
                          className="w-full bg-white/5 border border-white/10 rounded px-3 py-2 text-[13px] text-white focus:outline-none focus:border-amber-500/50 resize-none"
                        />
                      </div>

                      {/* Image selector */}
                      <div className="flex flex-col gap-1.5">
                        <label className="text-[11px] font-mono uppercase text-white/60">Imagen del Producto</label>
                        <div className="flex gap-2">
                          <input 
                            type="text" 
                            value={productForm.image}
                            onChange={(e) => setProductForm({...productForm, image: e.target.value})}
                            placeholder="URL de la imagen o cargue un archivo local..."
                            className="flex-1 bg-white/5 border border-white/10 rounded px-3 py-2 text-[12px] text-white focus:outline-none focus:border-amber-500/50 font-mono"
                          />
                          <button
                            type="button"
                            onClick={() => fileInputRef.current?.click()}
                            className="px-3 rounded bg-white/5 border border-white/10 hover:bg-white/10 text-white flex items-center justify-center cursor-pointer"
                            title="Subir archivo local"
                          >
                            <Upload size={14} />
                          </button>
                          <input 
                            type="file"
                            ref={fileInputRef}
                            accept="image/*"
                            onChange={(e) => handleImageUpload(e, (base64) => setProductForm({...productForm, image: base64}))}
                            className="hidden"
                          />
                        </div>
                        {productForm.image && (
                          <div className="mt-2 relative w-20 h-20 rounded border border-white/10 overflow-hidden bg-white/5">
                            <img src={productForm.image} className="w-full h-full object-cover" />
                            <button 
                              onClick={() => setProductForm({...productForm, image: ''})}
                              className="absolute top-0 right-0 p-0.5 bg-black/80 hover:bg-black text-white rounded-bl"
                            >
                              <X size={10} />
                            </button>
                          </div>
                        )}
                      </div>

                      <div className="h-px bg-white/5 my-2" />
                      <div className="bg-amber-500/[0.02] border border-amber-500/10 p-4 rounded-lg flex flex-col gap-4">
                        <span className="font-mono text-[10px] text-[rgba(200,170,130,1)] uppercase tracking-wider block">
                          Contenido de la Página de Detalle de Producto
                        </span>

                        {/* Detail Subtitle */}
                        <div className="flex flex-col gap-1.5">
                          <label className="text-[10px] font-mono uppercase text-white/50">Subtítulo de la Página</label>
                          <input 
                            type="text" 
                            value={productForm.subtitle}
                            onChange={(e) => setProductForm({...productForm, subtitle: e.target.value})}
                            placeholder="Ej. Óptica cuántica e interferometría de alta precisión."
                            className="w-full bg-white/5 border border-white/10 rounded px-3 py-2 text-[13px] text-white focus:outline-none focus:border-amber-500/50"
                          />
                        </div>

                        {/* Paragraph 1 */}
                        <div className="flex flex-col gap-1.5">
                          <label className="text-[10px] font-mono uppercase text-white/50">Párrafo 1 *</label>
                          <textarea 
                            value={productForm.paragraphs[0]}
                            onChange={(e) => {
                              const p = [...productForm.paragraphs];
                              p[0] = e.target.value;
                              setProductForm({...productForm, paragraphs: p});
                            }}
                            placeholder="Escriba el primer bloque de texto para explicar el producto en detalle..."
                            rows={3}
                            required
                            className="w-full bg-white/5 border border-white/10 rounded px-3 py-2 text-[13px] text-white focus:outline-none focus:border-amber-500/50 resize-none"
                          />
                        </div>

                        {/* Paragraph 2 */}
                        <div className="flex flex-col gap-1.5">
                          <label className="text-[10px] font-mono uppercase text-white/50">Párrafo 2 (Opcional)</label>
                          <textarea 
                            value={productForm.paragraphs[1]}
                            onChange={(e) => {
                              const p = [...productForm.paragraphs];
                              p[1] = e.target.value;
                              setProductForm({...productForm, paragraphs: p});
                            }}
                            placeholder="Escriba el segundo bloque de texto..."
                            rows={3}
                            className="w-full bg-white/5 border border-white/10 rounded px-3 py-2 text-[13px] text-white focus:outline-none focus:border-amber-500/50 resize-none"
                          />
                        </div>

                        {/* Paragraph 3 */}
                        <div className="flex flex-col gap-1.5">
                          <label className="text-[10px] font-mono uppercase text-white/50">Párrafo 3 (Opcional)</label>
                          <textarea 
                            value={productForm.paragraphs[2]}
                            onChange={(e) => {
                              const p = [...productForm.paragraphs];
                              p[2] = e.target.value;
                              setProductForm({...productForm, paragraphs: p});
                            }}
                            placeholder="Escriba el tercer bloque de texto..."
                            rows={3}
                            className="w-full bg-white/5 border border-white/10 rounded px-3 py-2 text-[13px] text-white focus:outline-none focus:border-amber-500/50 resize-none"
                          />
                        </div>
                      </div>

                      {/* Save button */}
                      <div className="flex gap-3">
                        <button
                          type="button"
                          onClick={() => setSelectedProductSlug(null)}
                          className="flex-1 py-3 rounded bg-white/5 border border-white/10 hover:bg-white/10 text-white font-mono text-[12px] uppercase font-bold tracking-widest cursor-pointer transition-colors"
                        >
                          Cancelar
                        </button>
                        <button 
                          type="submit"
                          className="flex-1 py-3 rounded bg-[rgba(200,170,130,1)] text-black hover:bg-[rgba(220,190,150,1)] font-mono text-[12px] uppercase font-bold tracking-widest cursor-pointer transition-colors flex items-center justify-center gap-2"
                        >
                          <Save size={14} /> Guardar Producto
                        </button>
                      </div>
                    </form>
                  )}
                </div>
              )}

              {/* TAB 3: CATÁLOGO DE PRODUCTOS (Grid) */}
              {activeTab === 'catalogo' && (
                <div>
                  {selectedCatalogSlug === null ? (
                    /* Catalog items list */
                    <div className="flex flex-col gap-4">
                      <div className="flex items-center justify-between mb-2">
                        <h4 className="font-mono text-white/50 text-[11px] uppercase tracking-wider">Catálogo de Productos</h4>
                        <button
                          onClick={() => {
                            setCatalogForm({
                              title: '',
                              year: new Date().getFullYear().toString(),
                              discipline: '',
                              image: '',
                              subtitle: '',
                              blueprintType: 'radar',
                              paragraphs: ['', '', ''],
                              specs: [
                                { label: 'Alcance Operativo', value: '' },
                                { label: 'Resolución de Sensor', value: '' },
                                { label: 'Frecuencia Táctica', value: '' }
                              ]
                            });
                            setSelectedCatalogSlug('new');
                          }}
                          className="flex items-center gap-1 text-[11px] font-mono text-[rgba(200,170,130,1)] bg-amber-500/5 border border-amber-500/20 rounded px-2.5 py-1.5 hover:bg-amber-500/10 transition-colors duration-200 cursor-pointer"
                        >
                          <Plus size={12} /> Añadir al Catálogo
                        </button>
                      </div>

                      <div className="flex flex-col gap-2">
                        {state.researchConfig.projects.map((item) => {
                          const slug = item.slug || slugify(item.title);
                          return (
                            <div 
                              key={slug}
                              className="p-4 rounded-lg bg-white/[0.02] border border-white/5 flex items-center justify-between hover:border-white/15 hover:bg-white/[0.04] transition-all duration-300"
                            >
                              <div className="flex items-center gap-3">
                                {item.image && (
                                  <img 
                                    src={item.image} 
                                    alt={item.title} 
                                    className="w-10 h-10 object-cover rounded bg-white/5" 
                                  />
                                )}
                                <div>
                                  <span className="font-semibold text-white text-[13px] block">{item.title}</span>
                                  <span className="text-[10px] text-white/40">{item.discipline} ({item.year})</span>
                                </div>
                              </div>
                              <div className="flex items-center gap-2">
                                <button
                                  onClick={() => loadCatalogForEdit(slug)}
                                  className="px-2.5 py-1 text-[11px] font-mono rounded bg-white/5 border border-white/10 hover:bg-white/10 text-white/80 cursor-pointer transition-colors"
                                >
                                  Editar
                                </button>
                                <button
                                  onClick={() => handleDeleteCatalog(slug)}
                                  className="p-1 rounded hover:bg-red-500/15 text-red-400 hover:text-red-300 transition-colors cursor-pointer"
                                  title="Eliminar del catálogo"
                                >
                                  <Trash2 size={15} />
                                </button>
                              </div>
                            </div>
                          );
                        })}
                      </div>
                    </div>
                  ) : (
                    /* Catalog edit/add form */
                    <form onSubmit={handleSaveCatalog} className="flex flex-col gap-5">
                      <div className="flex items-center justify-between border-b border-white/5 pb-3">
                        <h4 className="font-mono text-[12px] text-[rgba(200,170,130,1)] uppercase font-bold tracking-wider">
                          {selectedCatalogSlug === 'new' ? 'Añadir al Catálogo' : 'Editar Elemento de Catálogo'}
                        </h4>
                        <button
                          type="button"
                          onClick={() => setSelectedCatalogSlug(null)}
                          className="text-white/40 hover:text-white text-[11px] font-mono cursor-pointer"
                        >
                          Atrás
                        </button>
                      </div>

                      {/* Title */}
                      <div className="flex flex-col gap-1.5">
                        <label className="text-[11px] font-mono uppercase text-white/60">Nombre del Dispositivo / Proyecto *</label>
                        <input 
                          type="text" 
                          value={catalogForm.title}
                          onChange={(e) => setCatalogForm({...catalogForm, title: e.target.value})}
                          placeholder="Ej. TMS-4000 Multiespectral"
                          required
                          className="w-full bg-white/5 border border-white/10 rounded px-3 py-2 text-[13px] text-white focus:outline-none focus:border-amber-500/50"
                        />
                      </div>

                      {/* Discipline */}
                      <div className="flex flex-col gap-1.5">
                        <label className="text-[11px] font-mono uppercase text-white/60">Disciplina / Categoría *</label>
                        <input 
                          type="text" 
                          value={catalogForm.discipline}
                          onChange={(e) => setCatalogForm({...catalogForm, discipline: e.target.value})}
                          placeholder="Ej. Sensor Óptico, Guerra Electrónica..."
                          required
                          className="w-full bg-white/5 border border-white/10 rounded px-3 py-2 text-[13px] text-white focus:outline-none focus:border-amber-500/50"
                        />
                      </div>

                      {/* Year */}
                      <div className="flex flex-col gap-1.5">
                        <label className="text-[11px] font-mono uppercase text-white/60">Año del Modelo</label>
                        <input 
                          type="text" 
                          value={catalogForm.year}
                          onChange={(e) => setCatalogForm({...catalogForm, year: e.target.value})}
                          placeholder="2026"
                          className="w-full bg-white/5 border border-white/10 rounded px-3 py-2 text-[13px] text-white focus:outline-none focus:border-amber-500/50"
                        />
                      </div>

                      {/* Subtitle */}
                      <div className="flex flex-col gap-1.5">
                        <label className="text-[11px] font-mono uppercase text-white/60">Subtítulo Descriptivo</label>
                        <input 
                          type="text" 
                          value={catalogForm.subtitle}
                          onChange={(e) => setCatalogForm({...catalogForm, subtitle: e.target.value})}
                          placeholder="Breve explicación técnica para la página..."
                          className="w-full bg-white/5 border border-white/10 rounded px-3 py-2 text-[13px] text-white focus:outline-none focus:border-amber-500/50"
                        />
                      </div>

                      {/* BlueprintType */}
                      <div className="flex flex-col gap-1.5">
                        <label className="text-[11px] font-mono uppercase text-white/60">Tipo de Blueprint Animado</label>
                        <select 
                          value={catalogForm.blueprintType}
                          onChange={(e) => setCatalogForm({...catalogForm, blueprintType: e.target.value as any})}
                          className="w-full bg-[#141414] border border-white/10 rounded px-3 py-2 text-[13px] text-white focus:outline-none focus:border-amber-500/50"
                        >
                          <option value="radar">Barrido de Radar (360° Scan)</option>
                          <option value="optical">Escáner Óptico / Térmico (Target focus)</option>
                          <option value="lidar">Malla 3D LiDAR (Terrain scan)</option>
                          <option value="signal">Espectrograma de Señal RF (Osciloscopio)</option>
                        </select>
                      </div>

                      {/* Image selector */}
                      <div className="flex flex-col gap-1.5">
                        <label className="text-[11px] font-mono uppercase text-white/60">Imagen del Catálogo</label>
                        <div className="flex gap-2">
                          <input 
                            type="text" 
                            value={catalogForm.image}
                            onChange={(e) => setCatalogForm({...catalogForm, image: e.target.value})}
                            placeholder="URL de imagen o cargue archivo local..."
                            className="flex-1 bg-white/5 border border-white/10 rounded px-3 py-2 text-[12px] text-white focus:outline-none focus:border-amber-500/50 font-mono"
                          />
                          <button
                            type="button"
                            onClick={() => fileInputRef.current?.click()}
                            className="px-3 rounded bg-white/5 border border-white/10 hover:bg-white/10 text-white flex items-center justify-center cursor-pointer"
                            title="Subir archivo local"
                          >
                            <Upload size={14} />
                          </button>
                          <input 
                            type="file"
                            ref={fileInputRef}
                            accept="image/*"
                            onChange={(e) => handleImageUpload(e, (base64) => setCatalogForm({...catalogForm, image: base64}))}
                            className="hidden"
                          />
                        </div>
                        {catalogForm.image && (
                          <div className="mt-2 relative w-20 h-20 rounded border border-white/10 overflow-hidden bg-white/5">
                            <img src={catalogForm.image} className="w-full h-full object-cover" />
                            <button 
                              type="button"
                              onClick={() => setCatalogForm({...catalogForm, image: ''})}
                              className="absolute top-0 right-0 p-0.5 bg-black/80 hover:bg-black text-white rounded-bl"
                            >
                              <X size={10} />
                            </button>
                          </div>
                        )}
                      </div>

                      {/* Paragraphs */}
                      <div className="bg-amber-500/[0.02] border border-amber-500/10 p-4 rounded-lg flex flex-col gap-4">
                        <span className="font-mono text-[10px] text-[rgba(200,170,130,1)] uppercase tracking-wider block">
                          Contenido Detallado del Catálogo
                        </span>
                        
                        {/* Paragraph 1 */}
                        <div className="flex flex-col gap-1.5">
                          <label className="text-[10px] font-mono uppercase text-white/50">Párrafo 1 *</label>
                          <textarea 
                            value={catalogForm.paragraphs[0]}
                            onChange={(e) => {
                              const p = [...catalogForm.paragraphs];
                              p[0] = e.target.value;
                              setCatalogForm({...catalogForm, paragraphs: p});
                            }}
                            rows={3}
                            required
                            className="w-full bg-white/5 border border-white/10 rounded px-3 py-2 text-[13px] text-white focus:outline-none focus:border-amber-500/50 resize-none"
                          />
                        </div>

                        {/* Paragraph 2 */}
                        <div className="flex flex-col gap-1.5">
                          <label className="text-[10px] font-mono uppercase text-white/50">Párrafo 2 (Opcional)</label>
                          <textarea 
                            value={catalogForm.paragraphs[1]}
                            onChange={(e) => {
                              const p = [...catalogForm.paragraphs];
                              p[1] = e.target.value;
                              setCatalogForm({...catalogForm, paragraphs: p});
                            }}
                            rows={3}
                            className="w-full bg-white/5 border border-white/10 rounded px-3 py-2 text-[13px] text-white focus:outline-none focus:border-amber-500/50 resize-none"
                          />
                        </div>

                        {/* Paragraph 3 */}
                        <div className="flex flex-col gap-1.5">
                          <label className="text-[10px] font-mono uppercase text-white/50">Párrafo 3 (Opcional)</label>
                          <textarea 
                            value={catalogForm.paragraphs[2]}
                            onChange={(e) => {
                              const p = [...catalogForm.paragraphs];
                              p[2] = e.target.value;
                              setCatalogForm({...catalogForm, paragraphs: p});
                            }}
                            rows={3}
                            className="w-full bg-white/5 border border-white/10 rounded px-3 py-2 text-[13px] text-white focus:outline-none focus:border-amber-500/50 resize-none"
                          />
                        </div>
                      </div>

                      {/* Specs */}
                      <div className="bg-amber-500/[0.02] border border-amber-500/10 p-4 rounded-lg flex flex-col gap-4">
                        <span className="font-mono text-[10px] text-[rgba(200,170,130,1)] uppercase tracking-wider block">
                          Especificaciones Técnicas Clave
                        </span>
                        
                        {catalogForm.specs.map((spec, sidx) => (
                          <div key={sidx} className="flex gap-2 items-center">
                            <input 
                              type="text" 
                              value={spec.label}
                              onChange={(e) => {
                                const s = [...catalogForm.specs];
                                s[sidx].label = e.target.value;
                                setCatalogForm({...catalogForm, specs: s});
                              }}
                              placeholder="Ej. Alcance Operativo"
                              className="flex-1 bg-white/5 border border-white/10 rounded px-3 py-2 text-[12px] text-white focus:outline-none font-mono"
                            />
                            <input 
                              type="text" 
                              value={spec.value}
                              onChange={(e) => {
                                const s = [...catalogForm.specs];
                                s[sidx].value = e.target.value;
                                setCatalogForm({...catalogForm, specs: s});
                              }}
                              placeholder="Ej. 15 km"
                              className="flex-1 bg-white/5 border border-white/10 rounded px-3 py-2 text-[12px] text-white focus:outline-none font-mono"
                            />
                          </div>
                        ))}
                      </div>

                      {/* Save button */}
                      <div className="flex gap-3 mt-4">
                        <button
                          type="button"
                          onClick={() => setSelectedCatalogSlug(null)}
                          className="flex-1 py-3 rounded bg-white/5 border border-white/10 hover:bg-white/10 text-white font-mono text-[12px] uppercase font-bold tracking-widest cursor-pointer transition-colors"
                        >
                          Cancelar
                        </button>
                        <button 
                          type="submit"
                          className="flex-1 py-3 rounded bg-[rgba(200, 170, 130, 1)] text-black hover:bg-[rgba(220,190,150,1)] font-mono text-[12px] uppercase font-bold tracking-widest cursor-pointer transition-colors flex items-center justify-center gap-2"
                        >
                          <Save size={14} /> Guardar Catálogo
                        </button>
                      </div>
                    </form>
                  )}
                </div>
              )}

              {/* TAB 4: DATOS DE CONTACTO */}
              {activeTab === 'contacto' && (
                <form onSubmit={handleSaveContact} className="flex flex-col gap-6">
                  <h4 className="font-mono text-white/50 text-[11px] uppercase tracking-wider mb-2">Canales de Contacto</h4>

                  {/* Email */}
                  <div className="flex flex-col gap-1.5">
                    <label className="text-[11px] font-mono uppercase text-white/60">Correo Electrónico Oficial</label>
                    <input 
                      type="email" 
                      name="email"
                      defaultValue={state.contactsConfig.email}
                      className="w-full bg-white/5 border border-white/10 rounded px-3 py-2 text-[13px] text-white focus:outline-none focus:border-amber-500/50"
                    />
                  </div>

                  {/* Phone */}
                  <div className="flex flex-col gap-1.5">
                    <label className="text-[11px] font-mono uppercase text-white/60">Teléfono Seguro</label>
                    <input 
                      type="text" 
                      name="phone"
                      defaultValue={state.contactsConfig.phone}
                      className="w-full bg-white/5 border border-white/10 rounded px-3 py-2 text-[13px] text-white focus:outline-none focus:border-amber-500/50"
                    />
                  </div>

                  {/* Address */}
                  <div className="flex flex-col gap-1.5">
                    <label className="text-[11px] font-mono uppercase text-white/60">Dirección de Instalaciones</label>
                    <textarea 
                      name="address"
                      rows={2}
                      defaultValue={state.contactsConfig.address}
                      className="w-full bg-white/5 border border-white/10 rounded px-3 py-2 text-[13px] text-white focus:outline-none focus:border-amber-500/50 resize-none"
                    />
                  </div>

                  {/* Working Hours */}
                  <div className="flex flex-col gap-1.5">
                    <label className="text-[11px] font-mono uppercase text-white/60">Horario de Atención</label>
                    <input 
                      type="text" 
                      name="workingHours"
                      defaultValue={state.contactsConfig.workingHours}
                      className="w-full bg-white/5 border border-white/10 rounded px-3 py-2 text-[13px] text-white focus:outline-none focus:border-amber-500/50"
                    />
                  </div>

                  <div className="h-px bg-white/5 my-4" />
                  <h4 className="font-mono text-white/50 text-[11px] uppercase tracking-wider mb-2">Formulario Táctico</h4>

                  {/* Form Title */}
                  <div className="flex flex-col gap-1.5">
                    <label className="text-[11px] font-mono uppercase text-white/60">Título del Formulario</label>
                    <input 
                      type="text" 
                      name="formTitle"
                      defaultValue={state.contactsConfig.formTitle}
                      className="w-full bg-white/5 border border-white/10 rounded px-3 py-2 text-[13px] text-white focus:outline-none focus:border-amber-500/50"
                    />
                  </div>

                  {/* Form Subtitle */}
                  <div className="flex flex-col gap-1.5">
                    <label className="text-[11px] font-mono uppercase text-white/60">Subtítulo explicativo</label>
                    <textarea 
                      name="formSubtitle"
                      rows={3}
                      defaultValue={state.contactsConfig.formSubtitle}
                      className="w-full bg-white/5 border border-white/10 rounded px-3 py-2 text-[13px] text-white focus:outline-none focus:border-amber-500/50 resize-none"
                    />
                  </div>

                  <div className="h-px bg-white/5 my-4" />
                  <h4 className="font-mono text-white/50 text-[11px] uppercase tracking-wider mb-2">Conectividad de Correo (Gratuito)</h4>

                  {/* Web3Forms Access Key */}
                  <div className="flex flex-col gap-1.5">
                    <label className="text-[11px] font-mono uppercase text-white/60">Clave de Acceso Web3Forms</label>
                    <input 
                      type="text" 
                      name="web3FormsAccessKey"
                      defaultValue={state.contactsConfig.web3FormsAccessKey}
                      placeholder="Ej. 12345678-abcd-1234-..."
                      className="w-full bg-white/5 border border-white/10 rounded px-3 py-2 text-[13px] text-white focus:outline-none focus:border-amber-500/50"
                    />
                    <span className="text-[9.5px] text-white/40 leading-relaxed">
                      Introduce tu clave gratuita de <strong>Web3Forms</strong> para recibir correos reales de tus clientes en tu buzón personal. Consíguela en <strong>web3forms.com</strong> en 5 segundos introduciendo tu email. Deja este campo en blanco para usar la simulación táctica offline.
                    </span>
                  </div>

                  {/* Save button */}
                  <button 
                    type="submit"
                    className="w-full mt-4 py-3 rounded bg-[rgba(200,170,130,1)] text-black hover:bg-[rgba(220,190,150,1)] font-mono text-[12px] uppercase font-bold tracking-widest cursor-pointer transition-colors flex items-center justify-center gap-2"
                  >
                    <Save size={14} /> Guardar Datos de Contacto
                  </button>
                </form>
              )}

              {/* TAB 5: AJUSTES / COPIAS DE SEGURIDAD / RESET */}
              {activeTab === 'config' && (
                <div className="flex flex-col gap-6">
                  {/* Export */}
                  <div>
                    <h4 className="font-mono text-white/50 text-[11px] uppercase tracking-wider mb-2 flex items-center gap-1.5">
                      <Copy size={12} /> Copia de Seguridad del Sitio
                    </h4>
                    <p className="text-white/60 text-[12px] leading-relaxed mb-3">
                      Copia esta configuración en formato de texto JSON para enviársela a tus desarrolladores y que puedan guardarla de forma definitiva en la web, o para restaurar tus cambios en otra máquina.
                    </p>
                    <button
                      onClick={handleCopyJSON}
                      className="w-full py-2.5 rounded bg-white/5 border border-white/10 hover:bg-white/10 text-white font-mono text-[12px] cursor-pointer transition-colors flex items-center justify-center gap-2"
                    >
                      Copiar Configuración JSON
                    </button>
                  </div>

                  <div className="h-px bg-white/5" />

                  {/* Import */}
                  <form onSubmit={handleImportJSON} className="flex flex-col gap-3">
                    <h4 className="font-mono text-white/50 text-[11px] uppercase tracking-wider mb-1 flex items-center gap-1.5">
                      <Upload size={12} /> Importar Datos de Configuración
                    </h4>
                    <p className="text-white/60 text-[12px] leading-relaxed">
                      Pega aquí una copia de seguridad de configuración JSON guardada previamente para cargarla al instante.
                    </p>
                    <textarea 
                      name="importJson"
                      rows={4}
                      placeholder="Pegue aquí el JSON..."
                      className="w-full bg-white/5 border border-white/10 rounded px-3 py-2 text-[12px] font-mono text-white focus:outline-none focus:border-amber-500/50 resize-none"
                    />
                    <button 
                      type="submit"
                      className="w-full py-2.5 rounded bg-white/5 border border-white/10 hover:bg-white/10 text-white font-mono text-[12px] uppercase font-bold cursor-pointer transition-colors"
                    >
                      Importar JSON
                    </button>
                  </form>

                  <div className="h-px bg-white/5" />

                  {/* Reset and Logout */}
                  <div className="flex flex-col gap-3">
                    <h4 className="font-mono text-white/50 text-[11px] uppercase tracking-wider mb-1 flex items-center gap-1.5">
                      <RotateCcw size={12} /> Acciones Críticas
                    </h4>
                    
                    {/* Revert completely */}
                    <button
                      onClick={resetToDefaults}
                      className="w-full py-2.5 rounded bg-red-500/10 border border-red-500/20 hover:bg-red-500/20 text-red-300 font-mono text-[11px] uppercase font-bold tracking-widest cursor-pointer transition-all duration-300"
                    >
                      Restablecer Todo de Fábrica
                    </button>

                    {/* Exit admin mode */}
                    <button
                      onClick={() => {
                        logoutAdmin();
                        toast.success('Sesión de administrador cerrada con éxito.');
                      }}
                      className="w-full py-2.5 rounded bg-white/5 hover:bg-white/10 text-white/80 font-mono text-[11px] uppercase font-bold tracking-widest cursor-pointer transition-all duration-300"
                    >
                      Cerrar Sesión de Administrador
                    </button>
                  </div>
                </div>
              )}

            </div>
          </>
        )}
      </div>
    </>
  );
}
