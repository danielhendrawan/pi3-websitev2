import { useEffect, useState } from 'react';
import { Routes, Route, useLocation } from 'react-router-dom';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { LightboxModal } from './components/LightboxModal';

import Home from './pages/Home';
import Features from './pages/Features';
import Services from './pages/Services';
import HowItWorks from './pages/HowItWorks';
import Solutions from './pages/Solutions';
import IndustryDetail from './pages/IndustryDetail';
import ProductsHub from './pages/ProductsHub';
import ProductDetail from './pages/ProductDetail';
import OSDevices from './pages/OSDevices';
import Developers from './pages/Developers';
import ForIT from './pages/ForIT';
import Compare from './pages/Compare';
import Clients from './pages/Clients';
import Templates from './pages/Templates';
import Pricing from './pages/Pricing';
import FAQ from './pages/FAQ';
import About from './pages/About';
import Contact from './pages/Contact';

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, [pathname]);
  return null;
}

export default function App() {
  const [zoomItem, setZoomItem] = useState(null);

  return (
    <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
      <ScrollToTop />
      <Navbar />
      <main style={{ flex: 1 }}>
        <Routes>
          <Route path="/" element={<Home onZoom={setZoomItem} />} />
          <Route path="/solutions" element={<Solutions onZoom={setZoomItem} />} />
          <Route path="/solutions/:slug" element={<IndustryDetail onZoom={setZoomItem} />} />
          <Route path="/products" element={<ProductsHub />} />
          <Route path="/products/:slug" element={<ProductDetail onZoom={setZoomItem} />} />
          <Route path="/how-it-works" element={<HowItWorks onZoom={setZoomItem} />} />
          <Route path="/compare" element={<Compare />} />
          <Route path="/clients" element={<Clients onZoom={setZoomItem} />} />
          <Route path="/for-it" element={<ForIT onZoom={setZoomItem} />} />
          <Route path="/features" element={<Features onZoom={setZoomItem} />} />
          <Route path="/services" element={<Services onZoom={setZoomItem} />} />
          <Route path="/os-devices" element={<OSDevices onZoom={setZoomItem} />} />
          <Route path="/developers" element={<Developers onZoom={setZoomItem} />} />
          <Route path="/templates" element={<Templates onZoom={setZoomItem} />} />
          <Route path="/pricing" element={<Pricing onZoom={setZoomItem} />} />
          <Route path="/faq" element={<FAQ />} />
          <Route path="/about" element={<About onZoom={setZoomItem} />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="*" element={<Home onZoom={setZoomItem} />} />
        </Routes>
      </main>
      <Footer />
      <LightboxModal item={zoomItem} onClose={() => setZoomItem(null)} />
    </div>
  );
}
