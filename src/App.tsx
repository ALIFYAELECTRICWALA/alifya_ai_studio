import { useEffect, useState } from 'react';
import { Footer } from './components/Footer';
import { Navbar } from './components/Navbar';
import { WhatsAppFab } from './components/WhatsAppFab';
import type { PageRoute } from './data/siteData';
import { ContactPage } from './pages/ContactPage';
import { HomePage } from './pages/HomePage';
import { ProductsLearningPage } from './pages/ProductsLearningPage';
import { ServicesPage } from './pages/ServicesPage';

const ROUTE_TITLES: Record<PageRoute, string> = {
  home: 'ALIFYA ELECTRICWALA — AI Professional, AI Filmmaker & Creative Technologist',
  services: 'Services — Alifya Electricwala',
  products: 'Products & Learning — Alifya Electricwala',
  contact: 'Contact — Alifya Electricwala',
};

function parseRouteFromHash(): PageRoute {
  const hash = window.location.hash.replace(/^#\/?/, '').toLowerCase();
  if (hash === 'services' || hash === 'products' || hash === 'contact' || hash === 'home') {
    return hash;
  }
  return 'home';
}

export default function App() {
  const [currentPage, setCurrentPage] = useState<PageRoute>(() => parseRouteFromHash());

  useEffect(() => {
    const onHashChange = () => {
      setCurrentPage(parseRouteFromHash());
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  useEffect(() => {
    document.title = ROUTE_TITLES[currentPage];
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
  }, [currentPage]);

  const handleNavigate = (page: PageRoute) => {
    if (page !== currentPage) {
      window.location.hash = page === 'home' ? '' : `#/${page}`;
      setCurrentPage(page);
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-surface text-on-surface">
      <Navbar currentPage={currentPage} onNavigate={handleNavigate} />

      <div className="flex-1">
        {currentPage === 'home' && <HomePage onNavigate={handleNavigate} />}
        {currentPage === 'services' && <ServicesPage onNavigate={handleNavigate} />}
        {currentPage === 'products' && <ProductsLearningPage />}
        {currentPage === 'contact' && <ContactPage />}
      </div>

      <Footer currentPage={currentPage} onNavigate={handleNavigate} />
      <WhatsAppFab />
    </div>
  );
}
