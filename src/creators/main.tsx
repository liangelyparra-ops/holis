import { StrictMode, useEffect, useRef } from 'react';
import { createRoot } from 'react-dom/client';
import { ArrowDown, ArrowUpRight } from 'lucide-react';
import { portfolioContent } from '../data/portfolioContent';
import '../index.css';
import '../components/design/design.css';
import './creators.css';

const services = [
  {
    id: 'visual-identity',
    title: 'Visual identity',
    description: 'Art direction, typography, covers, and social templates.',
    image: 'visual-system.jpg',
    alt: 'Bojana Online visual system showing colors, typography, and interface components',
    caption: 'Bojana Online · Visual system',
  },
  {
    id: 'online-presence',
    title: 'Online presence',
    description: 'Profile setup, link-in-bio pages, media kits, and landing pages.',
    image: 'studio-website.jpg',
    alt: 'The Club Visual website homepage featuring a director’s chair and project inquiry options',
    caption: 'The Club Visual · Website in progress',
  },
  {
    id: 'ai-workflows',
    title: 'AI workflows for content',
    description: 'Custom prompts and templates for scripts and posts in your voice.',
    image: 'ai-motion.jpg',
    alt: 'Monochrome floating particles and campaign typography in a vertical motion piece',
    caption: 'Digital campaign · AI-assisted motion',
  },
  {
    id: 'paid-campaigns',
    title: 'Paid campaigns',
    description: 'Strategy, ad creative, and campaign management. Ad spend is separate.',
    image: 'campaign-motion.jpg',
    alt: 'White sneakers on a red running track in a vertical campaign piece',
    caption: 'Digital campaign · Motion creative',
  },
] as const;

const packs = [
  {
    title: 'Trial package',
    description: 'A first batch to find your editing style.',
  },
  {
    title: 'Monthly package',
    description: 'Recurring edits for your publishing schedule.',
  },
] as const;

const process = [
  { title: 'Tell us your goals', description: 'Your channels, audience, and next steps.' },
  { title: 'Agree on the plan', description: 'Priorities, scope, and deliverables.' },
  { title: 'Start creating', description: 'Production, feedback, and delivery.' },
] as const;

function whatsappUrl(service?: string) {
  const url = new URL(portfolioContent.whatsapp);
  const message = service
    ? `Hi Lia! I’m interested in this service: ${service}. Could we talk about my project?`
    : 'Hi Lia! I found your creators page and would love to tell you about what I’m working on. Could we talk?';
  url.searchParams.set('text', message);
  return url.href;
}

function MotionPreview() {
  const video = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const preview = video.current;
    const motion = window.matchMedia('(prefers-reduced-motion: reduce)');
    const update = () => {
      if (motion.matches) preview?.pause();
      else void preview?.play().catch(() => {});
    };
    update();
    motion.addEventListener('change', update);
    return () => motion.removeEventListener('change', update);
  }, []);

  return (
    <figure className="design-hero-visual creators-preview">
      <div className="design-preview-bar" aria-hidden="true">
        <span /><span /><span /><p>lia design / motion</p>
      </div>
      <video ref={video} muted playsInline loop controls preload="metadata" poster="/creators-cover.jpg"
        src="/videos/2bd9957c-54ad-484b-b108-02a980163122.mp4" aria-label="Motion design for a digital campaign" />
      <figcaption className="design-visual-caption">Motion design for a digital campaign</figcaption>
    </figure>
  );
}

