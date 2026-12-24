import { useState } from 'react';
import {
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  Film,
  PlayCircle,
  Sparkles,
  Video,
} from 'lucide-react';
import {
  CORE_SERVICES,
  CURATED_SERVICES,
  WHATSAPP_LINKS,
  type CuratedServiceItem,
  type PageRoute,
  type ServiceCardItem,
} from '../data/siteData';
import { StudioImage } from '../components/StudioImage';

interface ServicesPageProps {
  onNavigate: (page: PageRoute) => void;
}

type FilterCategory = 'all' | ServiceCardItem['category'];

const FILTER_TABS: { id: FilterCategory; label: string }[] = [
  { id: 'all', label: 'All Capabilities' },
  { id: 'film', label: 'Filmmaking' },
  { id: 'marketing', label: 'Commercials' },
  { id: 'education', label: 'Education' },
  { id: 'development', label: 'Engineering' },
];

function CuratedIcon({ icon }: { icon: CuratedServiceItem['icon'] }) {
  switch (icon) {
    case 'videocam':
      return <Video className="w-5 h-5 text-primary-container shrink-0" aria-hidden="true" />;
    case 'movie':
      return <Film className="w-5 h-5 text-primary-container shrink-0" aria-hidden="true" />;
    case 'sparkles':
      return <Sparkles className="w-5 h-5 text-primary-container shrink-0" aria-hidden="true" />;
    case 'play':
      return <PlayCircle className="w-5 h-5 text-primary-container shrink-0" aria-hidden="true" />;
  }
}

