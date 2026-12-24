import { CONTACT_INFO, WHATSAPP_LINKS, type PageRoute } from '../data/siteData';

interface FooterProps {
  currentPage: PageRoute;
  onNavigate: (page: PageRoute) => void;
}

const FOOTER_LINKS: { id: PageRoute; label: string }[] = [
  { id: 'home', label: 'Home' },
  { id: 'services', label: 'Services' },
  { id: 'products', label: 'Products & Learning' },
  { id: 'contact', label: 'Contact' },
];

export function Footer({ currentPage, onNavigate }: FooterProps) {
  return (
    <footer className="w-full bg-surface-container-low border-t border-outline-variant/60">
      <div className="max-w-7xl mx-auto px-5 md:px-10 lg:px-16 py-12">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 pb-10 border-b border-outline-variant/60">
          <div className="md:col-span-5 flex flex-col gap-2">
            <button
              type="button"
              onClick={() => onNavigate('home')}
              className="text-left text-lg font-bold tracking-wider text-on-surface w-fit cursor-pointer hover:text-primary-container transition-colors"
            >
              {CONTACT_INFO.fullName.toUpperCase()}
            </button>
            <p className="text-xs font-semibold tracking-wider text-primary-container max-w-sm">
              {CONTACT_INFO.tagline}
            </p>
          </div>

          <div className="md:col-span-3 flex flex-col gap-2.5">
            <p className="text-xs font-semibold tracking-wider text-on-surface mb-1">
              Quick Links
            </p>
            {FOOTER_LINKS.map((link) => (
              <button
                key={link.id}
                type="button"
                onClick={() => onNavigate(link.id)}
                className={`text-left text-sm font-medium w-fit cursor-pointer transition-colors duration-200 ${
                  currentPage === link.id
                    ? 'text-primary font-semibold'
                    : 'text-on-surface-variant hover:text-primary-container'
                }`}
              >
                {link.label}
              </button>
            ))}
          </div>

          <div className="md:col-span-4 flex flex-col gap-2">
            <p className="text-xs font-semibold tracking-wider text-on-surface mb-1">
              Connect
            </p>
            <p className="text-sm text-on-surface-variant">{CONTACT_INFO.location}</p>
            <a
              href={CONTACT_INFO.phoneHref}
              className="text-sm text-on-surface-variant hover:text-primary-container transition-colors w-fit tabular-nums"
            >
              {CONTACT_INFO.phoneDisplay}
            </a>
            <a
              href={CONTACT_INFO.emailHref}
              className="text-sm text-on-surface-variant hover:text-primary-container transition-colors w-fit break-all"
            >
              {CONTACT_INFO.email}
            </a>
            <a
              href={CONTACT_INFO.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="text-sm text-on-surface-variant hover:text-primary-container transition-colors w-fit"
            >
              {CONTACT_INFO.instagramHandle}
            </a>
            <div className="pt-2">
              <a
                href={WHATSAPP_LINKS.consultation}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center bg-primary-container hover:bg-primary text-on-primary text-sm font-semibold px-5 py-2.5 rounded-lg transition-all duration-200 active:scale-[0.98]"
              >
                Book Your Consultation
              </a>
            </div>
          </div>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-2">
          <p className="text-sm text-on-surface-variant">
            © 2026 {CONTACT_INFO.fullName}. All Rights Reserved.
          </p>
          <p className="text-xs text-on-surface-variant">
            {CONTACT_INFO.location} · {CONTACT_INFO.instagramHandle}
          </p>
        </div>
      </div>
    </footer>
  );
}