function CreatorsPage() {
  return (
    <div className="design-page creators-page">
      <a className="design-skip" href="#content">Skip to content</a>
      <header className="design-header design-wrap">
        <a className="design-wordmark" href="/creators">Lia<span>CREATORS</span></a>
        <nav aria-label="Main navigation">
          <a href="#representation">Representation</a>
          <a href="#services">Services</a>
          <a className="design-contact-nav" href="#contact">Contact <ArrowUpRight size={16} aria-hidden="true" /></a>
        </nav>
      </header>

      <main id="content" tabIndex={-1}>
        <section className="design-hero design-wrap" aria-labelledby="creators-title">
          <div className="design-hero-copy">
            <p className="design-eyebrow"><span className="design-dot" aria-hidden="true" /> Management · Curated content · Brand partnerships</p>
            <h1 id="creators-title">Management &amp;<br />representation<br /><em>for creators.</em></h1>
            <p className="design-intro">We manage your online presence, curate your content, and coordinate brand partnerships.</p>
            <a className="design-button" href="#contact">Let’s talk about your project <ArrowUpRight size={17} aria-hidden="true" /></a>
          </div>
          <MotionPreview />
        </section>

        <nav className="design-discipline-strip" aria-label="Explore our services">
          <div className="design-wrap">
            <a href="#representation"><span>Representation</span></a>
            <a href="#curated-content"><span>Curated content</span></a>
            <a href="#video-editing"><span>Video editing</span></a>
            <a href="#paid-campaigns"><span>Paid campaigns</span></a>
          </div>
        </nav>

        <section id="representation" className="design-about" aria-labelledby="representation-title">
          <div className="design-wrap design-about-grid">
            <div>
              <h2 id="representation-title">We represent you<br /><em>in brand partnerships.</em></h2>
              <a className="design-text-link" href={whatsappUrl('Creator management and representation')} target="_blank" rel="noopener noreferrer">
                Ask about representation <ArrowUpRight size={16} aria-hidden="true" />
              </a>
            </div>
            <div className="design-about-copy">
              <p>We review offers, coordinate agreements, and track deliverables.</p>
              <div id="curated-content" tabIndex={-1}>
                <h3>Curated content</h3>
                <p>We shape your editorial direction and plan what to publish and when.</p>
              </div>
            </div>
          </div>
        </section>

        <section id="services" className="design-work design-wrap" aria-labelledby="services-title">
          <div className="design-section-top">
            <div><h2 id="services-title">Services for<br /><em>your content.</em></h2></div>
          </div>

          <nav className="creators-paths" aria-label="Choose where to start">
            <a href="#visual-identity">I’m just starting <ArrowDown size={14} aria-hidden="true" /></a>
            <a href="#video-editing">I already create content <ArrowDown size={14} aria-hidden="true" /></a>
          </nav>

          <article id="video-editing" className="creators-editing" tabIndex={-1}>
            <div>
              <p className="design-eyebrow">Reels · Shorts · TikTok</p>
              <h3>Video editing</h3>
              <p>Ready-to-post vertical edits with captions.</p>
              <p>Scope, turnaround, and price are quoted together.</p>
            </div>
            <div className="creators-packs">
              {packs.map((pack) => (
                <div key={pack.title}>
                  <h4>{pack.title}</h4>
                  <p>{pack.description}</p>
                  <a className="design-text-link" href={whatsappUrl(pack.title)} target="_blank" rel="noopener noreferrer" aria-label={`Ask about the ${pack.title.toLowerCase()}`}>
                    Ask about this package <ArrowUpRight size={15} aria-hidden="true" />
                  </a>
                </div>
              ))}
            </div>
          </article>

          <div className="design-grid creators-service-grid">
            {services.map(({ id, title, description, image, alt, caption }) => (
              <article id={id} key={id} className="creators-service" tabIndex={-1}>
                <figure className="creators-service-figure">
                  <div className="design-card-image">
                    <img src={`/creators-media/${image}`} alt={alt} loading="lazy" decoding="async" />
                  </div>
                  <figcaption>{caption}</figcaption>
                </figure>
                <h3>{title}</h3>
                <p>{description}</p>
                <a className="design-text-link" href={whatsappUrl(title)} target="_blank" rel="noopener noreferrer" aria-label={`Ask about ${title}`}>
                  Ask about this service <ArrowUpRight size={15} aria-hidden="true" />
                </a>
              </article>
            ))}
          </div>
        </section>

        <section id="how-we-work" className="design-process design-wrap" aria-labelledby="process-title">
          <h2 id="process-title">How we work.</h2>
          <div className="design-process-grid">
            {process.map((step) => <div key={step.title}><h3>{step.title}</h3><p>{step.description}</p></div>)}
          </div>
        </section>

        <section id="contact" className="design-contact design-wrap" aria-labelledby="creators-contact-title">
          <h2 id="creators-contact-title">Let’s talk about<br /><em>your project.</em></h2>
          <p>Send a link to your work or tell us what’s next.</p>
          <a className="design-button" href={whatsappUrl()} target="_blank" rel="noopener noreferrer">
            Message us on WhatsApp <ArrowUpRight size={18} aria-hidden="true" />
          </a>
          <a className="design-email" href="mailto:info@liadesign.site?subject=Creator%20services%20inquiry">Send an email</a>
        </section>
      </main>

      <footer className="design-footer design-wrap">
        <span>Lia · Creative Partner</span>
      </footer>
    </div>
  );
}

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <CreatorsPage />
  </StrictMode>,
);