export function ServicesPage({ onNavigate }: ServicesPageProps) {
  const [activeFilter, setActiveFilter] = useState<FilterCategory>('all');

  const filteredServices =
    activeFilter === 'all'
      ? CORE_SERVICES
      : CORE_SERVICES.filter((service) => service.category === activeFilter);

  return (
    <main className="w-full overflow-x-clip">
      {/* Editorial Services Hero */}
      <section className="w-full max-w-7xl mx-auto px-5 md:px-10 lg:px-16 pt-12 pb-12 lg:pt-16 lg:pb-16">
        <div className="max-w-3xl flex flex-col gap-5">
          <p className="text-xs font-semibold tracking-widest text-royal">
            Studio Services &amp; Direction
          </p>
          <h1 className="font-display-serif text-[clamp(2.4rem,4.8vw,3.75rem)] leading-[1.1] tracking-[-0.02em] font-medium text-on-surface">
            Creative Direction, AI Cinema &amp; Digital Engineering.
          </h1>
          <p className="text-base md:text-lg leading-relaxed text-on-surface-variant max-w-2xl">
            From museum-grade AI brand films and creator-led UGC campaigns to custom web platforms
            and practical team workshops, every engagement blends visual taste with computer
            science rigor.
          </p>
          <div className="flex flex-wrap items-center gap-4 pt-2">
            <a
              href={WHATSAPP_LINKS.consultation}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 bg-primary-container hover:bg-primary text-on-primary text-sm font-semibold tracking-wide px-6 py-3.5 rounded-lg transition-all duration-200 active:scale-[0.98]"
            >
              <span>Book Your Consultation</span>
              <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
            </a>
            <button
              type="button"
              onClick={() => onNavigate('contact')}
              className="inline-flex items-center gap-2 border border-outline-variant hover:border-primary-container text-primary text-sm font-semibold tracking-wide px-6 py-3.5 rounded-lg hover:bg-primary-container/5 cursor-pointer transition-all duration-200"
            >
              <span>Send a Project Inquiry</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>
        </div>
      </section>

      {/* Core Practice Filter & Grid */}
      <section className="w-full bg-surface-container-low border-y border-outline-variant/60 py-14 lg:py-20">
        <div className="max-w-7xl mx-auto px-5 md:px-10 lg:px-16">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
            <div className="flex flex-col gap-2">
              <p className="text-xs font-semibold tracking-widest text-primary-container">
                01. Core Capabilities
              </p>
              <h2 className="font-display-serif text-[clamp(1.85rem,3vw,2.75rem)] leading-[1.18] tracking-[-0.015em] font-medium text-on-surface">
                Built for Modern Brands &amp; Founders.
              </h2>
            </div>

            <div
              role="tablist"
              aria-label="Filter studio services"
              className="flex flex-wrap items-center gap-1 p-1 bg-surface-container rounded-lg w-fit"
            >
              {FILTER_TABS.map((tab) => {
                const isSelected = activeFilter === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    role="tab"
                    aria-selected={isSelected}
                    onClick={() => setActiveFilter(tab.id)}
                    className={`px-3.5 py-2 text-xs font-semibold rounded-md whitespace-nowrap shrink-0 cursor-pointer transition-colors duration-200 ${
                      isSelected
                        ? 'bg-surface-container-lowest text-on-surface ambient-shadow'
                        : 'text-on-surface-variant hover:text-on-surface'
                    }`}
                  >
                    {tab.label}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
            {filteredServices.map((service) => (
              <article
                key={service.id}
                className="bg-surface-container-lowest border border-outline-variant rounded-xl overflow-hidden ambient-shadow ambient-shadow-hover hover:-translate-y-0.5 hover:border-primary-container flex flex-col"
              >
                <div className="aspect-[16/9] bg-surface-container overflow-hidden">
                  <StudioImage
                    src={service.image}
                    alt={service.imageAlt}
                    fallbackTitle={service.title}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="p-6 md:p-7 flex flex-col gap-5 flex-1 justify-between">
                  <div className="flex flex-col gap-3">
                    <p className="text-xs font-medium text-on-surface-variant tabular-nums">
                      {service.index} · {service.categoryLabel}
                    </p>
                    <h3 className="font-display-serif text-2xl leading-snug font-medium text-on-surface">
                      {service.title}
                    </h3>
                    <p className="text-base leading-relaxed text-on-surface-variant">
                      {service.description}
                    </p>
                    <ul className="pt-2 space-y-2 border-t border-outline-variant/60">
                      {service.deliverables.map((item) => (
                        <li
                          key={item}
                          className="flex items-start gap-2.5 text-sm text-on-surface"
                        >
                          <CheckCircle2
                            className="w-4 h-4 text-primary-container shrink-0 mt-0.5"
                            aria-hidden="true"
                          />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <a
                    href={service.whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full inline-flex items-center justify-center gap-2 bg-primary-container hover:bg-primary text-on-primary text-sm font-semibold px-5 py-3 rounded-lg transition-all duration-200 active:scale-[0.98]"
                  >
                    <span>Inquire via WhatsApp</span>
                    <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                  </a>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Curated Creative Direction & Production */}
      <section className="w-full max-w-7xl mx-auto px-5 md:px-10 lg:px-16 py-16 lg:py-20">
        <div className="max-w-3xl mb-10 flex flex-col gap-2">
          <p className="text-xs font-semibold tracking-widest text-royal">
            02. Curated Services
          </p>
          <h2 className="font-display-serif text-[clamp(1.85rem,3vw,2.75rem)] leading-[1.18] tracking-[-0.015em] font-medium text-on-surface">
            Creative Direction &amp; Production
          </h2>
          <p className="text-base md:text-lg leading-relaxed text-on-surface-variant">
            Bespoke visual storytelling, AI-powered cinema, and strategic digital growth tailored
            for visionary brands.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
          {CURATED_SERVICES.map((service) => (
            <article
              key={service.id}
              className="bg-surface-container-lowest border border-outline-variant rounded-xl p-6 ambient-shadow ambient-shadow-hover hover:-translate-y-0.5 hover:border-primary-container flex flex-col justify-between gap-6"
            >
              <div>
                <div className="w-full aspect-[4/3] rounded-lg overflow-hidden mb-5 bg-surface-container-low">
                  <StudioImage
                    src={service.image}
                    alt={service.imageAlt}
                    fallbackTitle={service.title}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="flex items-center justify-between gap-4 mb-2">
                  <span className="text-xs font-semibold tracking-wider text-royal tabular-nums">
                    {service.index}. {service.eyebrow}
                  </span>
                  <CuratedIcon icon={service.icon} />
                </div>
                <h3 className="font-display-serif text-2xl leading-snug font-medium text-on-surface mb-2">
                  {service.title}
                </h3>
                <p className="text-sm md:text-base leading-relaxed text-on-surface-variant">
                  {service.description}
                </p>
              </div>
              <a
                href={service.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 rounded-lg bg-primary-container hover:bg-primary text-on-primary text-sm font-semibold transition-all duration-200 active:scale-[0.98]"
              >
                <span>Inquire via WhatsApp</span>
                <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
              </a>
            </article>
          ))}
        </div>
      </section>
    </main>
  );
}
