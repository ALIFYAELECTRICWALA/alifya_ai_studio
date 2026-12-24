import { MessageCircle } from 'lucide-react';
import { WHATSAPP_LINKS } from '../data/siteData';

export function WhatsAppFab() {
  return (
    <a
      href={WHATSAPP_LINKS.consultation}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat on WhatsApp"
      className="fixed bottom-5 right-5 md:bottom-6 md:right-6 z-40 w-12 h-12 md:w-14 md:h-14 rounded-full bg-primary-container hover:bg-primary text-on-primary flex items-center justify-center ambient-shadow transition-transform duration-200 hover:scale-105 active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-container focus-visible:ring-offset-2 focus-visible:ring-offset-surface"
    >
      <MessageCircle className="w-5 h-5 md:w-6 md:h-6" aria-hidden="true" />
    </a>
  );
}
