import { useEffect } from 'react';
import { BrowserRouter, Route, Routes, useLocation } from 'react-router-dom';
import { PageShell } from './components/Layout';
import { PAGE_TITLES } from './data/mahaznaData';
import { AboutPage } from './pages/AboutPage';
import { ContactPage } from './pages/ContactPage';
import { HomePage } from './pages/HomePage';
import { ProductsPage } from './pages/ProductsPage';
import { ServicesPage } from './pages/ServicesPage';
import { SuppliersPage } from './pages/SuppliersPage';
import { TeamPage } from './pages/TeamPage';

function ScrollAndTitle() {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);
    const clean = pathname === '/' ? '/' : pathname.replace(/\/$/, '');
    document.title =
      PAGE_TITLES[clean] ?? 'Mahazna International | Import, Export & General Trading, Karachi';
  }, [pathname]);

  return null;
}

export default function App() {
  return (
    <BrowserRouter>
      <ScrollAndTitle />
      <PageShell>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="/products" element={<ProductsPage />} />
          <Route path="/services" element={<ServicesPage />} />
          <Route path="/suppliers" element={<SuppliersPage />} />
          <Route path="/team" element={<TeamPage />} />
          <Route path="/contact" element={<ContactPage />} />
          <Route path="*" element={<HomePage />} />
        </Routes>
      </PageShell>
    </BrowserRouter>
  );
}
