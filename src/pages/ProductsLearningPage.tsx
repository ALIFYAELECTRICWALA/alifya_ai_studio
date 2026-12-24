import { useState } from 'react';
import {
  ArrowDown,
  ArrowUpRight,
  BadgeCheck,
  CheckCircle2,
  Clapperboard,
  Code2,
  FolderKanban,
  Globe,
  Layout,
  Lightbulb,
  Megaphone,
  MessageCircle,
  PlaySquare,
  Smartphone,
  Sparkles,
  Terminal,
  Video,
  Workflow,
} from 'lucide-react';
import {
  CONTACT_INFO,
  CREATOR_PROGRAM_MODULES,
  DEV_CAPABILITIES,
  MASTERCLASS_TOPICS,
  WHATSAPP_LINKS,
  WORKSHOP_OUTCOMES,
  type CreatorModule,
  type DevCapability,
} from '../data/siteData';
import { studioAssets } from '../lib/assets';
import { StudioImage } from '../components/StudioImage';

function DevIcon({ icon }: { icon: DevCapability['icon'] }) {
  switch (icon) {
    case 'globe':
      return <Globe className="w-5 h-5 text-primary-container mb-3" aria-hidden="true" />;
    case 'smartphone':
      return <Smartphone className="w-5 h-5 text-primary-container mb-3" aria-hidden="true" />;
    case 'layout':
      return <Layout className="w-5 h-5 text-primary-container mb-3" aria-hidden="true" />;
    case 'id':
      return <BadgeCheck className="w-5 h-5 text-primary-container mb-3" aria-hidden="true" />;
    case 'code':
      return <Code2 className="w-5 h-5 text-primary-container mb-3" aria-hidden="true" />;
    case 'terminal':
      return <Terminal className="w-5 h-5 text-primary-container mb-3" aria-hidden="true" />;
  }
}

function ModuleIcon({ icon }: { icon: CreatorModule['icon'] }) {
  switch (icon) {
    case 'play':
      return <PlaySquare className="w-5 h-5 text-primary-container shrink-0" aria-hidden="true" />;
    case 'lightbulb':
      return <Lightbulb className="w-5 h-5 text-primary-container shrink-0" aria-hidden="true" />;
    case 'megaphone':
      return <Megaphone className="w-5 h-5 text-primary-container shrink-0" aria-hidden="true" />;
    case 'clapper':
      return <Clapperboard className="w-5 h-5 text-primary-container shrink-0" aria-hidden="true" />;
    case 'video':
      return <Video className="w-5 h-5 text-primary-container shrink-0" aria-hidden="true" />;
    case 'folder':
      return <FolderKanban className="w-5 h-5 text-primary-container shrink-0" aria-hidden="true" />;
    case 'workflow':
      return <Workflow className="w-5 h-5 text-primary-container shrink-0" aria-hidden="true" />;
  }
}

