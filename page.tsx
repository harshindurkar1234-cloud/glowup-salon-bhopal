import { bookingUrl } from "./booking";
import { SalonExperience } from "./salon-experience";

const haircutSteps = [
  { title: "Consult & prep", detail: "Tell us what you want to keep or change. Your stylist checks your texture, agrees on the length and shape with you, then washes and sections your hair." },
  { title: "Cut & shape", detail: "Your stylist cuts the outline first, then builds layers or removes bulk where needed. For short styles, scissors or clippers shape the sides and neckline." },
  { title: "Dry & refine", detail: "We dry your hair, check how it falls, and tidy the edges. Before you leave, we show you how to style your cut at home." },
];

export default function GlowUpPage() {
  return (
    <>
      <a className="skip-link" href="#main">Skip to content</a>
      <header className="header" id="top">
        <div className="shell header-row">
          <a className="wordmark" href="#top" aria-label="GlowUp Salon home">
            <span className="brand-mark" aria-hidden="true">✦</span>
            <span>GlowUp<span className="brand-studio">SALON</span></span>
          </a>
          <nav className="header-nav" aria-label="Main">
            <a href="#studio">Studio</a>
            <a href="#services">Services</a>
            <a href="#haircut">Haircuts</a>
          </nav>
          <a className="button header-cta" href="#book">Book a slot <span aria-hidden="true">↗</span></a>
        </div>
      </header>
      <main id="main">
        <section className="hero" aria-labelledby="hero-title">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img className="hero-photo" src="/glowup-portrait.jpg" alt="" fetchPriority="high" />
          <div className="hero-shade" />
          <div className="shell hero-content">
            <div className="hero-location"><span aria-hidden="true">✦</span> ARERA COLONY, BHOPAL</div>
            <div className="hero-title-row">
              <h1 id="hero-title">Beauty, <em>your way.</em></h1>
              <div className="hero-actions">
                <p>Hair, skin and nails in the heart of Arera Colony.</p>
                <a className="hero-menu" href="#services">Explore services <span aria-hidden="true">↓</span></a>
              </div>
            </div>
          </div>
        </section>
        <section className="studio" id="studio" aria-labelledby="studio-title">
          <div className="shell studio-content scroll-in">
            <span className="eyebrow">GLOWUP SALON · BHOPAL</span>
            <h2 id="studio-title">A little time<br /> <em>for yourself.</em></h2>
            <p>Come in for a fresh cut, a colour refresh or an hour of care. We’ll talk through what you want before we start, so the service fits your routine.</p>
            <a className="text-link" href="#services">Find your service <span aria-hidden="true">↓</span></a>
          </div>
        </section>
        <SalonExperience haircut={
          <section className="process" id="haircut" aria-labelledby="haircut-title">
            <div className="shell process-grid">
              <div className="process-photo scroll-in">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src="/glowup-haircut.jpg" alt="A stylist trimming the ends of long, dark hair" loading="lazy" width="1122" height="1402" />
              </div>
              <div className="process-content scroll-in">
                <span className="eyebrow">THE HAIRCUT</span>
                <h2 id="haircut-title">How we <em>cut.</em></h2>
                <ol className="steps">
                  {haircutSteps.map((step) => (
                    <li key={step.title}><h3>{step.title}</h3><p>{step.detail}</p></li>
                  ))}
                </ol>
                <a className="text-link" href={bookingUrl("signature-cut")}>Book your haircut <span aria-hidden="true">↗</span></a>
              </div>
            </div>
          </section>
        } />
      </main>
      <footer className="footer" id="visit">
        <div className="shell footer-inner">
          <div>
            <a className="wordmark footer-brand" href="#top" aria-label="GlowUp Salon home">
              <span className="brand-mark" aria-hidden="true">✦</span><span>GlowUp<span className="brand-studio">SALON</span></span>
            </a>
            <p>Arera Colony, Bhopal, Madhya Pradesh</p>
          </div>
          <nav aria-label="Visit GlowUp">
            <a href="https://www.google.com/maps/search/?api=1&amp;query=Arera+Colony+Bhopal+Madhya+Pradesh" target="_blank" rel="noopener noreferrer">View neighbourhood <span aria-hidden="true">↗</span></a>
            <a href="#book">Book a slot <span aria-hidden="true">↗</span></a>
          </nav>
        </div>
      </footer>
    </>
  );
}
