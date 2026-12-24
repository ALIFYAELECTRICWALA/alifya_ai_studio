import { useState, type FormEvent } from 'react';
import {
  ArrowRight,
  ArrowUpRight,
  Calendar,
  Camera,
  Check,
  Copy,
  Film,
  Mail,
  MessageCircle,
  PlayCircle,
  Sparkles,
  Video,
} from 'lucide-react';
import {
  CONTACT_INFO,
  CURATED_SERVICES,
  INQUIRY_SERVICES,
  WHATSAPP_LINKS,
  buildWhatsAppUrl,
  type CuratedServiceItem,
} from '../data/siteData';
import { StudioImage } from '../components/StudioImage';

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

interface InquiryState {
  fullName: string;
  email: string;
  phone: string;
  service: string;
  details: string;
}

const INITIAL_FORM: InquiryState = {
  fullName: '',
  email: '',
  phone: '',
  service: INQUIRY_SERVICES[0],
  details: '',
};

export function ContactPage() {
  const [form, setForm] = useState<InquiryState>(INITIAL_FORM);
  const [errorMsg, setErrorMsg] = useState('');
  const [submittedMessage, setSubmittedMessage] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const fullName = form.fullName.trim();
    const email = form.email.trim();
    const phone = form.phone.trim();
    const service = form.service.trim();
    const details = form.details.trim();

    if (!fullName || !email || !phone || !service || !details) {
      setErrorMsg('Please complete all fields before preparing your inquiry.');
      return;
    }

    setErrorMsg('');
    const message =
      `Hi Alifya, I would like to submit a project inquiry.\n\n` +
      `Name: ${fullName}\n` +
      `Email: ${email}\n` +
      `Phone: ${phone}\n` +
      `Service: ${service}\n` +
      `Project Details: ${details}`;

    setSubmittedMessage(message);
    setCopied(false);
  };

  const handleCopy = async () => {
    if (!submittedMessage) return;
    try {
      await navigator.clipboard.writeText(submittedMessage);
      setCopied(true);
    } catch {
      setCopied(false);
    }
  };

  const handleReset = () => {
    setSubmittedMessage(null);
    setCopied(false);
    setErrorMsg('');
    setForm(INITIAL_FORM);
  };

  return (
    <main className="w-full max-w-7xl mx-auto px-5 md:px-10 lg:px-16 py-12 lg:py-16 overflow-x-clip">
      {/* Editorial Hero Header */}
      <section className="max-w-4xl mb-14 lg:mb-18">
        <p className="text-xs font-semibold tracking-widest text-primary mb-3">
          Contact &amp; Inquiries
        </p>
        <h1 className="font-display-serif text-[clamp(2.25rem,4.5vw,3.5rem)] leading-[1.12] tracking-[-0.015em] font-medium text-on-surface mb-5">
          Let&apos;s Connect &amp; Create Something Amazing.
        </h1>
        <p className="text-base md:text-lg leading-relaxed text-on-surface-variant mb-6 max-w-2xl">
          Have a creative idea? Want to learn AI? Looking for an AI filmmaker, advertisement
          creator or website and app development consultant? I&apos;d love to hear from you.
        </p>

        {/* Direct Contact Information Strip */}
        <div className="pt-4 border-t border-outline-variant/60 flex flex-wrap items-center gap-x-3 gap-y-2 text-sm text-on-surface-variant">
          <span className="font-semibold text-on-surface">{CONTACT_INFO.fullName}</span>
          <span aria-hidden="true" className="text-outline-variant">
            ·
          </span>
          <span>{CONTACT_INFO.location}</span>
          <span aria-hidden="true" className="text-outline-variant">
            ·
          </span>
          <a
            href={CONTACT_INFO.phoneHref}
            className="hover:text-primary-container transition-colors tabular-nums"
          >
            {CONTACT_INFO.phoneDisplay}
          </a>
          <span aria-hidden="true" className="text-outline-variant">
            ·
          </span>
          <a
            href={CONTACT_INFO.emailHref}
            className="hover:text-primary-container transition-colors break-all"
          >
            {CONTACT_INFO.email}
          </a>
          <span aria-hidden="true" className="text-outline-variant">
            ·
          </span>
          <a
            href={CONTACT_INFO.instagramUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-primary-container transition-colors"
          >
            {CONTACT_INFO.instagramHandle}
          </a>
        </div>
      </section>

      {/* Curated Services Grid */}
      <section className="mb-16 lg:mb-20">
        <div className="max-w-3xl mb-10 flex flex-col gap-2">
          <p className="text-xs font-semibold tracking-widest text-royal">Curated Services</p>
          <h2 className="font-display-serif text-[clamp(1.9rem,3.2vw,2.75rem)] leading-[1.16] tracking-[-0.015em] font-medium text-on-surface">
            Creative Direction &amp; Production
          </h2>
          <p className="text-base md:text-lg text-on-surface-variant">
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

      {/* Asymmetric 12-Column Grid: Direct Channels (5 cols) + Project Inquiry Form (7 cols) */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left Column: Direct Channels */}
        <div className="lg:col-span-5 flex flex-col gap-6">
          <div className="bg-surface-container-lowest border border-outline-variant rounded-xl p-6 ambient-shadow ambient-shadow-hover hover:border-primary-container">
            <div className="flex items-center justify-between gap-4 mb-2">
              <span className="text-xs font-semibold tracking-wider text-secondary">
                Direct Messaging
              </span>
              <MessageCircle className="w-5 h-5 text-primary-container" aria-hidden="true" />
            </div>
            <h2 className="font-display-serif text-2xl font-medium text-on-surface mb-2">
              Let&apos;s Talk on WhatsApp.
            </h2>
            <p className="text-sm leading-relaxed text-on-surface-variant mb-5">
              For quick questions, project availability, or immediate creative collaboration.
            </p>
            <a
              href={WHATSAPP_LINKS.consultation}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 rounded-lg bg-primary-container hover:bg-primary text-on-primary text-sm font-semibold transition-all duration-200 active:scale-[0.98]"
            >
              <span>Chat With Me on WhatsApp</span>
              <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
            </a>
          </div>

          <div className="bg-surface-container-lowest border border-outline-variant rounded-xl p-6 ambient-shadow ambient-shadow-hover hover:border-primary-container">
            <div className="flex items-center justify-between gap-4 mb-2">
              <span className="text-xs font-semibold tracking-wider text-secondary">
                1-on-1 Strategy
              </span>
              <Calendar className="w-5 h-5 text-primary-container" aria-hidden="true" />
            </div>
            <h2 className="font-display-serif text-2xl font-medium text-on-surface mb-2">
              Let&apos;s Discuss Your Ideas.
            </h2>
            <p className="text-sm leading-relaxed text-on-surface-variant mb-5">
              Schedule a dedicated consultation for AI filmmaking, brand campaigns, or custom web
              &amp; app architecture.
            </p>
            <a
              href={WHATSAPP_LINKS.consultation}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 rounded-lg border border-outline-variant hover:border-primary-container text-primary hover:bg-primary-container/5 text-sm font-semibold transition-all duration-200"
            >
              <span>Book Your Consultation</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </a>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-5">
            <div className="bg-surface-container-lowest border border-outline-variant rounded-xl p-5 ambient-shadow">
              <div className="flex items-center justify-between gap-4 mb-2">
                <h2 className="font-display-serif text-xl font-medium text-on-surface">
                  Prefer Email?
                </h2>
                <Mail className="w-5 h-5 text-primary-container" aria-hidden="true" />
              </div>
              <p className="text-sm text-on-surface-variant mb-3">
                Send detailed briefs, press inquiries, or speaking invitations directly.
              </p>
              <a
                href={CONTACT_INFO.emailHref}
                className="text-sm font-semibold text-primary-container hover:text-primary underline underline-offset-4 break-all transition-colors"
              >
                {CONTACT_INFO.email}
              </a>
            </div>

            <div className="bg-surface-container-lowest border border-outline-variant rounded-xl p-5 ambient-shadow">
              <div className="flex items-center justify-between gap-4 mb-2">
                <h2 className="font-display-serif text-xl font-medium text-on-surface">
                  Instagram
                </h2>
                <Camera className="w-5 h-5 text-primary-container" aria-hidden="true" />
              </div>
              <p className="text-sm text-on-surface-variant mb-3">
                Explore behind-the-scenes AI films, visual experiments, and daily updates.
              </p>
              <div className="flex flex-col gap-3">
                <a
                  href={CONTACT_INFO.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sm font-semibold text-primary-container hover:text-primary underline underline-offset-4 w-fit transition-colors"
                >
                  {CONTACT_INFO.instagramHandle}
                </a>
                <a
                  href={CONTACT_INFO.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 rounded-lg bg-royal hover:bg-royal-dark text-royal-surface text-sm font-semibold transition-all duration-200 active:scale-[0.98]"
                >
                  <span>Explore My Instagram</span>
                  <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Right Column: Project Inquiry Form */}
        <div className="lg:col-span-7 bg-surface-container-lowest border border-outline-variant rounded-xl p-6 md:p-8 ambient-shadow">
          <p className="text-xs font-semibold tracking-widest text-primary-container mb-2">
            Project Inquiry
          </p>
          <h2 className="font-display-serif text-2xl md:text-3xl font-medium text-on-surface mb-2">
            Tell Me About Your Project.
          </h2>
          <p className="text-sm md:text-base text-on-surface-variant mb-6">
            Share your brief below to generate a ready-to-send WhatsApp inquiry or copy it for
            email.
          </p>

          {submittedMessage ? (
            <div className="rounded-xl bg-surface-container-low border border-outline-variant p-6 flex flex-col gap-4">
              <div className="flex items-center gap-2.5 text-primary font-semibold text-sm">
                <Check className="w-5 h-5" aria-hidden="true" />
                <span>Your inquiry is ready to send</span>
              </div>
              <pre className="whitespace-pre-wrap font-sans text-sm leading-relaxed text-on-surface bg-surface-container-lowest border border-outline-variant/70 rounded-lg p-4">
                {submittedMessage}
              </pre>
              <div className="flex flex-wrap items-center gap-3 pt-1">
                <a
                  href={buildWhatsAppUrl(submittedMessage)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 bg-primary-container hover:bg-primary text-on-primary text-sm font-semibold px-6 py-3 rounded-lg transition-all duration-200"
                >
                  <span>Send on WhatsApp</span>
                  <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                </a>
                <button
                  type="button"
                  onClick={handleCopy}
                  className="inline-flex items-center gap-2 border border-outline-variant hover:border-primary-container text-primary text-sm font-semibold px-5 py-3 rounded-lg cursor-pointer transition-colors"
                >
                  {copied ? (
                    <>
                      <Check className="w-4 h-4" aria-hidden="true" />
                      <span>Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-4 h-4" aria-hidden="true" />
                      <span>Copy Message</span>
                    </>
                  )}
                </button>
                <button
                  type="button"
                  onClick={handleReset}
                  className="text-sm font-medium text-on-surface-variant hover:text-on-surface px-2 py-3 cursor-pointer transition-colors"
                >
                  Edit Brief
                </button>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-5">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div className="flex flex-col gap-1.5">
                  <label htmlFor="full-name" className="text-sm font-medium text-on-surface">
                    Full Name
                  </label>
                  <input
                    id="full-name"
                    type="text"
                    required
                    value={form.fullName}
                    onChange={(e) => setForm((prev) => ({ ...prev, fullName: e.target.value }))}
                    placeholder="Your name"
                    className="w-full rounded-lg border border-outline-variant bg-surface px-4 py-3 text-sm text-on-surface placeholder:text-outline focus:border-primary-container focus:outline-none focus:ring-2 focus:ring-primary-container/20"
                  />
                </div>

                <div className="flex flex-col gap-1.5">
                  <label htmlFor="email-address" className="text-sm font-medium text-on-surface">
                    Email Address
                  </label>
                  <input
                    id="email-address"
                    type="email"
                    required
                    value={form.email}
                    onChange={(e) => setForm((prev) => ({ ...prev, email: e.target.value }))}
                    placeholder="you@brand.com"
                    className="w-full rounded-lg border border-outline-variant bg-surface px-4 py-3 text-sm text-on-surface placeholder:text-outline focus:border-primary-container focus:outline-none focus:ring-2 focus:ring-primary-container/20"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div className="flex flex-col gap-1.5">
                  <label htmlFor="phone-number" className="text-sm font-medium text-on-surface">
                    Phone / WhatsApp Number
                  </label>
                  <input
                    id="phone-number"
                    type="tel"
                    required
                    value={form.phone}
                    onChange={(e) => setForm((prev) => ({ ...prev, phone: e.target.value }))}
                    placeholder="+91 98765 43210"
                    className="w-full rounded-lg border border-outline-variant bg-surface px-4 py-3 text-sm text-on-surface placeholder:text-outline focus:border-primary-container focus:outline-none focus:ring-2 focus:ring-primary-container/20 tabular-nums"
                  />
                </div>

                <div className="flex flex-col gap-1.5">
                  <label htmlFor="service-select" className="text-sm font-medium text-on-surface">
                    Service of Interest
                  </label>
                  <select
                    id="service-select"
                    value={form.service}
                    onChange={(e) => setForm((prev) => ({ ...prev, service: e.target.value }))}
                    className="w-full rounded-lg border border-outline-variant bg-surface px-4 py-3 text-sm text-on-surface focus:border-primary-container focus:outline-none focus:ring-2 focus:ring-primary-container/20"
                  >
                    {INQUIRY_SERVICES.map((service) => (
                      <option key={service} value={service}>
                        {service}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="flex flex-col gap-1.5">
                <label htmlFor="project-details" className="text-sm font-medium text-on-surface">
                  Project Details
                </label>
                <textarea
                  id="project-details"
                  rows={5}
                  required
                  value={form.details}
                  onChange={(e) => setForm((prev) => ({ ...prev, details: e.target.value }))}
                  placeholder="Share your goals, timeline, deliverables, or learning objectives..."
                  className="w-full rounded-lg border border-outline-variant bg-surface px-4 py-3 text-sm text-on-surface placeholder:text-outline focus:border-primary-container focus:outline-none focus:ring-2 focus:ring-primary-container/20 resize-y"
                />
              </div>

              {errorMsg && (
                <p
                  role="alert"
                  className="text-sm font-medium text-on-error-container bg-error-container border border-error/20 rounded-lg px-4 py-3"
                >
                  {errorMsg}
                </p>
              )}

              <div className="pt-1 flex flex-wrap items-center gap-4">
                <button
                  type="submit"
                  className="inline-flex items-center justify-center gap-2 bg-primary-container hover:bg-primary text-on-primary text-sm font-semibold tracking-wide px-7 py-3.5 rounded-lg cursor-pointer transition-all duration-200 active:scale-[0.98]"
                >
                  <span>Prepare Inquiry</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </button>
                <span className="text-xs text-on-surface-variant">
                  Opens a preview ready to send on WhatsApp or copy to email.
                </span>
              </div>
            </form>
          )}
        </div>
      </section>
    </main>
  );
}
