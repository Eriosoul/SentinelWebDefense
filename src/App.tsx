import { Routes, Route } from 'react-router-dom';
import Navigation from './sections/Navigation';
import Hero from './sections/Hero';
import Curriculum from './sections/Curriculum';
import CinematicVision from './sections/CinematicVision';
import AlumniArchives from './sections/AlumniArchives';
import Contact from './sections/Contact';
import Footer from './sections/Footer';
import CapabilityDetail from './sections/CapabilityDetail';
import CatalogDetail from './sections/CatalogDetail';
import AdminPanel from './components/AdminPanel';
import TacticalAmbientHud from './components/TacticalAmbientHud';
import TacticalPreloader from './components/TacticalPreloader';
import { AppStateProvider } from './context/AppContext';
import { Toaster } from './components/ui/sonner';
import { useAppState } from './context/AppContext';

function HomePage() {
  const { isAdmin, theme } = useAppState();
  const isDark = theme === 'dark';
  return (
    <div
      style={{
        background: isDark ? '#0a0a0a' : '#f6f5f0',
        minHeight: '100vh',
        overflowX: 'hidden',
        transition: 'background 0.5s ease',
      }}
    >
      <Navigation />

      <main style={{ paddingTop: isAdmin ? '80px' : '0px', transition: 'padding-top 0.4s ease' }}>
        <Hero />
        <Curriculum />
        <CinematicVision />
        <AlumniArchives />
        <Contact />
        <Footer />
      </main>
    </div>
  );
}

export default function App() {
  return (
    <AppStateProvider>
      <div className="relative">
        <TacticalPreloader />
        <TacticalAmbientHud />
        <Routes>

          <Route path="/" element={<HomePage />} />
          <Route path="/capability/:slug" element={<CapabilityDetail />} />
          <Route path="/catalog/:slug" element={<CatalogDetail />} />
        </Routes>
        <AdminPanel />
        <Toaster position="top-right" richColors />
      </div>
    </AppStateProvider>
  );
}


