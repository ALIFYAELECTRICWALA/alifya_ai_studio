import { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { CONTACT_INFO, WHATSAPP_LINKS, type PageRoute } from '../data/siteData';
import { studioAssets } from '../lib/assets';
import { StudioImage } from './StudioImage';

interface NavbarProps {
  currentPage: PageRoute;
  onNavigate: (page: PageRoute) => void;
}

const NAV_ITEMS: { id: PageRoute; label: string }[] = [
  { id: 'home', label: 'Home' },
  { id: 'services', label: 'Services' },
  { id: 'products', label: 'Products & Learning' },
  { id: 'contact', label: 'Contact' },
];

export function Navbar({ currentPage, onNavigate }: NavbarProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleSelect = (page: PageRoute) => {
    setMobileMenuOpen(false);
    onNavigate(page);
  };

  return (
    <header className="sticky top-0 z-50 w-full bg-surface/95 backdrop-blur-md border-b border-outline-variant/40">
      <div className="max-w-7xl mx-auto px-5 md:px-10 lg:px-16 py-3.5 flex items-center justify-between gap-8">
        {/* Zone 1: Brand Mark */}
        <button
          type="button"
          onClick={() => handleSelect('home')}
          className="inline-flex items-center gap-3 text-left whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-container rounded-md"
        >
          <StudioImage
            src={studioAssets.logo}
            alt="Alifya AI Studio logo"
            fallbackTitle="A"
            className="w-8 h-8 rounded-md object-cover shrink-0"
          />
          <span className="text-base md:text-lg font-bold tracking-wider text-on-surface whitespace-nowrap shrink-0">
            {CONTACT_INFO.studioName}
          </span>
        </button>

        {/* Zone 2: Primary Navigation Links */}
        <nav
          aria-label="Primary Navigation"
          className="hidden md:flex items-center gap-7 lg:gap-8"
        >
          {NAV_ITEMS.map((item) => {
            const isActive = currentPage === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleSelect(item.id)}
                aria-current={isActive ? 'page' : undefined}
                className={`text-sm font-semibold tracking-wide whitespace-nowrap shrink-0 py-1 cursor-pointer transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-container rounded-sm ${
                  isActive
                    ? 'text-primary border-b-2 border-primary-container'
                    : 'text-on-surface-variant hover:text-primary-container border-b-2 border-transparent'
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </nav>

        {/* Zone 3: Single Primary Action */}
        <div className="flex items-center gap-3 shrink-0">
          <a
            href={WHATSAPP_LINKS.consultation}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden md:inline-flex items-center justify-center bg-primary-container hover:bg-primary text-on-primary text-xs lg:text-sm font-semibold tracking-wide px-5 py-2.5 rounded-lg whitespace-nowrap shrink-0 transition-all duration-200 active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-container focus-visible:ring-offset-2 focus-visible:ring-offset-surface"
          >
            Book Your Consultation
          </a>

          <button
            type="button"
            aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileMenuOpen}
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            className="md:hidden inline-flex items-center justify-center w-11 h-11 rounded-lg text-on-surface hover:bg-surface-container transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-container"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileMenuOpen && (
        <nav
          aria-label="Mobile Navigation"
          className="md:hidden bg-surface border-t border-outline-variant/60 px-5 py-4 flex flex-col gap-1"
        >
          {NAV_ITEMS.map((item) => {
            const isActive = currentPage === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleSelect(item.id)}
                aria-current={isActive ? 'page' : undefined}
                className={`text-left text-sm font-semibold py-3 px-2 rounded-md transition-colors ${
                  isActive
                    ? 'text-primary bg-surface-container-low'
                    : 'text-on-surface-variant hover:text-primary-container hover:bg-surface-container-low/60'
                }`}
              >
                {item.label}
              </button>
            );
          })}
          <a
            href={WHATSAPP_LINKS.consultation}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => setMobileMenuOpen(false)}
            className="mt-2 inline-flex items-center justify-center bg-primary-container hover:bg-primary text-on-primary text-sm font-semibold px-5 py-3 rounded-lg transition-colors"
          >
            Book Your Consultation
          </a>
        </nav>
      )}
    </header>
  );
}