export function ProductsLearningPage() {
  const [selectedTopicIndex, setSelectedTopicIndex] = useState(0);
  const selectedTopic = MASTERCLASS_TOPICS[selectedTopicIndex];

  const scrollToMasterclass = () => {
    const el = document.getElementById('ai-masterclass');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <main className="w-full overflow-x-clip">
      {/* Hero Section */}
      <section className="w-full max-w-7xl mx-auto px-5 md:px-10 lg:px-16 pt-12 pb-16 lg:pt-16 lg:pb-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          <div className="lg:col-span-7 flex flex-col gap-5">
            <p className="inline-flex items-center gap-2 text-xs font-semibold tracking-widest text-primary">
              <Sparkles className="w-4 h-4 text-primary-container" aria-hidden="true" />
              <span>AI Learning &amp; Digital Solutions</span>
            </p>
            <h1 className="font-display-serif text-[clamp(2.5rem,5vw,4rem)] leading-[1.1] tracking-[-0.02em] font-medium text-on-surface">
              Explore. Learn. Create. Build.
            </h1>
            <p className="text-base md:text-lg leading-relaxed text-on-surface-variant max-w-2xl">
              Discover practical AI learning experiences, creative workshops and digital
              development opportunities.
            </p>
            <div className="flex flex-wrap items-center gap-4 pt-2">
              <button
                type="button"
                onClick={scrollToMasterclass}
                className="inline-flex items-center gap-2 bg-primary-container hover:bg-primary text-on-primary text-sm font-semibold tracking-wide px-6 py-3.5 rounded-lg cursor-pointer transition-all duration-200 active:scale-[0.98]"
              >
                <span>Explore Programs</span>
                <ArrowDown className="w-4 h-4" aria-hidden="true" />
              </button>
              <a
                href={WHATSAPP_LINKS.consultation}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 border border-outline-variant hover:border-primary-container text-primary text-sm font-semibold tracking-wide px-6 py-3.5 rounded-lg hover:bg-primary-container/5 transition-all duration-200"
              >
                <span>Enquire via WhatsApp</span>
                <MessageCircle className="w-4 h-4" aria-hidden="true" />
              </a>
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="relative rounded-xl overflow-hidden border border-outline-variant/80 bg-surface-container-lowest ambient-shadow p-2.5">
              <div className="aspect-[4/3] rounded-lg overflow-hidden bg-surface-container">
                <StudioImage
                  src={studioAssets.aiEducation}
                  alt="Sunlit creative learning studio with sketchbook, olive branch, and laptop"
                  fallbackTitle="AI Learning Studio"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Section 1: AI Masterclass */}
      <section
        id="ai-masterclass"
        className="w-full bg-surface-container-low/70 border-y border-outline-variant/50 py-16 lg:py-20"
      >
        <div className="max-w-7xl mx-auto px-5 md:px-10 lg:px-16">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
            <div className="lg:col-span-5 flex flex-col gap-4">
              <p className="text-xs font-semibold tracking-widest text-primary-container tabular-nums">
                01. AI Masterclass
              </p>
              <h2 className="font-display-serif text-[clamp(2rem,3.4vw,3rem)] leading-[1.16] tracking-[-0.015em] font-medium text-on-surface">
                Master the Art of AI Creation.
              </h2>
              <p className="text-base leading-relaxed text-on-surface-variant">
                A comprehensive, hands-on learning experience designed to equip creators,
                filmmakers, and brand storytellers with modern generative AI workflows.
              </p>
              <div className="pt-3">
                <a
                  href={WHATSAPP_LINKS.aiEducation}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 bg-primary-container hover:bg-primary text-on-primary text-sm font-semibold tracking-wide px-6 py-3.5 rounded-lg transition-all duration-200 active:scale-[0.98]"
                >
                  <span>Enquire About AI Training</span>
                  <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                </a>
              </div>
            </div>

            <div className="lg:col-span-7">
              <div className="bg-surface-container-lowest border border-outline-variant/80 rounded-xl p-6 md:p-8 ambient-shadow">
                <h3 className="text-lg font-semibold text-on-surface mb-5 flex items-center gap-2.5">
                  <Clapperboard className="w-5 h-5 text-primary-container" aria-hidden="true" />
                  <span>Core Curriculum &amp; Topics</span>
                </h3>

                <div
                  role="tablist"
                  aria-label="Masterclass curriculum topics"
                  className="grid grid-cols-1 sm:grid-cols-2 gap-2.5"
                >
                  {MASTERCLASS_TOPICS.map((topic, index) => {
                    const isSelected = index === selectedTopicIndex;
                    return (
                      <button
                        key={topic.label}
                        type="button"
                        role="tab"
                        aria-selected={isSelected}
                        onClick={() => setSelectedTopicIndex(index)}
                        className={`text-left px-4 py-2.5 rounded-lg text-sm font-medium border cursor-pointer transition-colors duration-200 flex items-center gap-3 ${
                          isSelected
                            ? 'bg-primary-fixed/50 border-primary-container text-on-primary-fixed font-semibold'
                            : 'bg-surface border-outline-variant/80 text-on-surface-variant hover:border-primary-container/70 hover:text-on-surface'
                        }`}
                      >
                        <span className="text-xs font-semibold text-primary-container tabular-nums">
                          {String(index + 1).padStart(2, '0')}
                        </span>
                        <span className="truncate">{topic.label}</span>
                      </button>
                    );
                  })}
                </div>

                <div className="mt-6 pt-5 border-t border-outline-variant/60">
                  <p className="text-xs font-semibold text-primary-container mb-1 capitalize">
                    Module {String(selectedTopicIndex + 1).padStart(2, '0')} · {selectedTopic.label}
                  </p>
                  <p className="text-sm md:text-base leading-relaxed text-on-surface-variant">
                    {selectedTopic.detail}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Section 2: AI Content Creation Workshop */}
      <section
        id="ai-workshop"
        className="w-full max-w-7xl mx-auto px-5 md:px-10 lg:px-16 py-16 lg:py-20"
      >
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          <div className="lg:col-span-6 order-2 lg:order-1">
            <div className="bg-surface-container-lowest border border-outline-variant/80 rounded-xl p-5 md:p-6 ambient-shadow ambient-shadow-hover">
              <div className="aspect-video rounded-lg overflow-hidden mb-5 border border-outline-variant/50 bg-surface-container">
                <StudioImage
                  src={studioAssets.creativeRdStudio}
                  alt="Creative technologist reviewing luminous generative visuals at a studio monitor"
                  fallbackTitle="AI Content Creation Workshop"
                  className="w-full h-full object-cover"
                />
              </div>
              <ul className="divide-y divide-outline-variant/60">
                {WORKSHOP_OUTCOMES.map((outcome) => (
                  <li
                    key={outcome}
                    className="py-3 first:pt-1 last:pb-1 flex items-center gap-3 text-sm md:text-base text-on-surface"
                  >
                    <CheckCircle2
                      className="w-5 h-5 text-primary-container shrink-0"
                      aria-hidden="true"
                    />
                    <span>{outcome}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="lg:col-span-6 order-1 lg:order-2 flex flex-col gap-4 lg:pl-6">
            <p className="text-xs font-semibold tracking-widest text-primary-container tabular-nums">
              02. AI Content Creation Workshop
            </p>
            <h2 className="font-display-serif text-[clamp(2rem,3.4vw,3rem)] leading-[1.16] tracking-[-0.015em] font-medium text-on-surface">
              From Ideas to Incredible Content.
            </h2>
            <p className="text-base leading-relaxed text-on-surface-variant">
              Transform raw concepts into polished, high-impact visual campaigns. Learn practical
              techniques to produce studio-grade advertisements, reels, and brand narratives using
              AI.
            </p>
            <div className="pt-3">
              <a
                href={WHATSAPP_LINKS.workshop}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 bg-primary-container hover:bg-primary text-on-primary text-sm font-semibold tracking-wide px-6 py-3.5 rounded-lg transition-all duration-200 active:scale-[0.98]"
              >
                <span>Join the Workshop</span>
                <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Section 3: Website & App Development */}
      <section
        id="digital-development"
        className="w-full bg-surface-container-low/70 border-y border-outline-variant/50 py-16 lg:py-20"
      >
        <div className="max-w-7xl mx-auto px-5 md:px-10 lg:px-16">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end mb-10">
            <div className="lg:col-span-7 flex flex-col gap-3">
              <p className="text-xs font-semibold tracking-widest text-primary-container tabular-nums">
                03. Website &amp; App Development
              </p>
              <h2 className="font-display-serif text-[clamp(2rem,3.4vw,3rem)] leading-[1.16] tracking-[-0.015em] font-medium text-on-surface">
                Build Your Digital Ideas.
              </h2>
              <p className="text-base leading-relaxed text-on-surface-variant max-w-2xl">
                From personal portfolios to full-scale digital products, bring your vision to life
                with thoughtful design, clean architecture, and AI-assisted development.
              </p>
            </div>
            <div className="lg:col-span-5">
              <div className="rounded-xl overflow-hidden border border-outline-variant/80 bg-surface-container-lowest p-2 ambient-shadow">
                <div className="aspect-[16/9] rounded-lg overflow-hidden bg-surface-container">
                  <StudioImage
                    src={studioAssets.appDevWorkspace}
                    alt="Ultra-wide monitor and tablet displaying UI/UX wireframes and application code"
                    fallbackTitle="App Development Environment"
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-10">
            {DEV_CAPABILITIES.map((item) => (
              <div
                key={item.id}
                className="bg-surface-container-lowest border border-outline-variant/80 rounded-xl p-6 ambient-shadow ambient-shadow-hover hover:-translate-y-0.5 hover:border-primary-container"
              >
                <DevIcon icon={item.icon} />
                <h3 className="text-lg font-semibold text-on-surface mb-1.5">{item.title}</h3>
                <p className="text-sm leading-relaxed text-on-surface-variant">
                  {item.description}
                </p>
              </div>
            ))}
          </div>

          <div>
            <a
              href={WHATSAPP_LINKS.webAppDev}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 bg-primary-container hover:bg-primary text-on-primary text-sm font-semibold tracking-wide px-6 py-3.5 rounded-lg transition-all duration-200 active:scale-[0.98]"
            >
              <span>Start My Project</span>
              <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
            </a>
          </div>
        </div>
      </section>

      {/* Section 4: AI Creator Program */}
      <section
        id="ai-creator-program"
        className="w-full max-w-7xl mx-auto px-5 md:px-10 lg:px-16 py-16 lg:py-20"
      >
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          <div className="lg:col-span-5 flex flex-col gap-4">
            <p className="text-xs font-semibold tracking-widest text-primary-container tabular-nums">
              04. AI Creator Program
            </p>
            <h2 className="font-display-serif text-[clamp(2rem,3.4vw,3rem)] leading-[1.16] tracking-[-0.015em] font-medium text-on-surface">
              Learn. Experiment. Become an AI Creator.
            </h2>
            <p className="text-base leading-relaxed text-on-surface-variant">
              A structured, project-driven mentorship experience focused on real-world
              experimentation, portfolio building, and mastering end-to-end AI creative workflows.
            </p>
            <div className="pt-3">
              <a
                href={WHATSAPP_LINKS.creatorProgram}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 bg-primary-container hover:bg-primary text-on-primary text-sm font-semibold tracking-wide px-6 py-3.5 rounded-lg transition-all duration-200 active:scale-[0.98]"
              >
                <span>Enquire Now</span>
                <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
              </a>
            </div>
          </div>

          <div className="lg:col-span-7">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {CREATOR_PROGRAM_MODULES.map((mod) => (
                <div
                  key={mod.title}
                  className={`bg-surface-container-lowest border border-outline-variant/80 rounded-xl p-5 ambient-shadow flex items-center gap-3.5 ${
                    mod.wide ? 'sm:col-span-2' : ''
                  }`}
                >
                  <ModuleIcon icon={mod.icon} />
                  <span className="text-base font-medium text-on-surface">{mod.title}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Section 5: Personalized Learning */}
      <section
        id="personalized-learning"
        className="w-full bg-surface-container-low/70 border-y border-outline-variant/50 py-16 lg:py-20"
      >
        <div className="max-w-7xl mx-auto px-5 md:px-10 lg:px-16">
          <div className="bg-surface-container-lowest border border-outline-variant/80 rounded-xl p-8 md:p-12 ambient-shadow">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              <div className="lg:col-span-8 flex flex-col gap-4">
                <p className="text-xs font-semibold tracking-widest text-primary-container tabular-nums">
                  05. Personalized Learning
                </p>
                <h2 className="font-display-serif text-[clamp(1.9rem,3.2vw,2.75rem)] leading-[1.18] tracking-[-0.015em] font-medium text-on-surface">
                  Your Ideas. Your Goals. Your Learning Journey.
                </h2>
                <blockquote className="pt-4 border-t border-outline-variant/70 font-display-serif text-xl md:text-2xl leading-snug italic text-on-surface-variant">
                  &ldquo;Every creator and technologist has a distinct voice. We tailor the learning
                  path to your pace, your creative ambitions, and your real-world projects.&rdquo;
                </blockquote>
              </div>
              <div className="lg:col-span-4 flex lg:justify-end">
                <a
                  href={WHATSAPP_LINKS.personalizedLearning}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 bg-primary-container hover:bg-primary text-on-primary text-sm font-semibold tracking-wide px-6 py-4 rounded-lg transition-all duration-200 active:scale-[0.98] w-full lg:w-auto"
                >
                  <span>Discuss Your Learning Goals</span>
                  <ArrowUpRight className="w-4 h-4 shrink-0" aria-hidden="true" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Section 6: Final Consultation CTA */}
      <section
        id="consultation-cta"
        className="w-full max-w-7xl mx-auto px-5 md:px-10 lg:px-16 py-16 lg:py-20"
      >
        <div className="text-center max-w-3xl mx-auto flex flex-col items-center gap-5">
          <p className="text-xs font-semibold tracking-widest text-primary-container tabular-nums">
            06. Next Step
          </p>
          <h2 className="font-display-serif text-[clamp(2rem,3.4vw,3rem)] leading-[1.15] tracking-[-0.015em] font-medium text-on-surface">
            Ready to Start Your Creative Journey?
          </h2>
          <p className="text-base md:text-lg leading-relaxed text-on-surface-variant">
            Connect directly to discuss your learning goals, workshop availability, or upcoming
            digital project.
          </p>
          <div className="pt-2 flex flex-wrap items-center justify-center gap-4">
            <a
              href={WHATSAPP_LINKS.consultation}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 bg-primary-container hover:bg-primary text-on-primary text-sm font-semibold tracking-wide px-8 py-4 rounded-lg transition-all duration-200 active:scale-[0.98]"
            >
              <span>Book Your Consultation</span>
              <MessageCircle className="w-4 h-4" aria-hidden="true" />
            </a>
            <a
              href={CONTACT_INFO.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 border border-outline-variant hover:border-primary-container text-primary text-sm font-semibold tracking-wide px-8 py-4 rounded-lg hover:bg-primary-container/5 transition-all duration-200"
            >
              <span>Explore My Instagram</span>
              <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
            </a>
          </div>
        </div>
      </section>
    </main>
  );
}
