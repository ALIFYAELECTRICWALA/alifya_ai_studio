import {
  ArrowRight,
  Camera,
  Film,
  Globe,
  GraduationCap,
  Handshake,
} from 'lucide-react';
import {
  BRAND_PARTNERS,
  CONTACT_INFO,
  CORE_SERVICES,
  EXPERIENCE_ITEMS,
  WHATSAPP_LINKS,
  WHY_WORK_ITEMS,
  type ExperienceItem,
  type PageRoute,
} from '../data/siteData';
import { studioAssets } from '../lib/assets';
import { StudioImage } from '../components/StudioImage';

interface HomePageProps {
  onNavigate: (page: PageRoute) => void;
}

function ExperienceIcon({ icon }: { icon: ExperienceItem['icon'] }) {
  switch (icon) {
    case 'graduation':
      return <GraduationCap className="w-5 h-5" aria-hidden="true" />;
    case 'handshake':
      return <Handshake className="w-5 h-5" aria-hidden="true" />;
    case 'globe':
      return <Globe className="w-5 h-5" aria-hidden="true" />;
    case 'film':
      return <Film className="w-5 h-5" aria-hidden="true" />;
  }
}

export function HomePage({ onNavigate }: HomePageProps) {
  const scrollToSection = (sectionId: string) => {
    const el = document.getElementById(sectionId);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <main className="w-full overflow-x-clip">
      {/* Section 1: Hero */}
      <section
        id="home"
        className="w-full max-w-7xl mx-auto px-5 md:px-10 lg:px-16 pt-10 pb-16 lg:pt-14 lg:pb-20"
      >
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          <div className="lg:col-span-7 flex flex-col gap-6">
            <p className="text-xs font-semibold tracking-widest text-primary-container">
              Hello, I&apos;m {CONTACT_INFO.fullName}.
            </p>
            <h1 className="font-display-serif text-[clamp(2.45rem,5vw,4rem)] leading-[1.1] tracking-[-0.02em] font-medium text-on-surface">
              Turning Creative Ideas Into AI-Powered Experiences.
            </h1>
            <p className="text-base md:text-lg leading-relaxed text-on-surface-variant max-w-2xl">
              AI Professional, AI Filmmaker, and Creative Technologist crafting museum-grade
              digital narratives, brand films, and intelligent software experiences that bridge
              artistic vision with technical precision.
            </p>

            <div className="flex flex-wrap items-center gap-3 pt-1">
              <button
                type="button"
                onClick={() => scrollToSection('services')}
                className="inline-flex items-center justify-center bg-primary-container hover:bg-primary text-on-primary text-sm font-semibold tracking-wide px-6 py-3.5 rounded-lg whitespace-nowrap shrink-0 cursor-pointer transition-all duration-200 active:scale-[0.98]"
              >
                Explore My Services
              </button>
              <button
                type="button"
                onClick={() => onNavigate('products')}
                className="inline-flex items-center justify-center border border-outline-variant hover:border-primary-container text-primary text-sm font-semibold tracking-wide px-6 py-3.5 rounded-lg hover:bg-primary-container/5 whitespace-nowrap shrink-0 cursor-pointer transition-all duration-200"
              >
                Learn AI With Me
              </button>
              <button
                type="button"
                onClick={() => scrollToSection('brands')}
                className="inline-flex items-center justify-center border border-outline-variant hover:border-primary-container text-primary text-sm font-semibold tracking-wide px-6 py-3.5 rounded-lg hover:bg-primary-container/5 whitespace-nowrap shrink-0 cursor-pointer transition-all duration-200"
              >
                View My Work
              </button>
            </div>

            <div className="flex flex-wrap items-center gap-5 pt-1">
              <a
                href={CONTACT_INFO.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 bg-royal hover:bg-royal-dark text-royal-surface text-sm font-semibold tracking-wide px-5 py-3 rounded-lg whitespace-nowrap shrink-0 transition-all duration-200 active:scale-[0.98]"
              >
                <Camera className="w-4 h-4" aria-hidden="true" />
                <span>Explore My Instagram</span>
              </a>
              <a
                href={WHATSAPP_LINKS.consultation}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-primary-container hover:text-primary underline underline-offset-4 whitespace-nowrap shrink-0 transition-colors"
              >
                <span>Book Your Consultation</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </a>
            </div>

            <div className="pt-1 text-xs font-medium text-on-surface-variant flex flex-wrap items-center gap-2">
              <a
                href={CONTACT_INFO.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 hover:text-primary-container transition-colors"
              >
                <Camera className="w-3.5 h-3.5 text-primary-container" aria-hidden="true" />
                <span>{CONTACT_INFO.instagramHandle}</span>
              </a>
              <span aria-hidden="true">·</span>
              <span>{CONTACT_INFO.location}</span>
            </div>
          </div>

          <div className="lg:col-span-5 flex justify-center lg:justify-end">
            <figure className="relative w-full max-w-[340px] p-3 bg-surface-container-lowest rounded-xl border border-outline-variant ambient-shadow">
              <div
                aria-hidden="true"
                className="absolute -top-2.5 -right-2.5 w-14 h-14 border-t-2 border-r-2 border-primary-container rounded-tr-xl pointer-events-none"
              />
              <div
                aria-hidden="true"
                className="absolute -bottom-2.5 -left-2.5 w-14 h-14 border-b-2 border-l-2 border-primary-container rounded-bl-xl pointer-events-none"
              />
              <div className="overflow-hidden rounded-lg aspect-[3/4] bg-white">
                <StudioImage
                  src={studioAssets.heroPortrait}
                  alt="Portrait of Alifya Electricwala, AI Filmmaker"
                  fallbackTitle="Alifya Electricwala"
                  fetchPriority="high"
                  className="w-full h-full object-cover object-top"
                />
              </div>
              <figcaption className="pt-3.5 pb-1 text-center">
                <p className="font-display-serif text-lg font-medium text-on-surface leading-snug">
                  Alifya Electricwala
                </p>
              </figcaption>
            </figure>
          </div>
        </div>
      </section>

      {/* Section 2: About Me */}
      <section id="about" className="w-full bg-surface-container-low py-16 lg:py-20">
        <div className="max-w-7xl mx-auto px-5 md:px-10 lg:px-16">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            <div className="lg:col-span-5 order-2 lg:order-1 flex justify-center lg:justify-start">
              <figure className="w-full max-w-[340px] p-3 bg-surface-container-lowest rounded-xl border border-outline-variant ambient-shadow">
                <div className="overflow-hidden rounded-lg aspect-[3/4] bg-white">
                  <StudioImage
                    src={studioAssets.aboutPortrait}
                    alt="Portrait of Alifya Electricwala, AI Filmmaker"
                    fallbackTitle="Alifya Electricwala"
                    className="w-full h-full object-cover object-top"
                  />
                </div>
                <figcaption className="pt-3.5 pb-1 text-center">
                  <p className="font-display-serif text-lg font-medium text-on-surface leading-snug">
                    Alifya Electricwala
                  </p>
                </figcaption>
              </figure>
            </div>

            <div className="lg:col-span-7 order-1 lg:order-2 flex flex-col gap-5">
              <p className="text-xs font-semibold tracking-widest text-primary-container">
                About Me
              </p>
              <h2 className="font-display-serif text-[clamp(2rem,3.6vw,3rem)] leading-[1.16] tracking-[-0.015em] font-medium text-on-surface">
                Creativity Meets Technology. That&apos;s My World.
              </h2>
              <p className="text-base md:text-lg leading-relaxed text-on-surface-variant max-w-2xl">
                As a B.Sc. Computer Science graduate, I built my foundation in logic, systems, and
                software engineering before expanding into the expressive frontiers of AI filmmaking
                and digital storytelling.
              </p>
              <p className="text-base leading-relaxed text-on-surface-variant max-w-2xl">
                Over the years, I have partnered with international clients across game design and
                app development, while collaborating with 150+ sponsored brands to craft
                high-impact visual campaigns. Today, I bring together technical rigor and editorial
                sensibility to help brands, creators, and learners thrive in an AI-powered world.
              </p>
              <div className="pt-2">
                <a
                  href={WHATSAPP_LINKS.connect}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 bg-primary-container hover:bg-primary text-on-primary text-sm font-semibold tracking-wide px-6 py-3.5 rounded-lg transition-all duration-200 active:scale-[0.98]"
                >
                  <span>Let&apos;s Connect</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Section 3: Professional Experience */}
      <section
        id="experience"
        className="w-full max-w-7xl mx-auto px-5 md:px-10 lg:px-16 py-16 lg:py-20"
      >
        <div className="flex flex-col gap-2 mb-10">
          <p className="text-xs font-semibold tracking-widest text-primary-container">
            Credentials &amp; Milestones
          </p>
          <h2 className="font-display-serif text-[clamp(2rem,3.4vw,3rem)] leading-[1.16] tracking-[-0.015em] font-medium text-on-surface">
            Professional Experience
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {EXPERIENCE_ITEMS.map((item) => (
            <article
              key={item.id}
              className="bg-surface-container-lowest border border-outline-variant rounded-xl p-6 ambient-shadow ambient-shadow-hover hover:-translate-y-0.5 hover:border-primary-container flex flex-col gap-4"
            >
              <div className="w-11 h-11 rounded-lg bg-primary-fixed text-on-primary-fixed flex items-center justify-center shrink-0">
                <ExperienceIcon icon={item.icon} />
              </div>
              <h3 className="font-display-serif text-xl md:text-2xl leading-snug font-medium text-on-surface tabular-nums">
                {item.title}
              </h3>
              <p className="text-sm leading-relaxed text-on-surface-variant">{item.subtitle}</p>
            </article>
          ))}
        </div>
      </section>

      {/* Section 4: Brand Collaborations */}
      <section id="brands" className="w-full bg-surface-container-low py-16 lg:py-20">
        <div className="max-w-7xl mx-auto px-5 md:px-10 lg:px-16">
          <div className="max-w-3xl mb-10 flex flex-col gap-2">
            <p className="text-xs font-semibold tracking-widest text-primary-container">
              Selected Partnerships
            </p>
            <h2 className="font-display-serif text-[clamp(2rem,3.4vw,3rem)] leading-[1.16] tracking-[-0.015em] font-medium text-on-surface">
              Brands I&apos;ve Collaborated With.
            </h2>
            <p className="text-base md:text-lg text-on-surface-variant tabular-nums">
              150+ Brand Collaborations. Countless Creative Stories.
            </p>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4 mb-10">
            {BRAND_PARTNERS.map((brand) => {
              const isMore = brand === 'And Many More';
              return (
                <div
                  key={brand}
                  className={`bg-surface-container-lowest border border-outline-variant rounded-xl px-5 py-5 flex items-center justify-center text-center text-base font-semibold ${
                    isMore
                      ? 'text-primary-container col-span-2 sm:col-span-1'
                      : 'text-on-surface'
                  }`}
                >
                  {brand}
                </div>
              );
            })}
          </div>

          <div className="flex flex-wrap items-center gap-6">
            <a
              href={CONTACT_INFO.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center bg-primary-container hover:bg-primary text-on-primary text-sm font-semibold tracking-wide px-6 py-3.5 rounded-lg transition-all duration-200 active:scale-[0.98]"
            >
              Explore More Brand Collaborations
            </a>
            <a
              href={CONTACT_INFO.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-sm font-semibold text-primary-container hover:text-primary transition-colors"
            >
              <Camera className="w-4 h-4" aria-hidden="true" />
              <span>{CONTACT_INFO.instagramHandle}</span>
            </a>
          </div>
        </div>
      </section>

      {/* Section 5: What I Do */}
      <section
        id="services"
        className="w-full max-w-7xl mx-auto px-5 md:px-10 lg:px-16 py-16 lg:py-20"
      >
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
          <div className="flex flex-col gap-2">
            <p className="text-xs font-semibold tracking-widest text-primary-container">
              What I Do
            </p>
            <h2 className="font-display-serif text-[clamp(2rem,3.4vw,3rem)] leading-[1.16] tracking-[-0.015em] font-medium text-on-surface">
              Turning Ideas Into Digital Reality.
            </h2>
          </div>
          <button
            type="button"
            onClick={() => onNavigate('services')}
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-primary-container hover:text-primary cursor-pointer whitespace-nowrap shrink-0 transition-colors"
          >
            <span>View All Services</span>
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
          {CORE_SERVICES.map((service) => (
            <article
              key={service.id}
              className="bg-surface-container-lowest border border-outline-variant rounded-xl overflow-hidden ambient-shadow ambient-shadow-hover hover:-translate-y-0.5 hover:border-primary-container flex flex-col"
            >
              <div className="aspect-[16/9] bg-surface-container overflow-hidden">
                <StudioImage
                  src={service.image}
                  alt={service.imageAlt}
                  fallbackTitle={service.title}
                  className="w-full h-full object-cover transition-transform duration-300 hover:scale-[1.02]"
                />
              </div>
              <div className="p-6 flex flex-col gap-4 flex-1 justify-between">
                <div>
                  <p className="text-xs font-medium text-on-surface-variant mb-2 tabular-nums">
                    {service.index} · {service.categoryLabel}
                  </p>
                  <h3 className="font-display-serif text-2xl leading-snug font-medium text-on-surface mb-2">
                    {service.title}
                  </h3>
                  <p className="text-base leading-relaxed text-on-surface-variant">
                    {service.description}
                  </p>
                </div>
                <div className="pt-1 flex items-center justify-between gap-4">
                  <a
                    href={service.whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 text-sm font-semibold text-primary-container hover:text-primary transition-colors"
                  >
                    <span>{service.ctaLabel}</span>
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </a>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Section 6: Why Work With Me? */}
      <section className="w-full bg-surface-container-low py-16 lg:py-20">
        <div className="max-w-7xl mx-auto px-5 md:px-10 lg:px-16">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
            <div className="lg:col-span-5 flex flex-col gap-4">
              <p className="text-xs font-semibold tracking-widest text-primary-container">
                Why Work With Me?
              </p>
              <h2 className="font-display-serif text-[clamp(2rem,3.4vw,3rem)] leading-[1.16] tracking-[-0.015em] font-medium text-on-surface">
                More Than Creativity. A Complete Digital Perspective.
              </h2>
              <blockquote className="mt-4 pt-5 border-t border-outline-variant font-display-serif text-xl md:text-2xl leading-snug italic text-on-surface-variant">
                &ldquo;Where computer science discipline meets cinematic storytelling.&rdquo;
              </blockquote>
            </div>

            <div className="lg:col-span-7 bg-surface-container-lowest border border-outline-variant rounded-xl p-6 md:p-8 ambient-shadow">
              <ul className="divide-y divide-outline-variant/80">
                {WHY_WORK_ITEMS.map((item) => (
                  <li key={item.number} className="py-4 first:pt-0 last:pb-0 flex items-start gap-4">
                    <span className="text-xs font-semibold text-primary-container pt-1 tabular-nums shrink-0">
                      {item.number}
                    </span>
                    <span className="text-base leading-relaxed text-on-surface">{item.text}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Section 7: Book Your Consultation */}
      <section
        id="contact-cta"
        className="w-full max-w-7xl mx-auto px-5 md:px-10 lg:px-16 py-16 lg:py-20"
      >
        <div className="bg-surface-container-lowest border border-outline-variant rounded-xl p-8 md:p-14 ambient-shadow text-center flex flex-col items-center gap-5">
          <p className="text-xs font-semibold tracking-widest text-primary-container">
            Start a Conversation
          </p>
          <h2 className="font-display-serif text-[clamp(2rem,3.5vw,3rem)] leading-[1.15] tracking-[-0.015em] font-medium text-on-surface max-w-2xl">
            Have an Idea? Let&apos;s Bring It to Life.
          </h2>
          <p className="text-base md:text-lg leading-relaxed text-on-surface-variant max-w-xl">
            Whether you need an AI brand film, UGC campaign, custom digital product, or 1-on-1 AI
            training, let&apos;s discuss how we can build it together.
          </p>
          <div className="pt-2 flex flex-wrap items-center justify-center gap-4">
            <a
              href={WHATSAPP_LINKS.consultation}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 bg-primary-container hover:bg-primary text-on-primary text-sm font-semibold tracking-wide px-8 py-4 rounded-lg transition-all duration-200 active:scale-[0.98]"
            >
              <span>Book Your Consultation</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </a>
            <button
              type="button"
              onClick={() => onNavigate('contact')}
              className="inline-flex items-center gap-2 border border-outline-variant hover:border-primary-container text-primary text-sm font-semibold tracking-wide px-7 py-4 rounded-lg hover:bg-primary-container/5 cursor-pointer transition-all duration-200"
            >
              <span>Submit a Project Brief</span>
            </button>
          </div>
        </div>
      </section>
    </main>
  );
}
