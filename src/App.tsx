import React from 'react';
import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import { EnquiryProvider } from './context/EnquiryContext';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { DevConfigModal } from './components/DevConfigModal';
import { HomePage } from './pages/HomePage';
import { TravelsPage } from './pages/TravelsPage';
import { TourDetailPage } from './pages/TourDetailPage';
import { ServicesPage } from './pages/ServicesPage';
import { AboutPage } from './pages/AboutPage';
import { ContactPage } from './pages/ContactPage';

// Scroll to top helper on route change
function ScrollToTop() {
  const { pathname } = useLocation();
  React.useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
}

export default function App() {
  return (
    <EnquiryProvider>
      <Router>
        <ScrollToTop />
        <div className="min-h-screen flex flex-col bg-[#F9F6F0] text-[#2D3A22] selection:bg-[#C1663E] selection:text-white font-sans">
          <Navbar />
          <main className="flex-1">
            <Routes>
              <Route path="/" element={<HomePage />} />
              <Route path="/travels" element={<TravelsPage />} />
              <Route path="/travels/:id" element={<TourDetailPage />} />
              <Route path="/services" element={<ServicesPage />} />
              <Route path="/about" element={<AboutPage />} />
              <Route path="/contact" element={<ContactPage />} />
            </Routes>
          </main>
          <Footer />
          <DevConfigModal />
        </div>
      </Router>
    </EnquiryProvider>
  );
}
