import { Routes, Route, useLocation } from 'react-router-dom';
import { AnimatePresence } from 'framer-motion';
import { Navbar } from './components/navigation/Navbar';
import { Footer } from './components/footer/Footer';
import { lazy, Suspense } from 'react';
import { HomePage } from './pages/HomePage';

const ProjectPage = lazy(() => import('./pages/ProjectPage'));
const CategoryPage = lazy(() => import('./pages/CategoryPage'));
const StudioUploadPage = lazy(() => import('./pages/StudioUploadPage'));

export function App() {
  const location = useLocation();

  return (
    <div className="relative min-h-screen bg-[#080808]">
      {/* Film grain overlay */}
      <div className="film-grain" aria-hidden="true" />
      
      {/* Navigation */}
      <Navbar />
      
      {/* Page content */}
      <Suspense fallback={<div className="min-h-screen bg-[#080808]" />}>
        <AnimatePresence mode="wait">
          <Routes location={location} key={location.pathname}>
            <Route path="/" element={<HomePage />} />
            <Route path="/work/:category" element={<CategoryPage />} />
            <Route path="/work/:category/:slug" element={<ProjectPage />} />
            <Route path="/studio" element={<StudioUploadPage />} />
            <Route path="/upload" element={<StudioUploadPage />} />
            <Route path="/admin" element={<StudioUploadPage />} />
          </Routes>
        </AnimatePresence>
      </Suspense>
      
      {/* Footer */}
      <Footer />
    </div>
  );
}
